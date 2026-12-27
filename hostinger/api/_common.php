<?php
// Shared by chat.php and lead-notify.php. The keys live in auvia-config.php, one folder above public_html.
declare(strict_types=1);
ini_set('display_errors', '0');

function setting(string $name, string $default = ''): string
{
    static $config = null;
    if ($config === null) {
        $file = dirname(__DIR__, 2) . '/auvia-config.php';
        $loaded = is_file($file) ? include $file : [];
        $config = is_array($loaded) ? $loaded : [];
    }
    $value = trim((string) ($config[$name] ?? ''));
    return $value !== '' ? $value : $default;
}

function reply(int $status, array $data): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function read_post(): array
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        reply(405, ['error' => 'Method not allowed']);
    }
    $body = json_decode((string) file_get_contents('php://input', false, null, 0, 200000), true);
    return is_array($body) ? $body : [];
}

/** Sends a request and returns [status, decoded answer]. Status 0 means no connection. */
function http_post(string $url, array $headers, string $body): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $body,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 8,
        CURLOPT_TIMEOUT => 25,
    ]);
    $raw = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $data = is_string($raw) ? json_decode($raw, true) : null;
    return [$status, is_array($data) ? $data : []];
}
