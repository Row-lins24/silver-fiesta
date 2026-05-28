<?php
include 'config.php';

if(!isLoggedIn()) {
    redirect('login.php');
}

$result_id = isset($_GET['result_id']) ? intval($_GET['result_id']) : 0;

// Allow both students and admins to view certificates
if(isAdmin()) {
    // Admin can view any certificate
    $stmt = $pdo->prepare("
        SELECT r.*, c.certificate_code, e.title as exam_title, u.full_name 
        FROM results r 
        LEFT JOIN certificates c ON r.id = c.result_id 
        JOIN exams e ON r.exam_id = e.id 
        JOIN users u ON r.student_id = u.id 
        WHERE r.id = ?
    ");
    $stmt->execute([$result_id]);
} else {
    // Student can only view their own certificates
    $stmt = $pdo->prepare("
        SELECT r.*, c.certificate_code, e.title as exam_title, u.full_name 
        FROM results r 
        LEFT JOIN certificates c ON r.id = c.result_id 
        JOIN exams e ON r.exam_id = e.id 
        JOIN users u ON r.student_id = u.id 
        WHERE r.id = ? AND r.student_id = ?
    ");
    $stmt->execute([$result_id, $_SESSION['user_id']]);
}

$result = $stmt->fetch();

if(!$result) {
    $_SESSION['error'] = "Certificate not found!";
    redirect(isAdmin() ? 'results.php' : 'dashboard.php');
}

// Check if certificate exists and percentage is >= 50%
if(!$result['certificate_code'] || $result['percentage'] < CERTIFICATE_THRESHOLD) {
    $_SESSION['error'] = "Certificate not available. Student needs at least " . CERTIFICATE_THRESHOLD . "% to get a certificate.";
    redirect(isAdmin() ? 'results.php' : 'exam_result.php?result_id=' . $result_id);
}

// Create a professional PDF certificate with modern design
class ProfessionalPDFCertificate {
    private $pdf;
    
    public function __construct() {
        $this->pdf = $this->createProfessionalPDF();
    }
    
    private function createProfessionalPDF() {
        global $result;
        
        // Start PDF document
        $pdf = '%PDF-1.4' . "\n";
        
        // Create objects for better structure
        $objects = [];
        
        // Object 1: Catalog
        $objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
        
        // Object 2: Pages
        $objects[2] = '<< /Type /Pages /Kids [3 0 R] /Count 1 >>';
        
        // Object 3: Page (Landscape orientation for rectangular shape)
        $objects[3] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> >>';
        
        // Object 4: Content stream (main certificate content)
        $content = $this->createProfessionalContent();
        $objects[4] = '<< /Length ' . strlen($content) . ' >>' . "\n" . 'stream' . "\n" . $content . "\n" . 'endstream';
        
        // Object 5: Font 1 (Helvetica)
        $objects[5] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
        
        // Object 6: Font 2 (Helvetica-Bold)
        $objects[6] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>';
        
        // Object 7: Font 3 (Times-Bold)
        $objects[7] = '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >>';
        
        // Build PDF content
        $pdf_content = '';
        $offsets = [];
        $current_offset = 0;
        
        // Write objects
        foreach ($objects as $num => $object) {
            $offsets[$num] = strlen($pdf_content);
            $pdf_content .= $num . " 0 obj\n" . $object . "\nendobj\n";
        }
        
        // Cross-reference table
        $xref_offset = strlen($pdf_content);
        $pdf_content .= "xref\n";
        $pdf_content .= "0 " . (count($objects) + 1) . "\n";
        $pdf_content .= "0000000000 65535 f \n";
        
        foreach ($offsets as $offset) {
            $pdf_content .= sprintf("%010d 00000 n \n", $offset);
        }
        
        // Trailer
        $pdf_content .= "trailer\n";
        $pdf_content .= "<< /Size " . (count($objects) + 1) . " /Root 1 0 R >>\n";
        $pdf_content .= "startxref\n";
        $pdf_content .= $xref_offset . "\n";
        $pdf_content .= "%%EOF";
        
        return $pdf . $pdf_content;
    }
    
    private function createProfessionalContent() {
        global $result;
        
        $content = "";
        
        // Set colors - Professional color scheme
        $content .= "0 0 0 rg\n"; // Black text
        $content .= "0 0 0 RG\n"; // Black borders
        
        // Clean white background
        $content .= "1 1 1 rg\n"; // White background
        $content .= "0 0 792 612 re f\n"; // Full page background (landscape)
        
        // Main certificate border - elegant blue and red
        $content .= "6 w\n"; // Thicker border
        $content .= "0.1 0.3 0.7 RG\n"; // Blue border color
        $content .= "40 40 712 532 re S\n"; // Outer blue border
        
        // Inner red border
        $content .= "3 w\n";
        $content .= "0.8 0.1 0.1 RG\n"; // Red border color
        $content .= "50 50 692 512 re S\n"; // Inner red border
        
        // Main certificate background with safe margins
        $content .= "0.99 0.99 0.98 rg\n"; // Off-white background
        $content .= "60 60 672 482 re f\n"; // Main background with safe margins
        
        // --- HEADER SECTION ---
        // Institute Name - Smaller font, well positioned
        $content .= "BT\n";
        $content .= "/F1 12 Tf\n"; // Smaller regular font
        $content .= "0.1 0.3 0.7 rg\n"; // Blue text
        $content .= "1 0 0 1 250 520 Tm\n"; // Well centered
        $content .= "(KENYA INSTITUTE OF INFORMATION TECHNOLOGY) Tj\n";
        $content .= "ET\n";
        
        // National Authority - Larger font, well positioned
        $content .= "BT\n";
        $content .= "/F2 14 Tf\n"; // Bold font
        $content .= "0.1 0.3 0.7 rg\n"; // Blue text
        $content .= "1 0 0 1 240 495 Tm\n"; // Well centered
        $content .= "(NATIONAL INDUSTRIAL TRAINING AUTHORITY) Tj\n";
        $content .= "ET\n";
        
        // Training Providers - Smaller font
        $content .= "BT\n";
        $content .= "/F1 11 Tf\n"; // Small regular font
        $content .= "0.1 0.3 0.7 rg\n"; // Blue text
        $content .= "1 0 0 1 350 475 Tm\n"; // Well positioned
        $content .= "(TRAINING PROVIDERS) Tj\n";
        $content .= "ET\n";
        
        // --- TITLE SECTION ---
        $content .= "BT\n";
        $content .= "/F7 28 Tf\n"; // Times-Bold font - reduced to fit perfectly
        $content .= "0.8 0.1 0.1 rg\n"; // Red text
        $content .= "1 0 0 1 180 440 Tm\n"; // Perfectly centered within borders
        $content .= "(CERTIFICATE OF PARTICIPATION) Tj\n";
        $content .= "ET\n";
        
        // --- BODY CONTENT ---
        // "This is to certify" - Formal Introduction
        $content .= "BT\n";
        $content .= "/F1 14 Tf\n"; // Regular font
        $content .= "0.3 0.3 0.3 rg\n"; // Dark gray text
        $content .= "1 0 0 1 320 400 Tm\n"; // Centered within borders
        $content .= "(This is to certify that) Tj\n";
        $content .= "ET\n";
        
        // Participant Name - Prominently Displayed
        $content .= "BT\n";
        $content .= "/F7 24 Tf\n"; // Times-Bold font - adjusted size
        $content .= "0.1 0.1 0.1 rg\n"; // Black text
        $content .= "1 0 0 1 320 370 Tm\n"; // Centered within borders
        $content .= "(" . $this->escapeText($result['full_name']) . ") Tj\n";
        $content .= "ET\n";
        
        // Recognition Text
        $content .= "BT\n";
        $content .= "/F1 14 Tf\n"; // Regular font
        $content .= "0.8 0.1 0.1 rg\n"; // Red text
        $content .= "1 0 0 1 260 340 Tm\n"; // Centered within borders
        $content .= "(has successfully completed the training in) Tj\n";
        $content .= "ET\n";
        
        // Course Name - Highlighted
        $content .= "BT\n";
        $content .= "/F2 18 Tf\n"; // Bold font - adjusted size
        $content .= "0.1 0.1 0.1 rg\n"; // Black text
        $content .= "1 0 0 1 310 310 Tm\n"; // Centered within borders
        $content .= "(" . $this->escapeText($result['exam_title']) . ") Tj\n";
        $content .= "ET\n";
        
        // Completion Date
        $content .= "BT\n";
        $content .= "/F1 12 Tf\n"; // Regular font
        $content .= "0.4 0.4 0.4 rg\n"; // Medium gray text
        $content .= "1 0 0 1 290 280 Tm\n"; // Centered within borders
        $content .= "(Completed on: " . date('F j, Y', strtotime($result['completed_at'])) . ") Tj\n";
        $content .= "ET\n";
        
        // --- SIGNATURE SECTION ---
        // Award Date - Centered
        $content .= "BT\n";
        $content .= "/F1 11 Tf\n"; // Regular font
        $content .= "0.4 0.4 0.4 rg\n"; // Medium gray text
        $content .= "1 0 0 1 290 240 Tm\n"; // Centered within borders
        $content .= "(Awarded on: " . date('F j, Y', strtotime($result['completed_at'])) . ") Tj\n";
        $content .= "ET\n";
        
        // Signature line - Centered
        $content .= "2 w\n";
        $content .= "0.3 0.3 0.3 RG\n"; // Dark gray line
        $content .= "320 220 120 1 re f\n"; // Shorter signature line within borders
        
        // Director - Centered (Top of signature block)
        $content .= "BT\n";
        $content .= "/F2 12 Tf\n"; // Bold font
        $content .= "0.1 0.3 0.7 rg\n"; // Blue text
        $content .= "1 0 0 1 360 200 Tm\n"; // Centered within borders
        $content .= "(Director) Tj\n";
        $content .= "ET\n";
        
        // Training and Certification - Centered (Middle of signature block)
        $content .= "BT\n";
        $content .= "/F2 12 Tf\n"; // Bold font
        $content .= "0.1 0.3 0.7 rg\n"; // Blue text
        $content .= "1 0 0 1 310 180 Tm\n"; // Centered within borders
        $content .= "(Training and Certification) Tj\n";
        $content .= "ET\n";
        
        // MR JOB MAGONDU - Centered (Bottom of signature block)
        $content .= "BT\n";
        $content .= "/F2 12 Tf\n"; // Bold font
        $content .= "0.1 0.1 0.1 rg\n"; // Black text
        $content .= "1 0 0 1 330 160 Tm\n"; // Centered within borders
        $content .= "(MR JOB MAGONDU) Tj\n";
        $content .= "ET\n";
        
        // --- FOOTER ---
        // Certificate Code - Centered at bottom
        $content .= "BT\n";
        $content .= "/F1 9 Tf\n"; // Small font
        $content .= "0.5 0.5 0.5 rg\n"; // Light gray text
        $content .= "1 0 0 1 300 100 Tm\n"; // Centered within borders
        $content .= "(Certificate Code: " . $result['certificate_code'] . " | Validated Electronically) Tj\n";
        $content .= "ET\n";
        
        return $content;
    }
    
    private function escapeText($text) {
        $text = str_replace('\\', '\\\\', $text);
        $text = str_replace('(', '\(', $text);
        $text = str_replace(')', '\)', $text);
        return $text;
    }
    
    public function output($filename) {
        header('Content-Type: application/pdf');
        header('Content-Disposition: inline; filename="' . $filename . '"');
        header('Cache-Control: private, max-age=0, must-revalidate');
        header('Pragma: public');
        echo $this->pdf;
        exit;
    }
}

// Generate and output the professional certificate
$certificate = new ProfessionalPDFCertificate();
$certificate->output('KIIT_Certificate_' . $result['certificate_code'] . '.pdf');
?>