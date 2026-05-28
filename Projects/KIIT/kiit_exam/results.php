<?php
include 'config.php';

if(!isLoggedIn() || !isAdmin()) {
    redirect('login.php');
}

$stmt = $pdo->query("
    SELECT r.*, u.username, u.full_name, e.title as exam_title 
    FROM results r 
    JOIN users u ON r.student_id = u.id 
    JOIN exams e ON r.exam_id = e.id 
    ORDER BY r.completed_at DESC
");
$results = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exam Results - K.I.I.T Exam System</title>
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
                <a class="nav-link" href="logout.php">Logout</a>
            </div>
        </div>
    </nav>

    <div class="container mt-4">
        <h4 class="mb-4 text-dark-blue">📈 Exam Results</h4>

        <div class="glass-card">
            <div class="card-header-red">
                <h5 class="mb-0 text-white">📋 All Results</h5>
            </div>
            <div class="card-body">
                <div class="table-responsive">
                    <table class="table table-striped">
                        <thead>
                            <tr>
                                <th class="text-dark-blue">Student</th>
                                <th class="text-dark-blue">Exam</th>
                                <th class="text-dark-blue">Score</th>
                                <th class="text-dark-blue">Percentage</th>
                                <th class="text-dark-blue">Status</th>
                                <th class="text-dark-blue">Time Taken</th>
                                <th class="text-dark-blue">Completed</th>
                                <th class="text-dark-blue">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach($results as $result): ?>
                            <tr>
                                <td>
                                    <div class="text-dark"><strong><?php echo $result['full_name']; ?></strong></div>
                                    <small class="text-muted">@<?php echo $result['username']; ?></small>
                                </td>
                                <td class="text-dark"><?php echo $result['exam_title']; ?></td>
                                <td class="text-dark"><?php echo $result['score']; ?>/<?php echo $result['total_questions']; ?></td>
                                <td class="text-dark"><?php echo number_format($result['percentage'], 2); ?>%</td>
                                <td>
                                    <span class="badge bg-<?php echo $result['passed'] ? 'success' : 'danger'; ?>">
                                        <?php echo $result['passed'] ? '✅ Passed' : '❌ Failed'; ?>
                                    </span>
                                </td>
                                <td class="text-dark"><?php echo gmdate("H:i:s", $result['time_taken']); ?></td>
                                <td class="text-dark"><?php echo date('M j, Y g:i A', strtotime($result['completed_at'])); ?></td>
                                <td>
                                    <a href="result_details.php?result_id=<?php echo $result['id']; ?>" class="btn btn-sm btn-outline-medium-blue">📊 Details</a>
                                </td>
                            </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>