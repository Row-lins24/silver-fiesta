<?php
include 'config.php';

if(!isLoggedIn() || isAdmin()) {
    redirect('login.php');
}

$student_id = $_SESSION['user_id'];

$stmt = $pdo->prepare("
    SELECT r.*, e.title as exam_title, e.pass_percentage, c.certificate_code 
    FROM results r 
    JOIN exams e ON r.exam_id = e.id 
    LEFT JOIN certificates c ON r.id = c.result_id 
    WHERE r.student_id = ? 
    ORDER BY r.completed_at DESC
");
$stmt->execute([$student_id]);
$results = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Results - K.I.I.T Exam System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
</head>
<body class="gradient-bg">
    <nav class="navbar navbar-expand-lg navbar-dark bg-medium-blue">
        <div class="container">
            <a class="navbar-brand" href="dashboard.php">📊 K.I.I.T Exam System</a>
            <div class="navbar-nav ms-auto">
                <a class="nav-link" href="dashboard.php">Dashboard</a>
                <a class="nav-link" href="my_results.php">My Results</a>
                <a class="nav-link" href="logout.php">Logout</a>
            </div>
        </div>
    </nav>

    <div class="container mt-4">
        <h4 class="mb-4 text-dark-blue">📈 My Exam Results</h4>

        <?php if(empty($results)): ?>
            <div class="glass-card">
                <div class="card-body text-center py-5">
                    <h5 class="text-muted">No exam results found</h5>
                    <p class="text-muted">You haven't taken any exams yet.</p>
                    <a href="dashboard.php" class="btn btn-red">🚀 Take an Exam</a>
                </div>
            </div>
        <?php else: ?>
            <div class="glass-card">
                <div class="card-header-red">
                    <h5 class="mb-0 text-white">📋 Exam History</h5>
                </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-striped">
                            <thead>
                                <tr>
                                    <th class="text-dark-blue">Exam</th>
                                    <th class="text-dark-blue">Score</th>
                                    <th class="text-dark-blue">Percentage</th>
                                    <th class="text-dark-blue">Status</th>
                                    <th class="text-dark-blue">Time Taken</th>
                                    <th class="text-dark-blue">Completed</th>
                                    <th class="text-dark-blue">Certificate</th>
                                    <th class="text-dark-blue">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach($results as $result): ?>
                                <tr>
                                    <td class="text-dark"><?php echo $result['exam_title']; ?></td>
                                    <td class="text-dark"><?php echo $result['score']; ?>/<?php echo $result['total_questions']; ?></td>
                                    <td>
                                        <span class="fw-bold <?php echo $result['passed'] ? 'text-success' : 'text-danger'; ?>">
                                            <?php echo number_format($result['percentage'], 2); ?>%
                                        </span>
                                    </td>
                                    <td>
                                        <span class="badge bg-<?php echo $result['passed'] ? 'success' : 'danger'; ?>">
                                            <?php echo $result['passed'] ? '✅ Passed' : '❌ Failed'; ?>
                                        </span>
                                    </td>
                                    <td class="text-dark"><?php echo gmdate("H:i:s", $result['time_taken']); ?></td>
                                    <td class="text-dark"><?php echo date('M j, Y g:i A', strtotime($result['completed_at'])); ?></td>
                                    <td>
                                        <?php if($result['percentage'] >= 50 && $result['certificate_code']): ?>
                                            <span class="badge bg-success">✅ Available</span>
                                        <?php elseif($result['percentage'] >= 50): ?>
                                            <span class="badge bg-warning">📝 Processing</span>
                                        <?php else: ?>
                                            <span class="badge bg-secondary">❌ Not Eligible</span>
                                        <?php endif; ?>
                                    </td>
                                    <td>
                                        <div class="btn-group btn-group-sm">
                                            <a href="exam_result.php?result_id=<?php echo $result['id']; ?>" class="btn btn-outline-medium-blue">📊 Summary</a>
                                            <a href="result_details.php?result_id=<?php echo $result['id']; ?>" class="btn btn-outline-info">🔍 Details</a>
                                            <?php if($result['percentage'] >= 50 && $result['certificate_code']): ?>
                                                <a href="generate_certificate.php?result_id=<?php echo $result['id']; ?>" class="btn btn-outline-success">📄 Certificate</a>
                                            <?php endif; ?>
                                        </div>
                                    </td>
                                </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        <?php endif; ?>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>