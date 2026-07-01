<?php
// Fallback pre-registration form handler for Hostinger PHP hosting.
// Used automatically by the site's registration form only if no
// Web3Forms access key is configured (see src/lib/forms.ts and DEPLOY.md).

header('Access-Control-Allow-Origin: *');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed');
}

function clean($value) {
    $value = trim($value ?? '');
    return str_replace(["\r", "\n"], '', $value);
}

$fields = [
    'firstName' => clean($_POST['firstName'] ?? ''),
    'lastName' => clean($_POST['lastName'] ?? ''),
    'dob' => clean($_POST['dob'] ?? ''),
    'gender' => clean($_POST['gender'] ?? ''),
    'phone' => clean($_POST['phone'] ?? ''),
    'email' => clean($_POST['email'] ?? ''),
    'region' => clean($_POST['region'] ?? ''),
    'highestDiploma' => clean($_POST['highestDiploma'] ?? ''),
    'institute' => clean($_POST['institute'] ?? ''),
    'field' => clean($_POST['field'] ?? ''),
    'program' => clean($_POST['program'] ?? ''),
];

if ($fields['firstName'] === '' || $fields['lastName'] === '' || $fields['phone'] === '') {
    http_response_code(400);
    exit('Missing required fields');
}

$to = 'info@ifpztf-ndoumbi.org';
$subject = '[IFP-ZTF Pre-Registration] ' . $fields['firstName'] . ' ' . $fields['lastName'];
$body = "New pre-registration submitted:\n\n";
foreach ($fields as $key => $value) {
    $body .= "$key: $value\n";
}
$replyTo = filter_var($fields['email'], FILTER_VALIDATE_EMAIL) ?: 'no-reply@' . $_SERVER['HTTP_HOST'];
$headers = "From: no-reply@" . $_SERVER['HTTP_HOST'] . "\r\nReply-To: $replyTo\r\n";

$sent = mail($to, $subject, $body, $headers);

header('Content-Type: application/json');
echo json_encode(['success' => (bool) $sent]);
