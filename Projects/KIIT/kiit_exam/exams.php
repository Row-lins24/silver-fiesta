<?php
include 'config.php';

if(!isLoggedIn() || !isAdmin()) {
    redirect('login.php');
}

if($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['create_exam'])) {
    $title = sanitize($_POST['title']);
    $description = sanitize($_POST['description']);
    $time_per_question = intval($_POST['time_per_question']);
    $pass_percentage = floatval($_POST['pass_percentage']);
    
    try {
        $stmt = $pdo->prepare("INSERT INTO exams (title, description, time_per_question, pass_percentage, created_by) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$title, $description, $time_per_question, $pass_percentage, $_SESSION['user_id']]);
        
        $_SESSION['success'] = "Exam created successfully!";
    } catch (PDOException $e) {
        $_SESSION['error'] = "Error creating exam: " . $e->getMessage();
    }
    
    redirect('exams.php');
}

// SIMPLE DELETE - Database handles cascading automatically
if(isset($_GET['delete_exam'])) {
    $exam_id = intval($_GET['delete_exam']);
    
    try {
        $stmt = $pdo->prepare("DELETE FROM exams WHERE id = ?");
        $stmt->execute([$exam_id]);
        
        $_SESSION['success'] = "Exam deleted successfully!";
    } catch (PDOException $e) {
        $_SESSION['error'] = "Error deleting exam: " . $e->getMessage();
    }
    
    redirect('exams.php');
}

if(isset($_GET['toggle_exam'])) {
    $exam_id = intval($_GET['toggle_exam']);
    try {
        $stmt = $pdo->prepare("UPDATE exams SET is_active = NOT is_active WHERE id = ?");
        $stmt->execute([$exam_id]);
        $_SESSION['success'] = "Exam status updated successfully!";
    } catch (PDOException $e) {
        $_SESSION['error'] = "Error updating exam status: " . $e->getMessage();
    }
    redirect('exams.php');
}

$stmt = $pdo->query("SELECT * FROM exams ORDER BY created_at DESC");
$exams = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Exams - KIIT Exam System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
</head>
<body class="gradient-bg">
    <nav class="navbar navbar-expand-lg navbar-dark bg-medium-blue">
        <div class="container">
            <a class="navbar-brand" href="dashboard.php">📚 K.I.I.T Exam System</a>
            <div class="navbar-nav ms-auto">
                <a class="nav-link" href="dashboard.php">Dashboard</a>
                <a class="nav-link" href="logout.php">Logout</a>
            </div>
        </div>
    </nav>

    <div class="container mt-4">
        <?php if(isset($_SESSION['success'])): ?>
            <div class="alert alert-success"><?php echo $_SESSION['success']; unset($_SESSION['success']); ?></div>
        <?php endif; ?>
        
        <?php if(isset($_SESSION['error'])): ?>
            <div class="alert alert-danger"><?php echo $_SESSION['error']; unset($_SESSION['error']); ?></div>
        <?php endif; ?>

        <div class="row">
            <div class="col-md-4">
                <div class="glass-card">
                    <div class="card-header-red">
                        <h5 class="mb-0 text-white">➕ Create New Exam</h5>
                    </div>
                    <div class="card-body">
                        <form method="POST">
                            <div class="mb-3">
                                <label for="title" class="form-label text-dark-blue">Exam Title</label>
                                <input type="text" class="form-control custom-input" id="title" name="title" required>
                            </div>
                            <div class="mb-3">
                                <label for="description" class="form-label text-dark-blue">Description</label>
                                <textarea class="form-control custom-input" id="description" name="description" rows="3"></textarea>
                            </div>
                            <div class="mb-3">
                                <label for="time_per_question" class="form-label text-dark-blue">⏱️ Time per Question (seconds)</label>
                                <input type="number" class="form-control custom-input" id="time_per_question" name="time_per_question" value="30" min="10" required>
                            </div>
                            <div class="mb-3">
                                <label for="pass_percentage" class="form-label text-dark-blue">🎯 Pass Percentage</label>
                                <input type="number" class="form-control custom-input" id="pass_percentage" name="pass_percentage" value="60" min="1" max="100" step="0.01" required>
                            </div>
                            <button type="submit" name="create_exam" class="btn btn-red w-100">Create Exam</button>
                        </form>
                    </div>
                </div>
            </div>

            <div class="col-md-8">
                <div class="glass-card">
                    <div class="card-header-dark-blue">
                        <h5 class="mb-0 text-white">📋 Manage Exams</h5>
                    </div>
                    <div class="card-body">
                        <div class="table-responsive">
                            <table class="table table-striped">
                                <thead>
                                    <tr>
                                        <th class="text-dark-blue">Title</th>
                                        <th class="text-dark-blue">Questions</th>
                                        <th class="text-dark-blue">Time/Q</th>
                                        <th class="text-dark-blue">Pass %</th>
                                        <th class="text-dark-blue">Status</th>
                                        <th class="text-dark-blue">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <?php foreach($exams as $exam): 
                                        $question_count = $pdo->prepare("SELECT COUNT(*) FROM questions WHERE exam_id = ?");
                                        $question_count->execute([$exam['id']]);
                                        $total_questions = $question_count->fetchColumn();
                                    ?>
                                    <tr>
                                        <td class="text-dark"><strong><?php echo $exam['title']; ?></strong></td>
                                        <td><span class="badge bg-medium-blue"><?php echo $total_questions; ?></span></td>
                                        <td class="text-dark"><?php echo $exam['time_per_question']; ?>s</td>
                                        <td class="text-dark"><?php echo $exam['pass_percentage']; ?>%</td>
                                        <td>
                                            <span class="badge bg-<?php echo $exam['is_active'] ? 'success' : 'danger'; ?>">
                                                <?php echo $exam['is_active'] ? '✅ Active' : '❌ Inactive'; ?>
                                            </span>
                                        </td>
                                        <td>
                                            <div class="btn-group btn-group-sm">
                                                <a href="questions.php?exam_id=<?php echo $exam['id']; ?>" class="btn btn-outline-medium-blue">📝 Questions</a>
                                                <a href="?toggle_exam=<?php echo $exam['id']; ?>" class="btn btn-outline-<?php echo $exam['is_active'] ? 'warning' : 'success'; ?>">
                                                    <?php echo $exam['is_active'] ? '❌ Deactivate' : '✅ Activate'; ?>
                                                </a>
                                                <a href="?delete_exam=<?php echo $exam['id']; ?>" class="btn btn-outline-danger" onclick="return confirm('Are you sure? This will delete the exam and all its questions, answers, and results.')">🗑️ Delete</a>
                                            </div>
                                        </td>
                                    </tr>
                                    <?php endforeach; ?>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>