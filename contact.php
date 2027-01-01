<?php
if (isset($_POST["send"], $_POST["name"], $_POST["email"], $_POST["subject"], $_POST["message"])) {
    $name = $_POST["name"];
    $email = $_POST["email"];
    $subject = $_POST["subject"];
    $message = $_POST["message"];

    if ($name == "" || $email == "" || $subject == "" || $message == "") {
        echo "Please complete all fields.";
    } else {
        require "conn.php";

        $qry = "INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)";
        $stmt = mysqli_prepare($connection, $qry);
        mysqli_stmt_bind_param($stmt, "ssss", $name, $email, $subject, $message);

        if (mysqli_stmt_execute($stmt)) {
            echo "Message saved successfully!";
        } else {
            echo "Message could not be saved.";
        }
    }
} else {
    echo "Please submit the contact form.";
}
?>
