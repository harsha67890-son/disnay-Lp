<?php
session_start();

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

if(isset($_POST['bookService']))
{

    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $adults = $_POST['adults'];
    $children = $_POST['children'];
    $budget = $_POST['budget'];
    $date = $_POST['date'];


//Create an instance; passing `true` enables exceptions
$mail = new PHPMailer(true);

try {
    //Server settings
    // $mail->SMTPDebug = SMTP::DEBUG_SERVER;                      //Enable verbose debug output
    $mail->isSMTP();                                            //Send using SMTPd:\xampp\htdocs\Integrity\PHPMailer
    $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
    $mail->Host       = 'mail.convomax.com';                     //Set the SMTP server to send through
    $mail->Username   = 'sendmail@convomax.com';                     //SMTP username
    $mail->Password   = 'Convomax@27';                               //SMTP password
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;            //ENCRYPTION_SMTPS 465 :Enable implicit TLS encryption
    $mail->Port       = 587;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`

    //Recipients
    $mail->setFrom('sendmail@convomax.com', 'Voyage');
    $mail->addAddress('leads@convomax.com', 'Admin'); //Add a recipient
 
    
   
    

    //Content
    $mail->isHTML(true);                                  //Set email format to HTML
    $mail->Subject = 'Enquiry For Disney Cruise - Voyage LP';
    $mail->Body    = '<h3>Hello, you get a new enquiry</h3>
    
    <h4>Name: '.$name.'</h4>
    <h4>Email: '.$email.'</h4>
    <h4>Contact: '.$phone.'</h4>
    <h4>Counter For Adults: '.$adults.'</h4>
    <h4>Counter For Children: '.$children.' </h4>
    <H4>Is your budget over 3 Lakh Rupees?:'.$budget.'</h4>
    <h4>Date: '.$date.' </h4>
    
    
    ';
    // $mail->AltBody = 'This is the body in plain text for non-HTML mail clients';

    if($mail->send()){
        $_SESSION['status'] = "Thank you! Your message has been sent successfully.";
        $_SESSION['status_type'] = "success"; 
        header("Location: thankyou.php"); // Redirect to Thank You page
        exit(0);
    }
    else{
        $_SESSION['status'] = "Message could not be sent. Please try again later.";
        $_SESSION['status_type'] = "error"; 
        // header("Location: {$_SERVER["HTTP_REFERER"]}");
        // exit(0);
    }
    // $mail->send();
    // echo 'Message has been sent';
} catch (Exception $e) {
    echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
}
header("Location: {$_SERVER['HTTP_REFERER']}");
exit(0);
}
else{
    echo 'Message has been Not sent'; 
}
?>