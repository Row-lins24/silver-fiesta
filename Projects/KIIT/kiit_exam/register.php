<?php
include 'config.php';

if(isLoggedIn()) {
    redirect('dashboard.php');
}

if($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = sanitize($_POST['username']);
    $email = sanitize($_POST['email']);
    $password = $_POST['password'];
    $confirm_password = $_POST['confirm_password'];
    $full_name = sanitize($_POST['full_name']);
    
    if($password !== $confirm_password) {
        $error = "Passwords do not match!";
    } else {
        $stmt = $pdo->prepare("SELECT id FROM users WHERE username = ? OR email = ?");
        $stmt->execute([$username, $email]);
        
        if($stmt->rowCount() > 0) {
            $error = "Username or email already exists!";
        } else {
            $hashed_password = password_hash($password, PASSWORD_DEFAULT);
            $stmt = $pdo->prepare("INSERT INTO users (username, email, password, full_name, role) VALUES (?, ?, ?, ?, 'student')");
            
            if($stmt->execute([$username, $email, $hashed_password, $full_name])) {
                $_SESSION['success'] = "Registration successful! Please login.";
                redirect('login.php');
            } else {
                $error = "Registration failed!";
            }
        }
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register - MCQ Exam System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="elegant-bg">
    <div class="login-container">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-6 col-lg-5">
                    <div class="elegant-card fade-in-up">
                        <div class="card-header-red text-center">
                            <h4 class="mb-0">Create Account</h4>
                        </div>
                        <div class="card-body p-4">
                            <?php if(isset($error)): ?>
                                <div class="alert alert-danger alert-elegant">
                                    <?php echo $error; ?>
                                </div>
                            <?php endif; ?>
                            
                            <form method="POST">
                                <div class="mb-3">
                                    <label for="full_name" class="form-label text-dark-blue fw-semibold">Full Name</label>
                                    <input type="text" class="form-control form-control-elegant" id="full_name" name="full_name" required>
                                </div>
                                <div class="mb-3">
                                    <label for="username" class="form-label text-dark-blue fw-semibold">Username</label>
                                    <input type="text" class="form-control form-control-elegant" id="username" name="username" required>
                                </div>
                                <div class="mb-3">
                                    <label for="email" class="form-label text-dark-blue fw-semibold">Email</label>
                                    <input type="email" class="form-control form-control-elegant" id="email" name="email" required>
                                </div>
                                <div class="mb-3">
                                    <label for="password" class="form-label text-dark-blue fw-semibold">Password</label>
                                    <input type="password" class="form-control form-control-elegant" id="password" name="password" required>
                                </div>
                                <div class="mb-4">
                                    <label for="confirm_password" class="form-label text-dark-blue fw-semibold">Confirm Password</label>
                                    <input type="password" class="form-control form-control-elegant" id="confirm_password" name="confirm_password" required>
                                </div>
                                <button type="submit" class="btn btn-red btn-elegant w-100">Register</button>
                            </form>
                            
                            <div class="text-center mt-3">
                                <p class="text-light mb-0">
                                    Already have an account? 
                                    <a href="login.php" class="text-red text-decoration-none fw-semibold">Login here</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>