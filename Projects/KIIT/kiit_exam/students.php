<?php
include 'config.php';

if(!isLoggedIn() || !isAdmin()) {
    redirect('login.php');
}

if(isset($_GET['delete_student'])) {
    $student_id = intval($_GET['delete_student']);
    
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM results WHERE student_id = ?");
    $stmt->execute([$student_id]);
    $exam_count = $stmt->fetchColumn();
    
    if($exam_count > 0) {
        $_SESSION['error'] = "Cannot delete student who has taken exams!";
    } else {
        $stmt = $pdo->prepare("DELETE FROM users WHERE id = ? AND role = 'student'");
        $stmt->execute([$student_id]);
        $_SESSION['success'] = "Student deleted successfully!";
    }
    redirect('students.php');
}

$stmt = $pdo->query("
    SELECT u.*, 
           COUNT(r.id) as exams_taken,
           COUNT(CASE WHEN r.passed = 1 THEN 1 END) as exams_passed
    FROM users u 
    LEFT JOIN results r ON u.id = r.student_id 
    WHERE u.role = 'student' 
    GROUP BY u.id 
    ORDER BY u.created_at DESC
");
$students = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Students - K.I.I.T Exam System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
    
             <!-- DataTables CSS -->
  <link rel="stylesheet" href="https://cdn.datatables.net/1.13.6/css/jquery.dataTables.min.css">
  
  
  <!-- jQuery -->
  <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
  
  <!-- DataTables JS -->
  <script src="https://cdn.datatables.net/1.13.6/js/jquery.dataTables.min.js"></script>

</head>
<body class="gradient-bg">
    <nav class="navbar navbar-expand-lg navbar-dark bg-medium-blue">
        <div class="container">
            <a class="navbar-brand" href="dashboard.php">📊 K.I.I.T Exam System</a>
            <div class="navbar-nav ms-auto">
                <a class="nav-link" href="dashboard.php">Dashboard</a>
                <a class="nav-link" href="exams.php">Exams</a>
                <a class="nav-link" href="results.php">Results</a>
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

        <div class="glass-card">
            <div class="card-header-red d-flex justify-content-between align-items-center">
                <h5 class="mb-0 text-white">👥 Manage Students</h5>
                <span class="badge bg-medium-blue"><?php echo count($students); ?> Students</span>
            </div>
            <div class="card-body">
                <?php if(empty($students)): ?>
                    <div class="text-center py-4">
                        <h5 class="text-muted">No students registered yet</h5>
                    </div>
                <?php else: ?>
                    <div class="table-responsive">
                        <table class="table table-striped"  id="dt">
                            <thead>
                                <tr>
                                    <th class="text-dark-blue">Student</th>
                                    <th class="text-dark-blue">Email</th>
                                    <th class="text-dark-blue">Exams Taken</th>
                                    <th class="text-dark-blue">Exams Passed</th>
                                    <th class="text-dark-blue">Registration Date</th>
                                    <th class="text-dark-blue">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach($students as $student): ?>
                                <tr>
                                    <td>
                                        <div class="text-dark"><strong><?php echo $student['full_name']; ?></strong></div>
                                        
                                    </td>
                                    <td class="text-dark"><?php echo $student['email']; ?></td>
                                    <td>
                                        <span class="badge bg-medium-blue"><?php echo $student['exams_taken']; ?></span>
                                    </td>
                                    <td>
                                        <span class="badge bg-success"><?php echo $student['exams_passed']; ?></span>
                                    </td>
                                    <td class="text-dark"><?php echo date('M j, Y', strtotime($student['created_at'])); ?></td>
                                    <td>
                                        <div class="btn-group btn-group-sm">
                                            <a href="student_results.php?student_id=<?php echo $student['id']; ?>" class="btn btn-outline-medium-blue">📊 Results</a>
                                            <a href="?delete_student=<?php echo $student['id']; ?>" class="btn btn-outline-danger" onclick="return confirm('Are you sure you want to delete this student?')">🗑️ Delete</a>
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
    </div>
<script>
 $(document).ready(function () {
    $('#dt').DataTable();
  });
</script>
</script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>