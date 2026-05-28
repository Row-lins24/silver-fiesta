<?php
include 'config.php';

if(isLoggedIn()) {
    redirect('dashboard.php');
}

if($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = sanitize($_POST['username']);
    $password = $_POST['password'];
    
    $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ?");
    $stmt->execute([$username]);
    $user = $stmt->fetch();
    
    if($user && password_verify($password, $user['password'])) {
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        $_SESSION['role'] = $user['role'];
        $_SESSION['full_name'] = $user['full_name'];
        
        redirect('dashboard.php');
    } else {
        $error = "Invalid username or password!";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - K:I:I:T Exam System</title>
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
                            <h4 class="mb-0">Secure Login</h4>
                        </div>
                        <div class="card-body p-4">
                            <?php if(isset($error)): ?>
                                <div class="alert alert-danger alert-elegant">
                                    <?php echo $error; ?>
                                </div>
                            <?php endif; ?>
                            
                            <form method="POST">
                                <div class="mb-3">
                                    <label for="username" class="form-label text-dark-blue fw-semibold">Username</label>
                                    <input type="text" class="form-control form-control-elegant" id="username" name="username" required>
                                </div>
                                
                                <div class="mb-4">
                                    <label for="password" class="form-label text-dark-blue fw-semibold">Password</label>
                                    <input type="password" class="form-control form-control-elegant" id="password" name="password" required>
                                </div>
                                
                                <button type="submit" class="btn btn-red btn-elegant w-100 mb-3">
                                    Sign In
                                </button>
                            </form>
                            
                            <div class="text-center">
                                <p class="text-light mb-0">
                                    Don't have an account? 
                                    <a href="register.php" class="text-red text-decoration-none fw-semibold">Register here</a>
                                </p>
                            </div>
                            
                            <div class="text-center mt-3 pt-3 border-top">
                                <small class="text-light">
                                    <strong>Demo Access:</strong><br>
                                    Admin: admin / password<br>
                                    Student: student1 / password
                                </small>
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