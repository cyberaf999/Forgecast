<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

const FORGECAST_BACKUP_FORMAT_VERSION = 1;
const FORGECAST_BACKUP_MAX_BYTES = 262144000;

function backup_project_root(): string
{
    return dirname(__DIR__, 2);
}

function backup_storage_directory(): string
{
    $directory = backup_project_root() . '/storage/backups';
    if (!is_dir($directory) && !mkdir($directory, 0750, true) && !is_dir($directory)) {
        throw new RuntimeException('Unable to create the backup directory.');
    }
    return $directory;
}

function backup_temp_directory(): string
{
    $base = backup_project_root() . '/storage/tmp';
    if (!is_dir($base) && !mkdir($base, 0750, true) && !is_dir($base)) {
        throw new RuntimeException('Unable to create the backup workspace.');
    }
    $directory = $base . '/backup-' . bin2hex(random_bytes(10));
    if (!mkdir($directory, 0750, true)) {
        throw new RuntimeException('Unable to prepare the backup workspace.');
    }
    return $directory;
}

function backup_remove_tree(string $path): void
{
    if (!file_exists($path)) return;
    if (is_file($path) || is_link($path)) {
        @unlink($path);
        return;
    }
    $iterator = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($path, FilesystemIterator::SKIP_DOTS),
        RecursiveIteratorIterator::CHILD_FIRST
    );
    foreach ($iterator as $item) {
        $item->isDir() ? @rmdir($item->getPathname()) : @unlink($item->getPathname());
    }
    @rmdir($path);
}

function backup_safe_filename(string $filename): string
{
    $filename = basename($filename);
    if (!preg_match('/^forgecast-(?:backup|safety)-\d{8}-\d{6}-[a-f0-9]{8}\.tar\.gz$/', $filename)) {
        throw new InvalidArgumentException('Invalid backup file.');
    }
    return $filename;
}

function backup_binary(string $name): string
{
    $configured = config_value('FORGECAST_' . strtoupper($name) . '_PATH');
    $candidates = array_filter([
        $configured,
        'C:/xampp/mysql/bin/' . $name . '.exe',
        'C:/xampp/mysql/bin/' . $name,
        $name,
    ]);
    foreach ($candidates as $candidate) {
        if ($candidate === $name || is_file($candidate)) return $candidate;
    }
    throw new RuntimeException("{$name} is not available on this server.");
}

function backup_option_file(string $directory): string
{
    $escape = static fn(string $value): string => str_replace(['\\', '"'], ['\\\\', '\\"'], $value);
    $contents = "[client]\n"
        . 'host="' . $escape(config_value('FORGECAST_DB_HOST', '127.0.0.1')) . "\"\n"
        . 'port=' . (int) config_value('FORGECAST_DB_PORT', '3306') . "\n"
        . 'user="' . $escape(config_value('FORGECAST_DB_USER', 'root')) . "\"\n"
        . 'password="' . $escape(config_value('FORGECAST_DB_PASS')) . "\"\n"
        . "default-character-set=utf8mb4\n";
    $path = $directory . '/mysql-client.cnf';
    if (file_put_contents($path, $contents, LOCK_EX) === false) {
        throw new RuntimeException('Unable to prepare database backup credentials.');
    }
    @chmod($path, 0600);
    return $path;
}

function backup_run(array $command, ?string $stdinPath = null, ?string $stdoutPath = null): void
{
    $descriptors = [
        0 => $stdinPath ? ['file', $stdinPath, 'rb'] : ['pipe', 'r'],
        1 => $stdoutPath ? ['file', $stdoutPath, 'wb'] : ['pipe', 'w'],
        2 => ['pipe', 'w'],
    ];
    $process = proc_open($command, $descriptors, $pipes, backup_project_root(), null, ['bypass_shell' => true]);
    if (!is_resource($process)) throw new RuntimeException('Unable to start the database utility.');
    if (!$stdinPath && isset($pipes[0])) fclose($pipes[0]);
    $output = (!$stdoutPath && isset($pipes[1])) ? stream_get_contents($pipes[1]) : '';
    if (!$stdoutPath && isset($pipes[1])) fclose($pipes[1]);
    $error = isset($pipes[2]) ? stream_get_contents($pipes[2]) : '';
    if (isset($pipes[2])) fclose($pipes[2]);
    $exitCode = proc_close($process);
    if ($exitCode !== 0) {
        error_log('FORGECAST backup utility error: ' . trim((string) $error));
        throw new RuntimeException('The database backup utility failed.');
    }
    unset($output);
}

