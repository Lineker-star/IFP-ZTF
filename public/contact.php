<?php
// Fallback contact form handler for Hostinger PHP hosting.
// Used automatically by the site's contact form only if no Web3Forms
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
$subject = clean($_POST['subject'] ?? 'Website contact form');
$message = trim($_POST['message'] ?? '');

if ($name === '' || !$email || $message === '') {
    http_response_code(400);
    exit('Missing required fields');
}

$to = 'info@ifpztf-ndoumbi.org';
$mailSubject = '[IFP-ZTF Contact] ' . $subject;
$body = "Name: $name\nEmail: $email\nSubject: $subject\n\nMessage:\n$message\n";
$headers = "From: no-reply@" . $_SERVER['HTTP_HOST'] . "\r\nReply-To: $email\r\n";

$sent = mail($to, $mailSubject, $body, $headers);

header('Content-Type: application/json');
echo json_encode(['success' => (bool) $sent]);
