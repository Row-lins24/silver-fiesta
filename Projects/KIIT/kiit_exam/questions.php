<?php
include 'config.php';

if(!isLoggedIn() || !isAdmin()) {
    redirect('login.php');
}

$exam_id = isset($_GET['exam_id']) ? intval($_GET['exam_id']) : 0;

$stmt = $pdo->prepare("SELECT * FROM exams WHERE id = ?");
$stmt->execute([$exam_id]);
$exam = $stmt->fetch();

if(!$exam) {
    redirect('exams.php');
}

if($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['create_question'])) {
    $question_text = sanitize($_POST['question_text']);
    $option_a = sanitize($_POST['option_a']);
    $option_b = sanitize($_POST['option_b']);
    $option_c = sanitize($_POST['option_c']);
    $option_d = sanitize($_POST['option_d']);
    $correct_answer = sanitize($_POST['correct_answer']);
    
    $stmt = $pdo->prepare("INSERT INTO questions (exam_id, question_text, option_a, option_b, option_c, option_d, correct_answer) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([$exam_id, $question_text, $option_a, $option_b, $option_c, $option_d, $correct_answer]);
    
    $_SESSION['success'] = "Question added successfully!";
    redirect("questions.php?exam_id=$exam_id");
}

if(isset($_GET['delete_question'])) {
    $question_id = intval($_GET['delete_question']);
    $stmt = $pdo->prepare("DELETE FROM questions WHERE id = ?");
    $stmt->execute([$question_id]);
    
    $_SESSION['success'] = "Question deleted successfully!";
    redirect("questions.php?exam_id=$exam_id");
}

$stmt = $pdo->prepare("SELECT * FROM questions WHERE exam_id = ? ORDER BY id");
$stmt->execute([$exam_id]);
$questions = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Questions - MCQ Exam System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="gradient-bg">
    <nav class="navbar navbar-expand-lg navbar-dark bg-medium-blue">
        <div class="container">
            <a class="navbar-brand" href="dashboard.php">📝 MCQ Exam System</a>
            <div class="navbar-nav ms-auto">
                <a class="nav-link" href="dashboard.php">Dashboard</a>
                <a class="nav-link" href="exams.php">Exams</a>
                <a class="nav-link" href="logout.php">Logout</a>
            </div>
        </div>
    </nav>

    <div class="container mt-4">
        <?php if(isset($_SESSION['success'])): ?>
            <div class="alert alert-success alert-elegant"><?php echo $_SESSION['success']; unset($_SESSION['success']); ?></div>
        <?php endif; ?>

        <div class="d-flex justify-content-between align-items-center mb-4">
            <h4 class="text-dark-blue">Manage Questions: <?php echo $exam['title']; ?></h4>
            <a href="exams.php" class="btn btn-dark-blue">Back to Exams</a>
        </div>

        <div class="row">
            <div class="col-md-5">
                <div class="glass-card">
                    <div class="card-header-red">
                        <h5 class="mb-0 text-white">Add New Question</h5>
                    </div>
                    <div class="card-body">
                        <form method="POST">
                            <div class="mb-3">
                                <label for="question_text" class="form-label text-dark-blue fw-semibold">Question Text</label>
                                <textarea class="form-control form-control-elegant" id="question_text" name="question_text" rows="3" required></textarea>
                            </div>
                            <div class="mb-3">
                                <label for="option_a" class="form-label text-dark-blue fw-semibold">Option A</label>
                                <input type="text" class="form-control form-control-elegant" id="option_a" name="option_a" required>
                            </div>
                            <div class="mb-3">
                                <label for="option_b" class="form-label text-dark-blue fw-semibold">Option B</label>
                                <input type="text" class="form-control form-control-elegant" id="option_b" name="option_b" required>
                            </div>
                            <div class="mb-3">
                                <label for="option_c" class="form-label text-dark-blue fw-semibold">Option C</label>
                                <input type="text" class="form-control form-control-elegant" id="option_c" name="option_c" required>
                            </div>
                            <div class="mb-3">
                                <label for="option_d" class="form-label text-dark-blue fw-semibold">Option D</label>
                                <input type="text" class="form-control form-control-elegant" id="option_d" name="option_d" required>
                            </div>
                            <div class="mb-3">
                                <label for="correct_answer" class="form-label text-dark-blue fw-semibold">Correct Answer</label>
                                <select class="form-select form-control-elegant" id="correct_answer" name="correct_answer" required>
                                    <option value="a">Option A</option>
                                    <option value="b">Option B</option>
                                    <option value="c">Option C</option>
                                    <option value="d">Option D</option>
                                </select>
                            </div>
                            <button type="submit" name="create_question" class="btn btn-red btn-elegant w-100">Add Question</button>
                        </form>
                    </div>
                </div>
            </div>

            <div class="col-md-7">
                <div class="glass-card">
                    <div class="card-header-dark-blue">
                        <h5 class="mb-0 text-white">Questions (<?php echo count($questions); ?>)</h5>
                    </div>
                    <div class="card-body">
                        <?php if($questions): ?>
                            <div class="list-group">
                                <?php foreach($questions as $index => $question): ?>
                                <div class="list-group-item glass-card mb-2 p-3">
                                    <div class="d-flex justify-content-between align-items-start">
                                        <div class="flex-grow-1">
                                            <h6 class="mb-2 text-dark-blue">Q<?php echo $index + 1; ?>: <?php echo $question['question_text']; ?></h6>
                                            <div class="row">
                                                <div class="col-md-6">
                                                    <small class="d-block <?php echo $question['correct_answer'] == 'a' ? 'text-success fw-bold' : 'text-dark'; ?>">
                                                        A: <?php echo $question['option_a']; ?>
                                                        <?php if($question['correct_answer'] == 'a') echo ' <i class="fas fa-check text-success"></i>'; ?>
                                                    </small>
                                                    <small class="d-block <?php echo $question['correct_answer'] == 'b' ? 'text-success fw-bold' : 'text-dark'; ?>">
                                                        B: <?php echo $question['option_b']; ?>
                                                        <?php if($question['correct_answer'] == 'b') echo ' <i class="fas fa-check text-success"></i>'; ?>
                                                    </small>
                                                </div>
                                                <div class="col-md-6">
                                                    <small class="d-block <?php echo $question['correct_answer'] == 'c' ? 'text-success fw-bold' : 'text-dark'; ?>">
                                                        C: <?php echo $question['option_c']; ?>
                                                        <?php if($question['correct_answer'] == 'c') echo ' <i class="fas fa-check text-success"></i>'; ?>
                                                    </small>
                                                    <small class="d-block <?php echo $question['correct_answer'] == 'd' ? 'text-success fw-bold' : 'text-dark'; ?>">
                                                        D: <?php echo $question['option_d']; ?>
                                                        <?php if($question['correct_answer'] == 'd') echo ' <i class="fas fa-check text-success"></i>'; ?>
                                                    </small>
                                                </div>
                                            </div>
                                        </div>
                                        <a href="?exam_id=<?php echo $exam_id; ?>&delete_question=<?php echo $question['id']; ?>" class="btn btn-sm btn-outline-danger btn-elegant ms-2" onclick="return confirm('Are you sure?')">
                                            <i class="fas fa-trash"></i>
                                        </a>
                                    </div>
                                </div>
                                <?php endforeach; ?>
                            </div>
                        <?php else: ?>
                            <p class="text-center text-muted">No questions added yet.</p>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>