function backup_copy_uploads_to_archive(PharData $archive, array &$manifestFiles): void
{
    $uploadRoot = backup_project_root() . '/uploads/store';
    $archive->addEmptyDir('uploads/store');
    if (!is_dir($uploadRoot)) return;
    $iterator = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($uploadRoot, FilesystemIterator::SKIP_DOTS)
    );
    foreach ($iterator as $file) {
        if (!$file->isFile() || $file->getFilename() === '.htaccess') continue;
        $relative = 'uploads/store/' . str_replace('\\', '/', substr($file->getPathname(), strlen($uploadRoot) + 1));
        $archive->addFile($file->getPathname(), $relative);
        $manifestFiles[] = [
            'path' => $relative,
            'size' => $file->getSize(),
            'sha256' => hash_file('sha256', $file->getPathname()),
        ];
    }
}

function create_forgecast_backup(array $user, bool $safety = false): array
{
    if (!class_exists('PharData')) throw new RuntimeException('Archive support is not available on this server.');
    $workspace = backup_temp_directory();
    $prefix = $safety ? 'forgecast-safety-' : 'forgecast-backup-';
    $filename = $prefix . date('Ymd-His') . '-' . bin2hex(random_bytes(4)) . '.tar.gz';
    $finalPath = backup_storage_directory() . '/' . $filename;
    $tarPath = $workspace . '/package.tar';
    try {
        $optionFile = backup_option_file($workspace);
        $sqlPath = $workspace . '/database.sql';
        backup_run([
            backup_binary('mysqldump'),
            '--defaults-extra-file=' . $optionFile,
            '--single-transaction', '--quick', '--routines', '--triggers', '--events', '--hex-blob',
            '--default-character-set=utf8mb4', '--add-drop-table', '--skip-comments',
            config_value('FORGECAST_DB_NAME', 'napao_trading_db'),
        ], null, $sqlPath);

        $archive = new PharData($tarPath);
        $archive->addFile($sqlPath, 'database.sql');
        $files = [];
        backup_copy_uploads_to_archive($archive, $files);
        $manifest = [
            'application' => 'FORGECAST',
            'format_version' => FORGECAST_BACKUP_FORMAT_VERSION,
            'created_at' => date(DATE_ATOM),
            'created_by' => (string) ($user['full_name'] ?? $user['username'] ?? 'Manager'),
            'database' => config_value('FORGECAST_DB_NAME', 'napao_trading_db'),
            'database_sha256' => hash_file('sha256', $sqlPath),
            'files' => $files,
            'safety_backup' => $safety,
        ];
        $archive->addFromString('manifest.json', json_encode($manifest, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
        $archive->compress(Phar::GZ);
        unset($archive);
        if (!rename($tarPath . '.gz', $finalPath)) throw new RuntimeException('Unable to store the completed backup.');
        @unlink($tarPath);

        return backup_file_payload($finalPath);
    } finally {
        backup_remove_tree($workspace);
    }
}

function backup_file_payload(string $path): array
{
    return [
        'filename' => basename($path),
        'size' => filesize($path) ?: 0,
        'created_at' => date(DATE_ATOM, filemtime($path) ?: time()),
        'type' => str_starts_with(basename($path), 'forgecast-safety-') ? 'Safety' : 'Manual',
    ];
}

function list_forgecast_backups(): array
{
    $files = glob(backup_storage_directory() . '/forgecast-*.tar.gz') ?: [];
    usort($files, static fn(string $a, string $b): int => (filemtime($b) ?: 0) <=> (filemtime($a) ?: 0));
    return array_map('backup_file_payload', $files);
}

function verify_backup_password(array $user, string $password): void
{
    if (trim($password) === '') throw new InvalidArgumentException('Current password is required.');
    $statement = db()->prepare('SELECT password_hash FROM users WHERE id = :id LIMIT 1');
    $statement->execute(['id' => (int) $user['id']]);
    $hash = $statement->fetchColumn();
    if (!$hash || !password_verify($password, (string) $hash)) {
        throw new DomainException('Current password is incorrect.');
    }
}

function extract_and_validate_backup(string $archivePath, string $target): array
{
    if (!class_exists('PharData')) throw new RuntimeException('Archive support is not available on this server.');
    if (!is_dir($target) && !mkdir($target, 0750, true) && !is_dir($target)) {
        throw new RuntimeException('Unable to prepare the restore workspace.');
    }
    $archive = new PharData($archivePath);
    $totalSize = 0;
    $iterator = new RecursiveIteratorIterator($archive);
    foreach ($iterator as $file) {
        $path = str_replace('\\', '/', $file->getPathName());
        $marker = '.tar.gz/';
        $position = strpos($path, $marker);
        $relative = $position === false ? $file->getFilename() : substr($path, $position + strlen($marker));
        if ($relative === '' || str_starts_with($relative, '/') || str_contains($relative, '../') || str_contains($relative, ':')) {
            throw new RuntimeException('The backup contains an unsafe file path.');
        }
        if ($relative !== 'database.sql' && $relative !== 'manifest.json' && !str_starts_with($relative, 'uploads/store/')) {
            throw new RuntimeException('The backup contains an unsupported file.');
        }
        $totalSize += $file->getSize();
        if ($totalSize > FORGECAST_BACKUP_MAX_BYTES * 2) throw new RuntimeException('The extracted backup is too large.');
    }
    $archive->extractTo($target, null, true);
    $manifestPath = $target . '/manifest.json';
    $sqlPath = $target . '/database.sql';
    $manifest = is_file($manifestPath) ? json_decode((string) file_get_contents($manifestPath), true) : null;
    if (!is_array($manifest)
        || ($manifest['application'] ?? '') !== 'FORGECAST'
        || (int) ($manifest['format_version'] ?? 0) !== FORGECAST_BACKUP_FORMAT_VERSION
        || !is_file($sqlPath)
        || !hash_equals((string) ($manifest['database_sha256'] ?? ''), hash_file('sha256', $sqlPath))) {
        throw new RuntimeException('This is not a valid or compatible FORGECAST backup.');
    }
    foreach (($manifest['files'] ?? []) as $file) {
        $relative = str_replace('\\', '/', (string) ($file['path'] ?? ''));
        if (!str_starts_with($relative, 'uploads/store/') || str_contains($relative, '../')) {
            throw new RuntimeException('The backup file manifest is invalid.');
        }
        $restoredPath = $target . '/' . $relative;
        if (!is_file($restoredPath)
            || !hash_equals((string) ($file['sha256'] ?? ''), hash_file('sha256', $restoredPath))) {
            throw new RuntimeException('A file in the backup is missing or damaged.');
        }
    }
    return $manifest;
}

/**
 * The tables the dump will recreate, read from its own DROP statements.
 *
 * @return array<int, string>
 */
function backup_tables_in_dump(string $sqlPath): array
{
    $tables = [];
    $handle = fopen($sqlPath, 'rb');
    if ($handle === false) {
        throw new RuntimeException('Unable to read the backup database file.');
    }
    try {
        while (($line = fgets($handle)) !== false) {
            if (preg_match('/^DROP TABLE IF EXISTS `([^`]+)`/i', $line, $matches) === 1) {
                $tables[] = $matches[1];
            }
        }
    } finally {
        fclose($handle);
    }

    if ($tables === []) {
        throw new RuntimeException('The backup does not describe any tables.');
    }

    return $tables;
}

/**
 * Drops whatever the backup knows nothing about.
 *
 * mysqldump's --add-drop-table only drops the tables the dump itself carries, so a
 * table added after a backup was taken survived a restore of it and left the database
 * as a mixture of two points in time. Restoring a backup means the database is that
 * backup, so the strays go first. The endpoint takes a safety backup before any of
 * this runs, which is what makes it recoverable.
 */
function backup_drop_tables_absent_from(string $sqlPath): void
{
    $expected = array_map('strtolower', backup_tables_in_dump($sqlPath));
    $pdo = db();
    $statement = $pdo->prepare(
        'SELECT TABLE_NAME FROM information_schema.TABLES
         WHERE TABLE_SCHEMA = :schema AND TABLE_TYPE = "BASE TABLE"'
    );
    $statement->execute(['schema' => config_value('FORGECAST_DB_NAME', 'napao_trading_db')]);

    $strays = [];
    foreach ($statement->fetchAll(PDO::FETCH_COLUMN) as $table) {
        if (!in_array(strtolower((string) $table), $expected, true)) {
            $strays[] = (string) $table;
        }
    }

    if ($strays === []) {
        return;
    }

    // a stray may be pointed at by another stray, so the order cannot be worked out
    // in advance; the checks go off for the length of the sweep and back on after
    $pdo->exec('SET FOREIGN_KEY_CHECKS = 0');
    try {
        foreach ($strays as $table) {
            $pdo->exec('DROP TABLE IF EXISTS `' . str_replace('`', '', $table) . '`');
        }
    } finally {
        $pdo->exec('SET FOREIGN_KEY_CHECKS = 1');
    }
}

/**
 * Puts the uploaded files back exactly as the backup holds them.
 *
 * The manifest is the list, not whatever happens to be in the workspace, and every
 * entry in it has already had its checksum verified. Two things this fixes: a file
 * that is not in the backup used to be left in place, so restores piled up old logos
 * forever; and a file inside a sub-folder used to be copied by its basename alone,
 * which flattened the folder and could have one file overwrite another.
 *
 * .htaccess is left alone. It is deliberately kept out of the archive, and it is what
 * stops the upload folder serving anything it should not.
 */
function backup_restore_uploads(string $workspace, array $manifest): void
{
    $liveUploads = backup_project_root() . '/uploads/store';
    if (!is_dir($liveUploads) && !mkdir($liveUploads, 0755, true) && !is_dir($liveUploads)) {
        throw new RuntimeException('Unable to restore uploaded files.');
    }

    $keep = ['.htaccess' => true];
    foreach (($manifest['files'] ?? []) as $file) {
        $relative = str_replace('\\', '/', (string) ($file['path'] ?? ''));
        if (!str_starts_with($relative, 'uploads/store/')) {
            continue;
        }
        $inside = substr($relative, strlen('uploads/store/'));
        $source = $workspace . '/' . $relative;
        $destination = $liveUploads . '/' . $inside;
        $folder = dirname($destination);
        if (!is_dir($folder) && !mkdir($folder, 0755, true) && !is_dir($folder)) {
            throw new RuntimeException('Unable to restore an uploaded file.');
        }
        if (!copy($source, $destination)) {
            throw new RuntimeException('Unable to restore an uploaded file.');
        }
        $keep[$inside] = true;
    }

    $iterator = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($liveUploads, FilesystemIterator::SKIP_DOTS)
    );
    foreach ($iterator as $file) {
        if (!$file->isFile()) {
            continue;
        }
        $inside = str_replace('\\', '/', substr($file->getPathname(), strlen($liveUploads) + 1));
        // the whole path, not the name: a stray in one folder must not be spared
        // because a file of the same name belongs in another
        if (!isset($keep[$inside])) {
            @unlink($file->getPathname());
        }
    }
}

/**
 * Brings an older dump's role naming forward.
 *
 * A dump carries its own CREATE TABLE, so restoring a package taken before the role
 * was renamed puts the retired value back after the code has stopped accepting it:
 * the person who just restored their own data would be refused by every endpoint,
 * signed in and looking at a dashboard that loads nothing.
 *
 * The recorded migration is replayed rather than its statements being written out
 * again here - schema belongs in database/migrations, and one copy cannot drift
 * from the other. It is written to be re-applied, so a package taken since is
 * unaffected.
 */
function backup_migrate_restored_roles(string $optionFile): void
{
    $migration = backup_project_root() . '/database/migrations/20260929_rename_admin_role_to_manager.sql';
    if (!is_file($migration)) {
        return;
    }

    backup_run([
        backup_binary('mysql'),
        '--defaults-extra-file=' . $optionFile,
        '--default-character-set=utf8mb4',
        config_value('FORGECAST_DB_NAME', 'napao_trading_db'),
    ], $migration);
}

function restore_forgecast_backup(string $archivePath): void
{
    $workspace = backup_temp_directory();
    try {
        $manifest = extract_and_validate_backup($archivePath, $workspace);
        $sqlPath = $workspace . '/database.sql';

        // anything the backup does not describe goes before the dump is applied,
        // or the database ends up a mixture of two points in time
        backup_drop_tables_absent_from($sqlPath);

        $optionFile = backup_option_file($workspace);
        backup_run([
            backup_binary('mysql'),
            '--defaults-extra-file=' . $optionFile,
            '--default-character-set=utf8mb4',
            config_value('FORGECAST_DB_NAME', 'napao_trading_db'),
        ], $sqlPath);

        // before the uploads, so a package that cannot be fully restored does not
        // leave the database on a role value nothing accepts
        backup_migrate_restored_roles($optionFile);

        backup_restore_uploads($workspace, $manifest);
    } finally {
        backup_remove_tree($workspace);
    }
}
