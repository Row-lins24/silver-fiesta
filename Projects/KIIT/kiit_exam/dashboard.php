<?php
include 'config.php';

if(!isLoggedIn()) {
    redirect('login.php');
}

$user_id = $_SESSION['user_id'];
$role = $_SESSION['role'];

if($role === 'admin') {
    $exams_count    = $pdo->query("SELECT COUNT(*) FROM exams")->fetchColumn();
    $students_count = $pdo->query("SELECT COUNT(*) FROM users WHERE role = 'student'")->fetchColumn();
    $results_count  = $pdo->query("SELECT COUNT(*) FROM results")->fetchColumn();
} else {
    $exams_taken = $pdo->prepare("SELECT COUNT(*) FROM results WHERE student_id = ?");
    $exams_taken->execute([$user_id]);
    $exams_taken_count = $exams_taken->fetchColumn();

    $passed_exams = $pdo->prepare("SELECT COUNT(*) FROM results WHERE student_id = ? AND passed = 1");
    $passed_exams->execute([$user_id]);
    $passed_exams_count = $passed_exams->fetchColumn();

    $available_exams = $pdo->query("SELECT COUNT(*) FROM exams WHERE is_active = 1")->fetchColumn();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - K.I.I.T Exam System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="elegant-bg">

    <!-- ===== NAVBAR ===== -->
    <nav class="navbar navbar-expand-lg navbar-elegant">
        <div class="container">
            <a class="navbar-brand fw-bold" href="dashboard.php">
                <i class="fas fa-tachometer-alt me-2"></i>Dashboard
            </a>
            <div class="navbar-nav ms-auto">
                <span class="navbar-text me-3 text-white">Welcome, <?php echo $_SESSION['full_name']; ?></span>
                <a class="nav-link" href="logout.php">Logout</a>
            </div>
        </div>
    </nav>

    <!-- ===== HEADER BANNER ===== -->
    <div class="dashboard-header">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-md-8">
                    <h1 class="h3 mb-1">Welcome back, <?php echo $_SESSION['full_name']; ?>!</h1>
                    <p class="mb-0 opacity-75">
                        <?php echo $role === 'admin' ? 'System Administrator Panel' : 'Student Examination Portal'; ?>
                    </p>
                </div>
                <div class="col-md-4 text-md-end">
                    <span class="badge badge-red badge-elegant">
                        <?php echo ucfirst($role); ?>
                    </span>
                </div>
            </div>
        </div>
    </div>

    <div class="container mb-5">

        <!-- ============================================================ -->
        <!--  ADMIN DASHBOARD                                              -->
        <!-- ============================================================ -->
        <?php if($role === 'admin'): ?>

            <div class="row mb-4">
                <div class="col-md-4 mb-3">
                    <div class="stats-card stats-card-dark h-100">
                        <div class="card-body text-center p-3">
                            <div class="icon-wrapper icon-red mx-auto mb-2">
                                <i class="fas fa-file-alt fa-lg"></i>
                            </div>
                            <h6 class="card-title mb-1">Total Exams</h6>
                            <h3 class="fw-bold mb-0"><?php echo $exams_count; ?></h3>
                        </div>
                    </div>
                </div>
                <div class="col-md-4 mb-3">
                    <div class="stats-card stats-card-red h-100">
                        <div class="card-body text-center p-3">
                            <div class="icon-wrapper mx-auto mb-2">
                                <i class="fas fa-users fa-lg"></i>
                            </div>
                            <h6 class="card-title mb-1">Total Students</h6>
                            <h3 class="fw-bold mb-0"><?php echo $students_count; ?></h3>
                        </div>
                    </div>
                </div>
                <div class="col-md-4 mb-3">
                    <div class="stats-card stats-card-blue h-100">
                        <div class="card-body text-center p-3">
                            <div class="icon-wrapper mx-auto mb-2">
                                <i class="fas fa-chart-bar fa-lg"></i>
                            </div>
                            <h6 class="card-title mb-1">Exam Results</h6>
                            <h3 class="fw-bold mb-0"><?php echo $results_count; ?></h3>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row">
                <div class="col-12">
                    <div class="elegant-card">
                        <div class="card-header-red">
                            <h5 class="mb-0">Administrative Actions</h5>
                        </div>
                        <div class="card-body p-3">
                            <div class="row g-2">
                                <div class="col-md-3 col-6">
                                    <a href="exams.php" class="btn btn-red btn-elegant w-100 h-100 d-flex flex-column align-items-center justify-content-center p-2">
                                        <i class="fas fa-file-alt fa-lg mb-1"></i>
                                        <span class="small">Manage Exams</span>
                                    </a>
                                </div>
                                <div class="col-md-3 col-6">
                                    <a href="results.php" class="btn btn-dark-blue btn-elegant w-100 h-100 d-flex flex-column align-items-center justify-content-center p-2">
                                        <i class="fas fa-chart-line fa-lg mb-1"></i>
                                        <span class="small">View Results</span>
                                    </a>
                                </div>
                                <div class="col-md-3 col-6">
                                    <a href="students.php" class="btn btn-red btn-elegant w-100 h-100 d-flex flex-column align-items-center justify-content-center p-2">
                                        <i class="fas fa-users fa-lg mb-1"></i>
                                        <span class="small">Manage Students</span>
                                    </a>
                                </div>
                                <div class="col-md-3 col-6">
                                    <a href="certificates.php" class="btn btn-dark-blue btn-elegant w-100 h-100 d-flex flex-column align-items-center justify-content-center p-2">
                                        <i class="fas fa-certificate fa-lg mb-1"></i>
                                        <span class="small">Certificates</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        <!-- ============================================================ -->
        <!--  STUDENT DASHBOARD                                            -->
        <!-- ============================================================ -->
        <?php else: ?>

            <div class="row">

                <!-- ===== LEFT SIDEBAR — Quick Actions ===== -->
                <div class="col-lg-3 col-md-4 mb-4">

                    <!-- Student Info Card -->
                    <div class="elegant-card mb-3">
                        <div class="card-header-red text-center py-3">
                            <div class="mb-2">
                                <i class="fas fa-user-circle fa-3x text-white"></i>
                            </div>
                            <h6 class="mb-0 text-white fw-bold"><?php echo $_SESSION['full_name']; ?></h6>
                            <small class="text-white opacity-75">Student</small>
                        </div>
                    </div>

                    <!-- Quick Actions Card -->
                    <div class="elegant-card">
                        <div class="card-header-dark">
                            <h6 class="mb-0 fw-bold">
                                <i class="fas fa-bolt me-2"></i>Quick Actions
                            </h6>
                        </div>
                        <div class="card-body p-2">
                            <div class="d-grid gap-2">

                                <a href="dashboard.php#available-exams"
                                   class="btn btn-red btn-elegant d-flex align-items-center gap-2 px-3">
                                    <i class="fas fa-play-circle fa-fw"></i>
                                    <span>Take Exam</span>
                                </a>

                                <a href="my_results.php"
                                   class="btn btn-dark-blue btn-elegant d-flex align-items-center gap-2 px-3">
                                    <i class="fas fa-chart-line fa-fw"></i>
                                    <span>My Results</span>
                                </a>

                                <a href="certificates.php"
                                   class="btn btn-red btn-elegant d-flex align-items-center gap-2 px-3">
                                    <i class="fas fa-award fa-fw"></i>
                                    <span>My Certificates</span>
                                </a>

                                <hr class="my-1">

                                <a href="logout.php"
                                   class="btn btn-outline-dark-blue btn-elegant d-flex align-items-center gap-2 px-3">
                                    <i class="fas fa-sign-out-alt fa-fw"></i>
                                    <span>Logout</span>
                                </a>

                            </div>
                        </div>
                    </div>

                </div>
                <!-- END LEFT SIDEBAR -->

                <!-- ===== RIGHT CONTENT AREA ===== -->
                <div class="col-lg-9 col-md-8">

                    <!-- Stat Cards Row -->
                    <div class="row mb-4">
                        <div class="col-md-4 mb-3">
                            <div class="stats-card stats-card-dark h-100">
                                <div class="card-body text-center p-3">
                                    <div class="icon-wrapper icon-red mx-auto mb-2">
                                        <i class="fas fa-file-alt fa-lg"></i>
                                    </div>
                                    <h6 class="card-title mb-1">Exams Taken</h6>
                                    <h3 class="fw-bold mb-0"><?php echo $exams_taken_count; ?></h3>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4 mb-3">
                            <div class="stats-card stats-card-red h-100">
                                <div class="card-body text-center p-3">
                                    <div class="icon-wrapper mx-auto mb-2">
                                        <i class="fas fa-check-circle fa-lg"></i>
                                    </div>
                                    <h6 class="card-title mb-1">Exams Passed</h6>
                                    <h3 class="fw-bold mb-0"><?php echo $passed_exams_count; ?></h3>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4 mb-3">
                            <div class="stats-card stats-card-blue h-100">
                                <div class="card-body text-center p-3">
                                    <div class="icon-wrapper mx-auto mb-2">
                                        <i class="fas fa-bullseye fa-lg"></i>
                                    </div>
                                    <h6 class="card-title mb-1">Available Exams</h6>
                                    <h3 class="fw-bold mb-0"><?php echo $available_exams; ?></h3>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Available Examinations -->
                    <div class="elegant-card" id="available-exams">
                        <div class="card-header-dark">
                            <h5 class="mb-0">
                                <i class="fas fa-list-alt me-2"></i>Available Examinations
                            </h5>
                        </div>
                        <div class="card-body">
                            <?php
                            $stmt  = $pdo->query("SELECT * FROM exams WHERE is_active = 1");
                            $exams = $stmt->fetchAll();

                            if($exams): ?>
                                <div class="row">
                                    <?php foreach($exams as $exam):
                                        $question_count = $pdo->prepare("SELECT COUNT(*) FROM questions WHERE exam_id = ?");
                                        $question_count->execute([$exam['id']]);
                                        $total_questions = $question_count->fetchColumn();

                                        $taken = $pdo->prepare("SELECT id FROM results WHERE exam_id = ? AND student_id = ?");
                                        $taken->execute([$exam['id'], $user_id]);
                                        $is_taken = $taken->fetch();
                                    ?>
                                    <div class="col-lg-6 mb-3">
                                        <div class="elegant-card h-100">
                                            <div class="card-body">
                                                <h6 class="card-title text-dark-blue mb-2"><?php echo $exam['title']; ?></h6>
                                                <p class="card-text text-light small mb-2"><?php echo $exam['description']; ?></p>
                                                <div class="row g-1 mb-2">
                                                    <div class="col-6">
                                                        <small class="text-dark-blue fw-semibold">Questions:</small>
                                                        <div class="text-dark small"><?php echo $total_questions; ?></div>
                                                    </div>
                                                    <div class="col-6">
                                                        <small class="text-dark-blue fw-semibold">Time per question:</small>
                                                        <div class="text-dark small"><?php echo $exam['time_per_question']; ?>s</div>
                                                    </div>
                                                    <div class="col-6">
                                                        <small class="text-dark-blue fw-semibold">Pass percentage:</small>
                                                        <div class="text-dark small"><?php echo $exam['pass_percentage']; ?>%</div>
                                                    </div>
                                                    <div class="col-6">
                                                        <small class="text-dark-blue fw-semibold">Status:</small>
                                                        <div>
                                                            <?php if($is_taken): ?>
                                                                <span class="badge badge-blue badge-elegant">Completed</span>
                                                            <?php else: ?>
                                                                <span class="badge badge-red badge-elegant">Available</span>
                                                            <?php endif; ?>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="card-footer bg-off-white">
                                                <?php if($is_taken): ?>
                                                    <button class="btn btn-outline-dark-blue btn-elegant w-100 small" disabled>
                                                        <i class="fas fa-check me-1"></i>Exam Completed
                                                    </button>
                                                <?php else: ?>
                                                    <a href="take_exam.php?exam_id=<?php echo $exam['id']; ?>" class="btn btn-red btn-elegant w-100 small">
                                                        <i class="fas fa-play-circle me-1"></i>Start Examination
                                                    </a>
                                                <?php endif; ?>
                                            </div>
                                        </div>
                                    </div>
                                    <?php endforeach; ?>
                                </div>
                            <?php else: ?>
                                <div class="text-center py-4">
                                    <i class="fas fa-inbox fa-2x text-light mb-2"></i>
                                    <h6 class="text-dark-blue">No exams available</h6>
                                    <p class="text-light small mb-0">Check back later for new examination opportunities.</p>
                                </div>
                            <?php endif; ?>
                        </div>
                    </div>

                </div>
                <!-- END RIGHT CONTENT -->

            </div>

        <?php endif; ?>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
