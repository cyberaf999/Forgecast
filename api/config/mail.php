<?php

declare(strict_types=1);

require_once __DIR__ . '/database.php';

define('MAIL_HOST', config_value('FORGECAST_MAIL_HOST', 'smtp.gmail.com'));
define('MAIL_PORT', (int) config_value('FORGECAST_MAIL_PORT', '587'));
define('MAIL_USERNAME', config_value('FORGECAST_MAIL_USERNAME'));
define('MAIL_PASSWORD', config_value('FORGECAST_MAIL_PASSWORD'));
define('MAIL_FROM_ADDRESS', config_value('FORGECAST_MAIL_FROM_ADDRESS', MAIL_USERNAME));
define('MAIL_FROM_NAME', config_value('FORGECAST_MAIL_FROM_NAME', 'FORGECAST'));
define('MAIL_SMTP_SECURE', config_value('FORGECAST_MAIL_SMTP_SECURE', 'tls'));

function mail_is_configured(): bool
{
    return MAIL_USERNAME !== ''
        && MAIL_PASSWORD !== '';
}

