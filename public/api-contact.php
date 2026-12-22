<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Honeypot check
if (!empty($_POST['_gotcha'])) {
    echo json_encode(['success' => true, 'message' => 'Received']);
    exit;
}

$formType = isset($_POST['formType']) ? strip_tags(trim($_POST['formType'])) : 'Contact Inquiry';
$name = isset($_POST['name']) ? strip_tags(trim($_POST['name'])) : '';
$phone = isset($_POST['phone']) ? strip_tags(trim($_POST['phone'])) : '';
$email = isset($_POST['email']) ? filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL) : '';
$company = isset($_POST['company']) ? strip_tags(trim($_POST['company'])) : '';
$service = isset($_POST['service']) ? strip_tags(trim($_POST['service'])) : '';
$message = isset($_POST['message']) ? strip_tags(trim($_POST['message'])) : '';
$preferredDate = isset($_POST['preferredDate']) ? strip_tags(trim($_POST['preferredDate'])) : '';
$preferredTime = isset($_POST['preferredTime']) ? strip_tags(trim($_POST['preferredTime'])) : '';

if (empty($name) || empty($phone) || empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please fill in all required fields with a valid email address.']);
    exit;
}

$to = 'info@tuwabusiness.com';
$subject = "New {$formType} from {$name} - Tuwa Business Website";

$bodyLines = [
    "New {$formType} received from tuwabusiness.com",
    "----------------------------------------",
    "Name: {$name}",
    "Phone: {$phone}",
    "Email: {$email}",
];
if (!empty($company)) $bodyLines[] = "Company: {$company}";
if (!empty($service)) $bodyLines[] = "Service: {$service}";
if (!empty($preferredDate)) $bodyLines[] = "Preferred Date: {$preferredDate}";
if (!empty($preferredTime)) $bodyLines[] = "Preferred Time: {$preferredTime}";
$bodyLines[] = "Message:\n{$message}";
$textBody = implode("\r\n", $bodyLines);

$hasFile = isset($_FILES['document']) && $_FILES['document']['error'] === UPLOAD_ERR_OK;
$headers = "From: Tuwa Website <noreply@tuwabusiness.com>\r\n";
$headers .= "Reply-To: {$name} <{$email}>\r\n";
$headers .= "MIME-Version: 1.0\r\n";

if ($hasFile) {
    $fileTmp = $_FILES['document']['tmp_name'];
    $fileName = basename($_FILES['document']['name']);
    $fileSize = $_FILES['document']['size'];
    $allowedExt = ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'];
    $ext = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

    if (!in_array($ext, $allowedExt) || $fileSize > 5 * 1024 * 1024) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid file type or file exceeds 5MB limit.']);
        exit;
    }

    $boundary = md5(uniqid(time()));
    $headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";

    $emailContent = "--{$boundary}\r\n";
    $emailContent .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $emailContent .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
    $emailContent .= $textBody . "\r\n\r\n";

    $fileData = chunk_split(base64_encode(file_get_contents($fileTmp)));
    $emailContent .= "--{$boundary}\r\n";
    $emailContent .= "Content-Type: application/octet-stream; name=\"{$fileName}\"\r\n";
    $emailContent .= "Content-Transfer-Encoding: base64\r\n";
    $emailContent .= "Content-Disposition: attachment; filename=\"{$fileName}\"\r\n\r\n";
    $emailContent .= $fileData . "\r\n";
    $emailContent .= "--{$boundary}--";
} else {
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $emailContent = $textBody;
}

$sent = @mail($to, $subject, $emailContent, $headers);

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Inquiry sent successfully.']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Server mail delivery failed.']);
}
