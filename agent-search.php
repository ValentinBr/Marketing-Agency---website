<?php
declare(strict_types=1);

const SITE_URL = 'https://programmatica.eu/';
const MAX_QUERY_LENGTH = 200;
const MAX_RESULTS = 5;

function respond(int $status, string $body): void
{
    http_response_code($status);
    header('Content-Type: text/markdown; charset=utf-8');
    header('Accept-Query: q');
    header('X-Content-Type-Options: nosniff');
    echo $body;
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    header('Allow: GET');
    respond(405, "# Method not allowed\n\nUse GET with a `q` search parameter.\n");
}

$rawQuery = $_GET['q'] ?? null;
if (!is_string($rawQuery)) {
    respond(400, "# Invalid search query\n\nProvide `q` as a single text value.\n");
}

$query = trim($rawQuery);
$query = preg_replace('/[\r\n\t]+/u', ' ', $query) ?? '';

if ($query === '') {
    respond(400, "# Search query required\n\nProvide a non-empty `q` parameter.\n");
}

if (strlen($query) > MAX_QUERY_LENGTH || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $query)) {
    respond(400, "# Invalid search query\n\nUse a query of at most 200 bytes without control characters.\n");
}

$markdownPaths = array_merge(
    [__DIR__ . '/index.md'],
    glob(__DIR__ . '/services/*/index.md') ?: []
);
$sections = [];

foreach ($markdownPaths as $markdownPath) {
    $markdown = @file_get_contents($markdownPath);
    if ($markdown === false) {
        header('Retry-After: 3600');
        respond(503, "# Search temporarily unavailable\n\nThe site search content is unavailable. Please try again later.\n");
    }

    $markdown = preg_replace('/\A---\R.*?\R---\R/s', '', $markdown, 1) ?? $markdown;
    $lines = preg_split('/\R/', $markdown) ?: [];
    $currentTitle = 'Programmatica';
    $currentBody = [];
    $pageUrl = SITE_URL;

    if ($markdownPath !== __DIR__ . '/index.md') {
        $relativeDirectory = str_replace('\\', '/', substr(dirname($markdownPath), strlen(__DIR__)));
        $pageUrl = SITE_URL . trim($relativeDirectory, '/') . '/';
    }

    foreach ($lines as $line) {
        if (preg_match('/^#{1,3}\s+(.+?)\s*#*\s*$/u', $line, $matches)) {
            $body = trim(implode("\n", $currentBody));
            if ($body !== '') {
                $sections[] = [
                    'title' => $currentTitle,
                    'body' => $body,
                    'url' => $pageUrl,
                ];
            }

            $currentTitle = trim($matches[1]);
            $currentBody = [];
            continue;
        }

        $currentBody[] = $line;
    }

    if (trim(implode("\n", $currentBody)) !== '') {
        $sections[] = [
            'title' => $currentTitle,
            'body' => trim(implode("\n", $currentBody)),
            'url' => $pageUrl,
        ];
    }
}

$terms = preg_split('/[^\p{L}\p{N}]+/u', strtolower($query), -1, PREG_SPLIT_NO_EMPTY) ?: [];
$terms = array_values(array_unique(array_filter($terms, static fn (string $term): bool => strlen($term) > 1)));

if ($terms === []) {
    respond(400, "# Invalid search query\n\nInclude at least one search term with two or more characters.\n");
}

$ranked = [];
foreach ($sections as $section) {
    $score = 0;

    if (preg_match('/' . preg_quote($query, '/') . '/iu', $section['body']) === 1) {
        $score += 8;
    }

    foreach ($terms as $term) {
        if (preg_match('/' . preg_quote($term, '/') . '/iu', $section['title']) === 1) {
            $score += 5;
        }

        $occurrences = preg_match_all('/' . preg_quote($term, '/') . '/iu', $section['body']);
        $score += min($occurrences === false ? 0 : $occurrences, 5);
    }

    if ($score > 0) {
        $ranked[] = [
            'title' => $section['title'],
            'body' => $section['body'],
            'url' => $section['url'],
            'score' => $score,
        ];
    }
}

usort($ranked, static fn (array $left, array $right): int => $right['score'] <=> $left['score']);

$safeQuery = str_replace(
    ["\\", "`", "*", "_", "[", "]", "<", ">", "#"],
    ["\\\\", "\\`", "\\*", "\\_", "\\[", "\\]", "\\<", "\\>", "\\#"],
    $query
);
$output = '# Search results for: "' . $safeQuery . '"' . "\n\n";

if ($ranked === []) {
    $output .= "No relevant content found. Try a broader query such as services, planning, trading support, or platforms.\n";
    respond(200, $output);
}

foreach (array_slice($ranked, 0, MAX_RESULTS) as $result) {
    $excerpt = preg_replace('/\n{3,}/', "\n\n", trim($result['body'])) ?? trim($result['body']);
    if (strlen($excerpt) > 1200) {
        preg_match('/^.{0,1197}/us', $excerpt, $excerptMatch);
        $excerpt = ($excerptMatch[0] ?? '') . '...';
    }

    $output .= '## ' . $result['title'] . "\n\n";
    $output .= $excerpt . "\n\n";
    $output .= '[Read more on Programmatica](' . $result['url'] . ')' . "\n\n";
}

respond(200, rtrim($output) . "\n");
