<?php
 $servername = "localhost";
 $username = "root";
 $password = "";
 $db_name = "myDB";
 
 // Create connection
 $conn = mysqli_connect($servername, $username, $password, $db_name);
 
 // Check connection
 if (!$conn) {
     die("Connection failed: " . mysqli_connect_error());
 }
 
 // Input username and password (assumed to be received from a form)
 $input_username = $_POST['username'];
 $input_password = $_POST['password'];
 
 // Use prepared statement to prevent SQL injection
 $stmt = $conn->prepare("SELECT username, email FROM users WHERE username = ? AND password = ?");
 $stmt->bind_param("ss", $input_username, $input_password);
 
 // Execute the query
 $stmt->execute();
 $result = $stmt->get_result();
 
 // Check if the user exists
 if ($result->num_rows > 0) {
     // Fetch user data
     $row = $result->fetch_assoc();
     header('location:Page1R index.html');
 } else {
     echo "Invalid username or password.";
 }
 
 // Close the connection
 $stmt->close();
 $conn->close();
 ?>