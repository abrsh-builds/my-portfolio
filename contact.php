<?php
if (isset($_POST["send"])) {
    $subject = $_POST["subject"];
    $message = "Name: " . $_POST["name"] . "\n";
    $message = $message . "Email: " . $_POST["email"] . "\n";
    $message = $message . "Message: " . $_POST["message"];
    $to = "abrehamabyu731@gmail.com";


    if (mail($to, $subject, $message)) {
        echo "Message sent successfully!";
    } else {
        echo "Message could not be sent.";
    }
} else {
    echo "Please submit the contact form.";
}
?>
