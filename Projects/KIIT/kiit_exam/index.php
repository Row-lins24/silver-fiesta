<?php include 'config.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>K.I.I.T Exam System - Professional Testing Platform</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="elegant-bg">
    <nav class="navbar navbar-expand-lg navbar-elegant">
        <div class="container">
            <a class="navbar-brand fw-bold" href="index.php">
                <i class="fas fa-graduation-cap me-2"></i>K.I.I.T Exam System
            </a>
            <div class="navbar-nav ms-auto">
                <?php if(isLoggedIn()): ?>
                    <a class="nav-link" href="dashboard.php">Dashboard</a>
                    <a class="nav-link" href="logout.php">Logout</a>
                <?php else: ?>
                    <a class="nav-link" href="login.php">Login</a>
                    <a class="nav-link" href="register.php">Register</a>
                <?php endif; ?>
            </div>
        </div>
    </nav>

    <div class="container my-5">
        <div class="row justify-content-center">
            <div class="col-lg-8">
                <div class="elegant-card fade-in-up">
                    <div class="card-header-dark text-center">
                        <h1 class="h3 mb-0">Welcome to K.I.I.T Exam System</h1>
                    </div>
                    <div class="card-body p-4 text-center">
                        <div class="icon-wrapper icon-red mx-auto mb-3">
                            <i class="fas fa-graduation-cap fa-2x"></i>
                        </div>
                        <p class="lead text-dark mb-4">
                            Professional online examination platform for comprehensive K.I.I.T assessments.
                        </p>
                        
                        <?php if(isLoggedIn()): ?>
                            <div class="d-grid gap-2 d-md-flex justify-content-md-center">
                                <a href="dashboard.php" class="btn btn-red btn-elegant me-md-2">
                                    Go to Dashboard
                                </a>
                                <a href="my_results.php" class="btn btn-outline-dark-blue btn-elegant">
                                    View Results
                                </a>
                            </div>
                        <?php else: ?>
                            <div class="d-grid gap-2 d-md-flex justify-content-md-center">
                                <a href="login.php" class="btn btn-red btn-elegant me-md-2">
                                    Student Login
                                </a>
                                <a href="register.php" class="btn btn-outline-dark-blue btn-elegant">
                                    Create Account
                                </a>
                            </div>
                            <div class="mt-3">
                                <small class="text-light">
                                    <strong>Admin Access:</strong> admin / password
                                </small>
                            </div>
                        <?php endif; ?>
                    </div>
                </div>

                <!-- Features Section -->
                <div class="row mt-4">
                    <div class="col-md-4 mb-3">
                        <div class="elegant-card h-100 text-center p-3">
                            <div class="icon-wrapper icon-dark-blue mx-auto mb-2">
                                <i class="fas fa-clock fa-lg"></i>
                            </div>
                            <h6 class="text-dark-blue mb-2">Timed Exams</h6>
                            <p class="text-light small">Real-time monitoring with per-question timers</p>
                        </div>
                    </div>
                    <div class="col-md-4 mb-3">
                        <div class="elegant-card h-100 text-center p-3">
                            <div class="icon-wrapper icon-red mx-auto mb-2">
                                <i class="fas fa-chart-line fa-lg"></i>
                            </div>
                            <h6 class="text-dark-blue mb-2">Instant Results</h6>
                            <p class="text-light small">Immediate scoring with detailed analytics</p>
                        </div>
                    </div>
                    <div class="col-md-4 mb-3">
                        <div class="elegant-card h-100 text-center p-3">
                            <div class="icon-wrapper icon-dark-blue mx-auto mb-2">
                                <i class="fas fa-certificate fa-lg"></i>
                            </div>
                            <h6 class="text-dark-blue mb-2">Certificates</h6>
                            <p class="text-light small">Professional certificates for successful candidates</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>