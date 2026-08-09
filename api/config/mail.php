<?php

declare(strict_types=1);

const MAIL_HOST = 'smtp.gmail.com';
const MAIL_PORT = 587;
const MAIL_USERNAME = 'rafael.gg18526@gmail.com';
const MAIL_PASSWORD = 'knyynhkgbkjavdsb';
const MAIL_FROM_ADDRESS = MAIL_USERNAME;
const MAIL_FROM_NAME = 'Hardware POS';
const MAIL_SMTP_SECURE = 'tls';

function mail_is_configured(): bool
{
    return MAIL_USERNAME !== 'yourgmail@gmail.com'
        && MAIL_PASSWORD !== 'your_gmail_app_password'
        && MAIL_USERNAME !== ''
        && MAIL_PASSWORD !== '';
}

