<?php

// Required by spec: send Applicant ID, Name, and CV filename via $_GET
$applicant_id = $_GET["applicant_id"] ?? "";
$name = $_GET["name"] ?? "";
$cv = $_GET["cv"] ?? "";

// Required by spec: retrieve at least two values using $_REQUEST
$email = $_REQUEST["email"] ?? "";
$phone = $_REQUEST["phone"] ?? "";

// Remaining fields also passed along for the success page
$gender = $_GET["gender"] ?? "";
$job_position = $_GET["job_position"] ?? "";
$qualification = $_GET["qualification"] ?? "";
$address = $_GET["address"] ?? "";

?>

<!DOCTYPE html>
<html>
<head>
    <title>Application Successful</title>
</head>

<body>

<h2>=================================</h2>
<h2>APPLICATION SUCCESSFUL</h2>
<h2>=================================</h2>

<p>
    <strong>Applicant ID:</strong>
    <?php echo htmlspecialchars($applicant_id); ?>
</p>

<p>
    <strong>Name:</strong>
    <?php echo htmlspecialchars($name); ?>
</p>

<p>
    <strong>Email:</strong>
    <?php echo htmlspecialchars($email); ?>
</p>

<p>
    <strong>Phone:</strong>
    <?php echo htmlspecialchars($phone); ?>
</p>

<p>
    <strong>Gender:</strong>
    <?php echo htmlspecialchars($gender); ?>
</p>

<p>
    <strong>Job Position:</strong>
    <?php echo htmlspecialchars($job_position); ?>
</p>

<p>
    <strong>Qualification:</strong>
    <?php echo htmlspecialchars($qualification); ?>
</p>

<p>
    <strong>Address:</strong>
    <?php echo htmlspecialchars($address); ?>
</p>

<p>
    <strong>Uploaded CV:</strong>
    <?php echo htmlspecialchars($cv); ?>
</p>

<p>Application submitted successfully.</p>

<a href="index (1).php">Submit Another Application</a>

</body>
</html>
