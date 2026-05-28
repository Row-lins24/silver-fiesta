<?php
include 'config.php';

if(!isLoggedIn() || !isAdmin()) {
    redirect('login.php');
}

if(isset($_GET['certificate_id'])) {
    $certificate_id = intval($_GET['certificate_id']);
    
    try {
        $stmt = $pdo->prepare("DELETE FROM certificates WHERE id = ?");
        $stmt->execute([$certificate_id]);
        
        $_SESSION['success'] = "Certificate deleted successfully!";
    } catch(Exception $e) {
        $_SESSION['error'] = "Error deleting certificate: " . $e->getMessage();
    }
}

redirect('admin_certificate.php');
?>