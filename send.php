<?php
 $servername = "localhost";
 $username = "root";
 $password = "";
 $db_name = "myDB"; // Corrected database name
 
 // Create connection
 $conn = mysqli_connect($servername,$username,$password,$db_name);
 
 // Check connection
 if (!$conn) {
     die("Connection failed: " . mysqli_connect_error());
 }
 
 // Retrieve POST data
 $name1 = $_POST["username"];
 $email = $_POST["password"];
 $message = $_POST["email"];
 
 // Prepare and bind
 $stmt = $conn->prepare("INSERT INTO users (username, password, email) VALUES (?, ?, ?)"); // Corrected table name
 $stmt->bind_param("sss", $name1, $email, $message);
 
 // Execute the statement
 if ($stmt->execute()) {
     header('location:Page1R index.html');
 } else {
     echo "Something went wrong: " . $stmt->error;
 }
 
 // Close the statement and connection
 $stmt->close();
 $conn->close();
 ?>