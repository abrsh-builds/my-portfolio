<?php
// Check that the form and its fields were submitted.
if (!isset($_POST["send"], $_POST["name"], $_POST["email"], $_POST["subject"], $_POST["message"])) {
    echo "Please submit the contact form.";
    exit;
}

// Read the values sent by the form.
$name = $_POST["name"];
$email = $_POST["email"];
$subject = $_POST["subject"];
$message = $_POST["message"];

// Stop if any field is empty.
if ($name == "" || $email == "" || $subject == "" || $message == "") {
    echo "Please complete all fields.";
    exit;
}

include "conn.php";

// Prepare the insert and attach the four text values.
$sql = "INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)";
$statement = mysqli_prepare($connection, $sql);
mysqli_stmt_bind_param($statement, "ssss", $name, $email, $subject, $message);

if (!mysqli_stmt_execute($statement)) {
    echo "Message could not be saved.";
    exit;
}
?>
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Message saved | Portfolio</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <main class="section">
      <div class="card">
        <h1>Thank you!</h1>
        <p>Your message has been saved.</p>
        <a class="btn" href="index.html#contact">Click to go back to the site</a>
      </div>
    </main>
  </body>
</html>
