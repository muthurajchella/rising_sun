<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $to = 'ramesh@risingsunglobal.tech';
    $subject = 'New Contact Form Submission from ' . $data['fullName'];
    
    $message = "New Contact Form Submission\n\n";
    $message .= "Full Name: " . $data['fullName'] . "\n";
    $message .= "Company: " . $data['company'] . "\n";
    $message .= "Email: " . $data['email'] . "\n";
    $message .= "Phone: " . $data['phone'] . "\n";
    $message .= "Project Type: " . $data['projectType'] . "\n";
    $message .= "Budget Range: " . $data['budget'] . "\n";
    $message .= "Preferred Timeline: " . $data['timeline'] . "\n\n";
    $message .= "Project Details:\n" . $data['details'];
    
    $headers = "From: noreply@risingsunglobal.tech\r\n";
    $headers .= "Reply-To: " . $data['email'] . "\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    
    if (mail($to, $subject, $message, $headers)) {
        echo json_encode(['success' => true, 'message' => 'Email sent successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to send email']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
