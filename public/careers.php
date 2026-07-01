<?php
// Fallback job-application form handler for Hostinger PHP hosting.
// Used automatically by the site's careers form only if no Web3Forms
// access key is configured (see src/lib/forms.ts and DEPLOY.md).

header('Access-Control-Allow-Origin: *');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed');
}

function clean($value) {
    $value = trim($value ?? '');
    return str_replace(["\r", "\n"], '', $value);
}

$name = clean($_POST['name'] ?? '');
$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone = clean($_POST['phone'] ?? '');
$position = clean($_POST['position'] ?? '');
$coverLetter = trim($_POST['coverLetter'] ?? '');

if ($name === '' || !$email || $position === '') {
    http_response_code(400);
    exit('Missing required fields');
}

$to = 'info@ifpztf-ndoumbi.org';
$subject = '[IFP-ZTF Job Application] ' . $position . ' — ' . $name;
$body = "Name: $name\nEmail: $email\nPhone: $phone\nPosition: $position\n\nCover letter:\n$coverLetter\n";
$headers = "From: no-reply@" . $_SERVER['HTTP_HOST'] . "\r\nReply-To: $email\r\n";

$sent = mail($to, $subject, $body, $headers);

header('Content-Type: application/json');
echo json_encode(['success' => (bool) $sent]);
