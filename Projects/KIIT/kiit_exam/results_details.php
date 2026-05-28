<?php
include 'config.php';

if(!isLoggedIn()) {
    redirect('login.php');
}

$result_id = isset($_GET['result_id']) ? intval($_GET['result_id']) : 0;

if(isAdmin()) {
    $stmt = $pdo->prepare("
        SELECT r.*, e.title as exam_title, e.pass_percentage, u.full_name, u.username 
        FROM results r 
        JOIN exams e ON r.exam_id = e.id 
        JOIN users u ON r.student_id = u.id 
        WHERE r.id = ?
    ");
    $stmt->execute([$result_id]);
} else {
    $stmt = $pdo->prepare("
        SELECT r.*, e.title as exam_title, e.pass_percentage, u.full_name, u.username 
        FROM results r 
        JOIN exams e ON r.exam_id = e.id 
        JOIN users u ON r.student_id = u.id 
        WHERE r.id = ? AND r.student_id = ?
    ");
    $stmt->execute([$result_id, $_SESSION['user_id']]);
}

$result = $stmt->fetch();

if(!$result) {
    redirect(isAdmin() ? 'results.php' : 'dashboard.php');
}

$stmt = $pdo->prepare("
    SELECT sa.*, q.question_text, q.option_a, q.option_b, q.option_c, q.option_d, q.correct_answer 
    FROM student_answers sa 
    JOIN questions q ON sa.question_id = q.id 
    WHERE sa.result_id = ? 
    ORDER BY sa.id
");
$stmt->execute([$result_id]);
$answers = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Result Details - K.I.I.T Exam System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
</head>
<body class="gradient-bg">
    <nav class="navbar navbar-expand-lg navbar-dark bg-medium-blue">
        <div class="container">
            <a class="navbar-brand" href="dashboard.php">📊 K.I.I.T Exam System</a>
            <div class="navbar-nav ms-auto">
                <a class="nav-link" href="dashboard.php">Dashboard</a>
                <?php if(isAdmin()): ?>
                    <a class="nav-link" href="results.php">Results</a>
                <?php else: ?>
                    <a class="nav-link" href="my_results.php">My Results</a>
                <?php endif; ?>
                <a class="nav-link" href="logout.php">Logout</a>
            </div>
        </div>
    </nav>

    <div class="container mt-4">
        <div class="row">
            <div class="col-md-4">
                <div class="glass-card mb-4">
                    <div class="card-header-red">
                        <h5 class="mb-0 text-white">📋 Result Summary</h5>
                    </div>
                    <div class="card-body">
                        <?php if(isAdmin()): ?>
                            <p class="text-dark"><strong>👤 Student:</strong> <?php echo $result['full_name']; ?> (@<?php echo $result['username']; ?>)</p>
                        <?php endif; ?>
                        <p class="text-dark"><strong>📝 Exam:</strong> <?php echo $result['exam_title']; ?></p>
                        <p class="text-dark"><strong>📊 Score:</strong> <?php echo $result['score']; ?>/<?php echo $result['total_questions']; ?></p>
                        <p class="text-dark"><strong>📈 Percentage:</strong> 
                            <span class="fw-bold <?php echo $result['passed'] ? 'text-success' : 'text-danger'; ?>">
                                <?php echo number_format($result['percentage'], 2); ?>%
                            </span>
                        </p>
                        <p class="text-dark"><strong>🎯 Status:</strong> 
                            <span class="badge bg-<?php echo $result['passed'] ? 'success' : 'danger'; ?>">
                                <?php echo $result['passed'] ? '✅ Passed' : '❌ Failed'; ?>
                            </span>
                        </p>
                        <p class="text-dark"><strong>⏱️ Time Taken:</strong> <?php echo gmdate("H:i:s", $result['time_taken']); ?></p>
                        <p class="text-dark"><strong>📅 Completed:</strong> <?php echo date('M j, Y g:i A', strtotime($result['completed_at'])); ?></p>
                        <p class="text-dark"><strong>📜 Certificate:</strong> 
                            <?php if($result['percentage'] >= 50): ?>
                                <span class="badge bg-success">✅ Eligible</span>
                            <?php else: ?>
                                <span class="badge bg-secondary">❌ Not Eligible</span>
                            <?php endif; ?>
                        </p>
                    </div>
                </div>
            </div>

            <div class="col-md-8">
                <div class="glass-card">
                    <div class="card-header-dark-blue">
                        <h5 class="mb-0 text-white">❓ Question Details</h5>
                    </div>
                    <div class="card-body">
                        <?php foreach($answers as $index => $answer): ?>
                        <div class="glass-card mb-3 <?php echo $answer['is_correct'] ? 'border-success' : 'border-danger'; ?>">
                            <div class="card-header <?php echo $answer['is_correct'] ? 'bg-success text-white' : 'bg-danger text-white'; ?>">
                                <strong>Question <?php echo $index + 1; ?></strong>
                                <span class="float-end">
                                    <?php echo $answer['is_correct'] ? '✅ Correct' : '❌ Incorrect'; ?>
                                </span>
                            </div>
                            <div class="card-body">
                                <p class="card-text text-dark-blue"><strong><?php echo $answer['question_text']; ?></strong></p>
                                
                                <div class="row mt-3">
                                    <div class="col-md-6">
                                        <div class="form-check">
                                            <input class="form-check-input" type="radio" disabled <?php echo $answer['correct_answer'] == 'a' ? 'checked' : ''; ?>>
                                            <label class="form-check-label <?php echo $answer['correct_answer'] == 'a' ? 'fw-bold text-success' : 'text-dark'; ?>">
                                                A: <?php echo $answer['option_a']; ?>
                                                <?php if($answer['correct_answer'] == 'a') echo ' ✅'; ?>
                                            </label>
                                        </div>
                                        <div class="form-check">
                                            <input class="form-check-input" type="radio" disabled <?php echo $answer['correct_answer'] == 'b' ? 'checked' : ''; ?>>
                                            <label class="form-check-label <?php echo $answer['correct_answer'] == 'b' ? 'fw-bold text-success' : 'text-dark'; ?>">
                                                B: <?php echo $answer['option_b']; ?>
                                                <?php if($answer['correct_answer'] == 'b') echo ' ✅'; ?>
                                            </label>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="form-check">
                                            <input class="form-check-input" type="radio" disabled <?php echo $answer['correct_answer'] == 'c' ? 'checked' : ''; ?>>
                                            <label class="form-check-label <?php echo $answer['correct_answer'] == 'c' ? 'fw-bold text-success' : 'text-dark'; ?>">
                                                C: <?php echo $answer['option_c']; ?>
                                                <?php if($answer['correct_answer'] == 'c') echo ' ✅'; ?>
                                            </label>
                                        </div>
                                        <div class="form-check">
                                            <input class="form-check-input" type="radio" disabled <?php echo $answer['correct_answer'] == 'd' ? 'checked' : ''; ?>>
                                            <label class="form-check-label <?php echo $answer['correct_answer'] == 'd' ? 'fw-bold text-success' : 'text-dark'; ?>">
                                                D: <?php echo $answer['option_d']; ?>
                                                <?php if($answer['correct_answer'] == 'd') echo ' ✅'; ?>
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div class="mt-3 p-3 bg-light rounded">
                                    <strong class="text-dark-blue">🎯 Your Answer:</strong> 
                                    <span class="<?php echo $answer['is_correct'] ? 'text-success' : 'text-danger'; ?>">
                                        Option <?php echo strtoupper($answer['selected_answer']); ?>
                                        <?php echo $answer['is_correct'] ? '✅' : '❌'; ?>
                                    </span>
                                    <br>
                                    <strong class="text-dark-blue">✅ Correct Answer:</strong> 
                                    <span class="text-success">Option <?php echo strtoupper($answer['correct_answer']); ?> ✅</span>
                                </div>
                            </div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>