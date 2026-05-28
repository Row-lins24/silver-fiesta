<?php
include 'config.php';

if(!isLoggedIn() || isAdmin()) {
    redirect('login.php');
}

$result_id = isset($_GET['result_id']) ? intval($_GET['result_id']) : 0;

$stmt = $pdo->prepare("
    SELECT r.*, e.title as exam_title, e.pass_percentage, u.full_name 
    FROM results r 
    JOIN exams e ON r.exam_id = e.id 
    JOIN users u ON r.student_id = u.id 
    WHERE r.id = ? AND r.student_id = ?
");
$stmt->execute([$result_id, $_SESSION['user_id']]);
$result = $stmt->fetch();

if(!$result) {
    redirect('dashboard.php');
}

$certificate = null;
if($result['percentage'] >= 50) {
    $stmt = $pdo->prepare("SELECT * FROM certificates WHERE result_id = ?");
    $stmt->execute([$result_id]);
    $certificate = $stmt->fetch();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exam Result - MCQ Exam System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="professional-bg">
    <nav class="navbar navbar-expand-lg navbar-professional">
        <div class="container">
            <a class="navbar-brand fw-bold" href="dashboard.php">
                <span class="d-inline-block align-middle">📊 Exam Result</span>
            </a>
            <div class="navbar-nav ms-auto">
                <a class="nav-link" href="dashboard.php">Dashboard</a>
                <a class="nav-link" href="my_results.php">My Results</a>
            </div>
        </div>
    </nav>

    <div class="container my-5">
        <div class="row justify-content-center">
            <div class="col-lg-8">
                <div class="professional-card">
                    <div class="card-header-red text-center">
                        <h4 class="mb-0">Examination Result</h4>
                    </div>
                    <div class="card-body p-5 text-center">
                        <?php if($result['passed']): ?>
                            <div class="alert alert-success alert-professional mb-4">
                                <div class="icon-wrapper icon-red mx-auto mb-3">
                                    <i class="fas fa-trophy fa-2x"></i>
                                </div>
                                <h5 class="mb-2">Congratulations! You Passed!</h5>
                                <p class="mb-0">You have successfully completed the examination</p>
                            </div>
                        <?php else: ?>
                            <div class="alert alert-danger alert-professional mb-4">
                                <div class="icon-wrapper mx-auto mb-3">
                                    <i class="fas fa-times-circle fa-2x"></i>
                                </div>
                                <h5 class="mb-2">Not Qualified</h5>
                                <p class="mb-0">Better luck next time! Keep practicing.</p>
                            </div>
                        <?php endif; ?>

                        <div class="row mb-4">
                            <div class="col-md-6 mb-3">
                                <div class="professional-card h-100">
                                    <div class="card-body text-center p-4">
                                        <div class="icon-wrapper icon-medium-blue mx-auto mb-3">
                                            <i class="fas fa-chart-bar fa-lg"></i>
                                        </div>
                                        <h6 class="text-dark-blue mb-2">Score</h6>
                                        <h3 class="text-dark fw-bold"><?php echo $result['score']; ?>/<?php echo $result['total_questions']; ?></h3>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6 mb-3">
                                <div class="professional-card h-100">
                                    <div class="card-body text-center p-4">
                                        <div class="icon-wrapper icon-red mx-auto mb-3">
                                            <i class="fas fa-percentage fa-lg"></i>
                                        </div>
                                        <h6 class="text-dark-blue mb-2">Percentage</h6>
                                        <h3 class="fw-bold <?php echo $result['passed'] ? 'text-success' : 'text-danger'; ?>">
                                            <?php echo number_format($result['percentage'], 2); ?>%
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="row mb-4">
                            <div class="col-md-6 mb-3">
                                <div class="professional-card h-100">
                                    <div class="card-body text-center p-4">
                                        <h6 class="text-dark-blue mb-2">Pass Percentage</h6>
                                        <h4 class="text-dark fw-bold"><?php echo $result['pass_percentage']; ?>%</h4>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6 mb-3">
                                <div class="professional-card h-100">
                                    <div class="card-body text-center p-4">
                                        <h6 class="text-dark-blue mb-2">Time Taken</h6>
                                        <h4 class="text-dark fw-bold"><?php echo gmdate("H:i:s", $result['time_taken']); ?></h4>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="professional-card bg-off-white mb-4">
                            <div class="card-body">
                                <div class="row text-center">
                                    <div class="col-6">
                                        <small class="text-dark-blue fw-semibold">Exam</small>
                                        <div class="text-dark"><?php echo $result['exam_title']; ?></div>
                                    </div>
                                    <div class="col-6">
                                        <small class="text-dark-blue fw-semibold">Completed</small>
                                        <div class="text-dark"><?php echo date('M j, Y g:i A', strtotime($result['completed_at'])); ?></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Certificate Eligibility Message -->
                        <?php if($result['percentage'] >= 50): ?>
                            <div class="alert alert-info alert-professional mb-4">
                                <i class="fas fa-award me-2"></i>
                                <strong>Certificate Eligible!</strong> You scored <?php echo number_format($result['percentage'], 2); ?>% which is above the <?php echo CERTIFICATE_THRESHOLD; ?>% threshold.
                            </div>
                        <?php else: ?>
                            <div class="alert alert-warning alert-professional mb-4">
                                <i class="fas fa-info-circle me-2"></i>
                                <strong>Certificate Not Eligible:</strong> You need at least <?php echo CERTIFICATE_THRESHOLD; ?>% to receive a certificate. You scored <?php echo number_format($result['percentage'], 2); ?>%.
                            </div>
                        <?php endif; ?>

                        <div class="d-grid gap-3 d-md-flex justify-content-md-center">
                            <?php if($result['percentage'] >= 50 && $certificate): ?>
                                <a href="generate_certificate.php?result_id=<?php echo $result_id; ?>" class="btn btn-red btn-professional me-md-3">
                                    <i class="fas fa-download me-2"></i>Download Certificate
                                </a>
                            <?php else : ?>
                                <a href="" class="btn btn-red btn-professional me-md-3">
                                    <i class="fas fa-download me-2"></i>Download Certificate
                                </a>
                            <?php endif; ?>
                            <a href="result_details.php?result_id=<?php echo $result_id; ?>" class="btn btn-medium-blue btn-professional me-md-3">
                                <i class="fas fa-list-alt me-2"></i>View Details
                            </a>
                            <a href="dashboard.php" class="btn btn-outline-medium-blue btn-professional">
                                <i class="fas fa-home me-2"></i>Back to Dashboard
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>