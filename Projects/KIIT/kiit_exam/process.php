<?php
include 'config.php';

// Always return JSON
header('Content-Type: application/json');

// Auth check
if (!isLoggedIn() || isAdmin()) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized access']);
    exit;
}

// Handle submission
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['submit_exam'])) {

    $exam_id = intval($_POST['exam_id']);
    $answers_json = $_POST['answers'] ?? '[]';
    $answers = json_decode($answers_json, true);

    $student_id = $_SESSION['user_id'];

    if (!$exam_id || !is_array($answers)) {
        echo json_encode(['success' => false, 'message' => 'Invalid exam submission']);
        exit;
    }

    try {

        $pdo->beginTransaction();

        /* ----------------------------------------------
         * FETCH EXAM DETAILS
         * ---------------------------------------------- */
        $stmt = $pdo->prepare("SELECT * FROM exams WHERE id = ? AND is_active = 1");
        $stmt->execute([$exam_id]);
        $exam = $stmt->fetch();

        if (!$exam) {
            throw new Exception("Exam not found or inactive");
        }

        /* ----------------------------------------------
         * FETCH QUESTIONS
         * ---------------------------------------------- */
        $stmt = $pdo->prepare("
            SELECT id, correct_answer 
            FROM questions 
            WHERE exam_id = ? 
            ORDER BY id
        ");
        $stmt->execute([$exam_id]);
        $questions = $stmt->fetchAll();

        if (!$questions) {
            throw new Exception("No questions found");
        }

        $total_questions = count($questions);
        $score = 0;

        /* ----------------------------------------------
         * SCORE CALCULATION
         * ---------------------------------------------- */
        foreach ($questions as $index => $q) {

            $selected_answer = $answers[$index] ?? null;

            // Handle unanswered questions
            if ($selected_answer === null || $selected_answer === "" || $selected_answer === "null") {
                $selected_answer = null;
                $is_correct = 0;
            } else {
                $is_correct = ($selected_answer === $q['correct_answer']) ? 1 : 0;
            }

            // Count correct answers
            if ($is_correct === 1) {
                $score++;
            }

            // Store answer for later insertion
            $question_data[] = [
                'question_id' => $q['id'],
                'selected_answer' => $selected_answer,
                'is_correct' => $is_correct
            ];
        }

        /* ----------------------------------------------
         * CALCULATE RESULT
         * ---------------------------------------------- */
        $percentage = ($score / $total_questions) * 100;
        $passed = $percentage >= $exam['pass_percentage'] ? 1 : 0;
        $time_taken = isset($_SESSION['start_time']) ? time() - $_SESSION['start_time'] : 0;

        /* ----------------------------------------------
         * INSERT RESULTS
         * ---------------------------------------------- */
        $stmt = $pdo->prepare("
            INSERT INTO results 
            (student_id, exam_id, score, total_questions, percentage, passed, time_taken, completed_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
        ");

        $stmt->execute([
            $student_id,
            $exam_id,
            $score,
            $total_questions,
            $percentage,
            $passed,
            $time_taken
        ]);

        $result_id = $pdo->lastInsertId();


        /* ----------------------------------------------
         * INSERT INDIVIDUAL ANSWERS
         * ---------------------------------------------- */
        $stmt = $pdo->prepare("
            INSERT INTO student_answers 
            (result_id, question_id, selected_answer, is_correct)
            VALUES (?, ?, ?, ?)
        ");

        foreach ($question_data as $qa) {
            $stmt->execute([
                $result_id,
                $qa['question_id'],
                $qa['selected_answer'],
                $qa['is_correct']
            ]);
        }


        /* ----------------------------------------------
         * GENERATE CERTIFICATE (if passed)
         * ---------------------------------------------- */
        if ($percentage >= CERTIFICATE_THRESHOLD) {
            $certificate_code = 'CERT-' . strtoupper(uniqid());

            $stmt = $pdo->prepare("
                INSERT INTO certificates (result_id, certificate_code)
                VALUES (?, ?)
            ");
            $stmt->execute([$result_id, $certificate_code]);
        }


        $pdo->commit();

        /* ----------------------------------------------
         * CLEAR SESSION DATA
         * ---------------------------------------------- */
        unset($_SESSION['exam_questions'], $_SESSION['current_exam'], $_SESSION['current_question'], $_SESSION['start_time'], $_SESSION['answers']);

        /* ----------------------------------------------
         * FINAL RESPONSE
         * ---------------------------------------------- */
        echo json_encode([
            'success' => true,
            'result_id' => $result_id,
            'score' => $score,
            'total_questions' => $total_questions,
            'percentage' => $percentage,
            'passed' => ($passed == 1),
            'certificate_eligible' => ($percentage >= CERTIFICATE_THRESHOLD)
        ]);

    } catch (Exception $e) {
        $pdo->rollBack();
        error_log("Exam processing error: " . $e->getMessage());
        echo json_encode(['success' => false, 'message' => "System error: " . $e->getMessage()]);
    }

} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request']);
}
?>
