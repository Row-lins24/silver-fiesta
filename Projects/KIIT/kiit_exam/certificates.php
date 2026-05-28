<?php
include 'config.php';

if(!isLoggedIn() || !isAdmin()) {
    redirect('login.php');
}

// Get all certificates with related information
$stmt = $pdo->query("
    SELECT c.*, r.score, r.percentage, r.completed_at, 
           e.title as exam_title, u.full_name as student_name, u.username
    FROM certificates c 
    JOIN results r ON c.result_id = r.id 
    JOIN exams e ON r.exam_id = e.id 
    JOIN users u ON r.student_id = u.id 
    ORDER BY c.created_at DESC
");
$certificates = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Certificates - K.I.I.T Exam System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
</head>
<body class="gradient-bg">
    <nav class="navbar navbar-expand-lg navbar-dark bg-medium-blue">
        <div class="container">
            <a class="navbar-brand" href="dashboard.php">📊 K.I.I.T Exam System</a>
            <div class="navbar-nav ms-auto">
                <a class="nav-link" href="dashboard.php">Dashboard</a>
                <a class="nav-link" href="exams.php">Exams</a>
                <a class="nav-link" href="results.php">Results</a>
                <a class="nav-link" href="students.php">Students</a>
                <a class="nav-link active" href="certificates.php">Certificates</a>
                <a class="nav-link" href="logout.php">Logout</a>
            </div>
        </div>
    </nav>

    <div class="container mt-4">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h4 class="text-dark-blue">📜 Manage Certificates</h4>
            <span class="badge bg-medium-blue"><?php echo count($certificates); ?> Certificates</span>
        </div>

        <?php if(isset($_SESSION['success'])): ?>
            <div class="alert alert-success"><?php echo $_SESSION['success']; unset($_SESSION['success']); ?></div>
        <?php endif; ?>

        <?php if(isset($_SESSION['error'])): ?>
            <div class="alert alert-danger"><?php echo $_SESSION['error']; unset($_SESSION['error']); ?></div>
        <?php endif; ?>

        <div class="glass-card">
            <div class="card-header-red">
                <h5 class="mb-0 text-white">🎓 Generated Certificates</h5>
            </div>
            <div class="card-body">
                <?php if(empty($certificates)): ?>
                    <div class="text-center py-5">
                        <i class="fas fa-certificate fa-3x text-muted mb-3"></i>
                        <h5 class="text-muted">No certificates generated yet</h5>
                        <p class="text-muted">Certificates will be automatically generated when students score 50% or above.</p>
                    </div>
                <?php else: ?>
                    <div class="table-responsive">
                        <table class="table table-striped">
                            <thead>
                                <tr>
                                    <th class="text-dark-blue">Certificate Code</th>
                                    <th class="text-dark-blue">Student</th>
                                    <th class="text-dark-blue">Exam</th>
                                    <th class="text-dark-blue">Score</th>
                                    <th class="text-dark-blue">Percentage</th>
                                    <th class="text-dark-blue">Generated Date</th>
                                    <th class="text-dark-blue">Completed Date</th>
                                    <th class="text-dark-blue">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach($certificates as $certificate): ?>
                                <tr>
                                    <td>
                                        <code class="text-dark"><?php echo $certificate['certificate_code']; ?></code>
                                    </td>
                                    <td>
                                        <div class="text-dark"><strong><?php echo $certificate['student_name']; ?></strong></div>
                                        <small class="text-muted">@<?php echo $certificate['username']; ?></small>
                                    </td>
                                    <td class="text-dark"><?php echo $certificate['exam_title']; ?></td>
                                    <td class="text-dark"><?php echo $certificate['score']; ?> points</td>
                                    <td>
                                        <span class="fw-bold text-success"><?php echo number_format($certificate['percentage'], 2); ?>%</span>
                                    </td>
                                    <td class="text-dark"><?php echo date('M j, Y', strtotime($certificate['created_at'])); ?></td>
                                    <td class="text-dark"><?php echo date('M j, Y', strtotime($certificate['completed_at'])); ?></td>
                                    <td>
                                        <div class="btn-group btn-group-sm">
                                            <a href="generate_certificate.php?result_id=<?php echo $certificate['result_id']; ?>" class="btn btn-outline-medium-blue" target="_blank">
                                                📄 View
                                            </a>
                                            <a href="delete_certificate.php?certificate_id=<?php echo $certificate['id']; ?>" class="btn btn-outline-danger" onclick="return confirm('Are you sure you want to delete this certificate?')">
                                                🗑️ Delete
                                            </a>
                                        </div>
                                    </td>
                                </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                <?php endif; ?>
            </div>
        </div>

        <!-- Certificate Statistics -->
        <div class="row mt-4">
            <div class="col-md-3">
                <div class="glass-card text-center">
                    <div class="card-body">
                        <h3 class="text-medium-blue"><?php echo count($certificates); ?></h3>
                        <p class="text-dark mb-0">Total Certificates</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="glass-card text-center">
                    <div class="card-body">
                        <h3 class="text-success">
                            <?php
                            $today_certs = $pdo->query("SELECT COUNT(*) FROM certificates WHERE DATE(created_at) = CURDATE()")->fetchColumn();
                            echo $today_certs;
                            ?>
                        </h3>
                        <p class="text-dark mb-0">Today</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="glass-card text-center">
                    <div class="card-body">
                        <h3 class="text-info">
                            <?php
                            $week_certs = $pdo->query("SELECT COUNT(*) FROM certificates WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)")->fetchColumn();
                            echo $week_certs;
                            ?>
                        </h3>
                        <p class="text-dark mb-0">This Week</p>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="glass-card text-center">
                    <div class="card-body">
                        <h3 class="text-warning">
                            <?php
                            $month_certs = $pdo->query("SELECT COUNT(*) FROM certificates WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)")->fetchColumn();
                            echo $month_certs;
                            ?>
                        </h3>
                        <p class="text-dark mb-0">This Month</p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/js/all.min.js"></script>
</body>
</html>