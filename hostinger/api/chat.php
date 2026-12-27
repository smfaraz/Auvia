<?php
// Auvie chat. Same behaviour as api/chat.js; the Gemini key stays on the server.
declare(strict_types=1);
require __DIR__ . '/_common.php';

const MAX_TURNS = 20;
const MAX_CHARS = 1000;

$body = read_post();
$key = setting('GEMINI_API_KEY');
if ($key === '') {
    reply(503, ['error' => 'Chat is not configured']);
}

$turns = is_array($body['contents'] ?? null) ? array_slice($body['contents'], -MAX_TURNS) : [];
$clean = [];
foreach ($turns as $turn) {
    $role = is_array($turn) ? ($turn['role'] ?? '') : '';
    $text = is_array($turn) ? ($turn['parts'][0]['text'] ?? null) : null;
    if (($role === 'user' || $role === 'model') && is_string($text)) {
        // Cut by whole characters, so accents are never broken in half.
        preg_match('/^.{0,' . MAX_CHARS . '}/us', $text, $cut);
        $clean[] = ['role' => $role, 'parts' => [['text' => $cut[0] ?? '']]];
    }
}
if (!$clean || end($clean)['role'] !== 'user') {
    reply(400, ['error' => 'Invalid request']);
}

$content = require __DIR__ . '/_content.php';
$request = json_encode(
    ['contents' => $clean, 'systemInstruction' => ['parts' => [['text' => $content['prompt']]]]],
    JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE
);
foreach (['gemini-3.1-flash-lite', 'gemini-flash-latest'] as $model) {
    [$status, $data] = http_post(
        "https://generativelanguage.googleapis.com/v1beta/models/$model:generateContent",
        ['Content-Type: application/json', 'x-goog-api-key: ' . $key],
        $request
    );
    $text = $data['candidates'][0]['content']['parts'][0]['text'] ?? '';
    if ($status === 200 && is_string($text) && $text !== '') {
        reply(200, ['text' => $text]);
    }
}
reply(502, ['error' => 'Chat is unavailable']);
