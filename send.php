<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

header('Content-Type: application/json; charset=utf-8');
error_reporting(0);
ini_set('display_errors', 0);

require __DIR__ . '/phpmailer/Exception.php';
require __DIR__ . '/phpmailer/PHPMailer.php';
require __DIR__ . '/phpmailer/SMTP.php';

$response = [
    'success' => false,
    'message' => 'Unable to send message. Please try again later.'
];

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$mobileNo = trim($_POST['mobile_no'] ?? '');
$destination = trim($_POST['destination'] ?? '');
$officeAddress = trim($_POST['office_address'] ?? '');

if (empty($name) || empty($email) || empty($mobileNo)) {
    echo json_encode([
        'success' => false,
        'message' => 'Please fill in your name, email, and phone number.'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'success' => false,
        'message' => 'Please enter a valid email address.'
    ]);
    exit;
}

try {
    $mailPrimary = new PHPMailer(true);
    $mailPrimary->isSMTP();
    $mailPrimary->Host = 'smtp.gmail.com';
    $mailPrimary->SMTPAuth = true;
    $mailPrimary->Username = 'npcoder123@gmail.com';
    $mailPrimary->Password = 'ngbgfespyeibnpkk';
    $mailPrimary->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mailPrimary->Port = 465;

    $mailPrimary->setFrom('npcoder123@gmail.com', 'Next Trip Expedition');
    $mailPrimary->addAddress($email, $name);
    $mailPrimary->isHTML(true);
    $mailPrimary->Subject = 'Thank you for your inquiry';
    $mailPrimary->Body = "
        <p>Hi " . htmlspecialchars($name) . ",</p>
        <p>Thank you for contacting Next Trip Expedition. We have received your travel request for <strong>" . htmlspecialchars($destination) . "</strong>.</p>
        <p>Our team will review your details and reach out to you shortly at <strong>" . htmlspecialchars($mobileNo) . "</strong>.</p>
        <p>Best regards,<br>Next Trip Expedition Team</p>
    ";
    $mailPrimary->send();

    $mailCopy = new PHPMailer(true);
    $mailCopy->isSMTP();
    $mailCopy->Host = 'smtp.gmail.com';
    $mailCopy->SMTPAuth = true;
    $mailCopy->Username = 'npcoder123@gmail.com';
    $mailCopy->Password = 'ngbgfespyeibnpkk';
    $mailCopy->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mailCopy->Port = 465;

    $mailCopy->setFrom('npcoder123@gmail.com', 'Next Trip Expedition');
    $mailCopy->addAddress('npcoder123@gmail.com', 'Admin');
    $mailCopy->isHTML(true);
    $mailCopy->Subject = 'New travel inquiry received';
    $mailCopy->Body = "
        <h2>New Inquiry Received</h2>
        <p><strong>Name:</strong> " . htmlspecialchars($name) . "</p>
        <p><strong>Email:</strong> " . htmlspecialchars($email) . "</p>
        <p><strong>Phone:</strong> " . htmlspecialchars($mobileNo) . "</p>
        <p><strong>Destination:</strong> " . htmlspecialchars($destination) . "</p>
        <p><strong>Message:</strong> " . nl2br(htmlspecialchars($officeAddress)) . "</p>
    ";
    $mailCopy->send();

    $response = [
        'success' => true,
        'message' => ' Thank you! Your inquiry has been sent successfully.'
    ];
} catch (Exception $e) {
    error_log('PHPMailer exception: ' . $e->getMessage());
    $response = [
        'success' => false,
        'message' => 'Message could not be sent. Please try again later.'
    ];
}

echo json_encode($response);
exit;
?>