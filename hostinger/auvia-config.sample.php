<?php
// Secret keys for the website's chat and emails.
// 1. Copy this file to the folder ABOVE public_html and name it auvia-config.php:
//      domains/auviatherapy.com/auvia-config.php     (never inside public_html)
// 2. Fill in the keys there. Never put real keys in GitHub. Anything left empty simply stays off.
return [
    'GEMINI_API_KEY' => '',        // Auvie chat (aistudio.google.com)
    'RESEND_API_KEY' => '',        // form emails (resend.com)
    'ALERT_EMAIL_FROM' => '',      // e.g. Auvia Website <website@auviatherapy.com>
    'ALERT_EMAIL_TO' => 'admin@auviatherapy.com',
    'TURNSTILE_SECRET_KEY' => '',  // spam protection (cloudflare.com)
];
