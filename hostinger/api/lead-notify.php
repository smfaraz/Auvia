<?php
// Form emails. Same behaviour as api/lead-notify.js: spam check, an alert to Auvia with no answers in it,
// and a welcome email to the family (only when the spam check ran, so nobody can use it to email strangers).
declare(strict_types=1);
require __DIR__ . '/_common.php';

function send_email(string $to, string $subject, string $text, string $replyTo = ''): string
{
    $key = setting('RESEND_API_KEY');
    $from = setting('ALERT_EMAIL_FROM');
    if ($key === '' || $from === '') {
        return 'skipped';
    }
    $mail = ['from' => $from, 'to' => [$to], 'subject' => $subject, 'text' => $text];
    if ($replyTo !== '') {
        $mail['reply_to'] = $replyTo;
    }
    [$status] = http_post('https://api.resend.com/emails', ['Authorization: Bearer ' . $key, 'Content-Type: application/json'], json_encode($mail, JSON_UNESCAPED_UNICODE));
    return $status >= 200 && $status < 300 ? 'sent' : 'failed';
}

$body = read_post();
$forms = ['start-here' => 'enquiry', 'referral' => 'referral'];
$formName = $body['formName'] ?? '';
$kind = is_string($formName) ? ($forms[$formName] ?? null) : null;
if ($kind === null) {
    reply(400, ['error' => 'Unknown form']);
}
$lang = ($body['language'] ?? '') === 'es' ? 'es' : 'en';

$secret = setting('TURNSTILE_SECRET_KEY');
$checked = $secret !== '';
if ($checked) {
    $token = $body['token'] ?? '';
    $passed = false;
    if (is_string($token) && $token !== '') {
        [, $answer] = http_post(
            'https://challenges.cloudflare.com/turnstile/v0/siteverify',
            ['Content-Type: application/x-www-form-urlencoded'],
            http_build_query(['secret' => $secret, 'response' => $token, 'remoteip' => $_SERVER['REMOTE_ADDR'] ?? ''])
        );
        $passed = ($answer['success'] ?? false) === true;
    }
    if (!$passed) {
        reply(403, ['error' => 'Spam check failed']);
    }
}

$inbox = setting('ALERT_EMAIL_TO', 'admin@auviatherapy.com');
$alert = send_email(
    $inbox,
    $kind === 'referral' ? 'New referral on the website' : 'New enquiry on the website',
    "A new $kind was submitted on auviatherapy.com (" . ($lang === 'es' ? 'Spanish' : 'English') . " form).\n\n"
    . "Open the admin dashboard to see it: https://www.auviatherapy.com/admin/dashboard\n\n"
    . "For privacy, this email does not include the family's answers."
);

$welcome = 'skipped';
$family = is_string($body['familyEmail'] ?? null) ? trim($body['familyEmail']) : '';
if ($kind === 'enquiry' && $checked && preg_match('/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/D', $family)) {
    $content = require __DIR__ . '/_content.php';
    $welcome = send_email($family, $content['welcome'][$lang]['subject'], $content['welcome'][$lang]['text'], $inbox);
}
reply(200, ['ok' => true, 'alert' => $alert, 'welcome' => $welcome, 'spamCheck' => $checked ? 'passed' : 'not configured']);
