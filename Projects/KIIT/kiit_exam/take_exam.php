<?php
include 'config.php';

// Students only
if (!isLoggedIn() || isAdmin()) {
    redirect('login.php');
}

$exam_id    = isset($_GET['exam_id']) ? intval($_GET['exam_id']) : 0;
$student_id = $_SESSION['user_id'];

// Load exam
$stmt = $pdo->prepare("SELECT * FROM exams WHERE id = ? AND is_active = 1");
$stmt->execute([$exam_id]);
$exam = $stmt->fetch();

if (!$exam) {
    $_SESSION['error'] = "This exam is not available.";
    redirect('dashboard.php');
}

// Prevent retaking
$stmt = $pdo->prepare("SELECT id FROM results WHERE exam_id = ? AND student_id = ?");
$stmt->execute([$exam_id, $student_id]);
if ($stmt->fetch()) {
    $_SESSION['error'] = "You have already completed this exam.";
    redirect('dashboard.php');
}

// Load questions
$stmt = $pdo->prepare("SELECT * FROM questions WHERE exam_id = ? ORDER BY id");
$stmt->execute([$exam_id]);
$questions = $stmt->fetchAll();

if (empty($questions)) {
    $_SESSION['error'] = "This exam has no questions yet.";
    redirect('dashboard.php');
}

// Record start time in session
$_SESSION['start_time'] = time();

$total = count($questions);
$time_per_q = intval($exam['time_per_question']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($exam['title']); ?> — K.I.I.T Exam</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
    <style>
        /* ── Page shell ── */
        body { background: #f0f4f8; min-height: 100vh; }

        .exam-wrap {
            max-width: 720px;
            margin: 0 auto;
            padding: 24px 16px 60px;
        }

        /* ── Top bar ── */
        .exam-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: #fff;
            border-radius: 14px;
            padding: 14px 20px;
            margin-bottom: 20px;
            box-shadow: 0 1px 4px rgba(0,0,0,.07);
        }
        .exam-title {
            font-size: 15px;
            font-weight: 600;
            color: #1a2e4a;
            margin: 0;
        }
        .exam-meta {
            font-size: 13px;
            color: #6b7a8d;
            margin: 2px 0 0;
        }

        /* ── Timer ── */
        .timer-pill {
            display: flex;
            align-items: center;
            gap: 7px;
            background: #f0f4f8;
            border-radius: 99px;
            padding: 8px 16px;
            font-size: 20px;
            font-weight: 700;
            color: #1a2e4a;
            min-width: 80px;
            justify-content: center;
            transition: background .3s, color .3s;
        }
        .timer-pill.warn  { background: #fff3cd; color: #92600a; }
        .timer-pill.urgent { background: #fde8e8; color: #c0392b; }
        .timer-icon { font-size: 15px; }

        /* ── Progress dots ── */
        .progress-row {
            display: flex;
            align-items: center;
            gap: 6px;
            flex-wrap: wrap;
            margin-bottom: 20px;
        }
        .q-dot {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            border: 2px solid #d0d8e4;
            background: #fff;
            font-size: 11px;
            font-weight: 600;
            color: #6b7a8d;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all .2s;
            flex-shrink: 0;
        }
        .q-dot.answered { background: #e8f5e9; border-color: #4caf50; color: #2e7d32; }
        .q-dot.current  { background: #1a2e4a; border-color: #1a2e4a; color: #fff; }
        .q-dot.skipped  { background: #fff8e1; border-color: #f0c040; color: #7a5c00; }

        /* ── Question card ── */
        .question-card {
            background: #fff;
            border-radius: 16px;
            padding: 32px 28px;
            box-shadow: 0 2px 8px rgba(0,0,0,.07);
            margin-bottom: 20px;
        }
        .q-counter {
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: .6px;
            color: #e74c3c;
            margin-bottom: 10px;
        }
        .q-text {
            font-size: 18px;
            font-weight: 600;
            color: #1a2e4a;
            line-height: 1.55;
            margin-bottom: 28px;
        }

        /* ── Answer options ── */
        .option-list { display: flex; flex-direction: column; gap: 12px; }
        .option-btn {
            display: flex;
            align-items: center;
            gap: 14px;
            background: #f7f9fc;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            padding: 14px 18px;
            cursor: pointer;
            transition: all .18s;
            text-align: left;
            width: 100%;
        }
        .option-btn:hover {
            background: #eef2ff;
            border-color: #a5b4fc;
        }
        .option-btn.selected {
            background: #eef2ff;
            border-color: #4f6ef7;
        }
        .option-letter {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            background: #e2e8f0;
            font-size: 13px;
            font-weight: 700;
            color: #4a5568;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: all .18s;
        }
        .option-btn.selected .option-letter {
            background: #4f6ef7;
            color: #fff;
        }
        .option-text {
            font-size: 15px;
            color: #2d3748;
            line-height: 1.5;
        }

        /* ── Nav buttons ── */
        .nav-row {
            display: flex;
            gap: 12px;
            align-items: center;
        }
        .btn-nav {
            padding: 11px 22px;
            border-radius: 10px;
            font-size: 14px;
            font-weight: 600;
            border: 2px solid transparent;
            cursor: pointer;
            transition: all .18s;
            display: flex;
            align-items: center;
            gap: 7px;
        }
        .btn-prev {
            background: #fff;
            border-color: #d0d8e4;
            color: #4a5568;
        }
        .btn-prev:hover { border-color: #a0aec0; background: #f7f9fc; }
        .btn-next {
            background: #1a2e4a;
            color: #fff;
        }
        .btn-next:hover { background: #243d61; }
        .btn-submit {
            background: #e74c3c;
            color: #fff;
            margin-left: auto;
        }
        .btn-submit:hover { background: #c0392b; }
        .btn-skip {
            background: #fff;
            border-color: #f0c040;
            color: #7a5c00;
        }
        .btn-skip:hover { background: #fffbeb; }

        /* ── Progress bar ── */
        .prog-bar-wrap {
            background: #e2e8f0;
            border-radius: 99px;
            height: 6px;
            margin-bottom: 20px;
            overflow: hidden;
        }
        .prog-bar-fill {
            height: 100%;
            background: linear-gradient(90deg, #4f6ef7, #e74c3c);
            border-radius: 99px;
            transition: width .3s ease;
        }

        /* ── Submitting overlay ── */
        .submitting-overlay {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(10,20,40,.55);
            z-index: 9999;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            gap: 16px;
            color: #fff;
            font-size: 18px;
            font-weight: 600;
        }
        .submitting-overlay.active { display: flex; }
        .spinner {
            width: 48px;
            height: 48px;
            border: 4px solid rgba(255,255,255,.3);
            border-top-color: #fff;
            border-radius: 50%;
            animation: spin .8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── Confirm modal ── */
        .confirm-modal-bg {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(10,20,40,.5);
            z-index: 999;
            align-items: center;
            justify-content: center;
        }
        .confirm-modal-bg.active { display: flex; }
        .confirm-box {
            background: #fff;
            border-radius: 18px;
            padding: 32px 28px;
            max-width: 400px;
            width: 90%;
            text-align: center;
            box-shadow: 0 8px 32px rgba(0,0,0,.15);
        }
        .confirm-box h5 { font-size: 18px; font-weight: 700; color: #1a2e4a; margin-bottom: 10px; }
        .confirm-box p  { font-size: 14px; color: #6b7a8d; margin-bottom: 24px; }
        .confirm-btns   { display: flex; gap: 12px; justify-content: center; }

        @media (max-width: 500px) {
            .question-card { padding: 22px 16px; }
            .q-text { font-size: 16px; }
            .option-btn { padding: 12px 14px; }
        }
    </style>
</head>
<body>

<!-- ═══════════ SUBMITTING OVERLAY ═══════════ -->
<div class="submitting-overlay" id="submittingOverlay">
    <div class="spinner"></div>
    <span>Submitting your answers…</span>
</div>

<!-- ═══════════ CONFIRM SUBMIT MODAL ═══════════ -->
<div class="confirm-modal-bg" id="confirmModal">
    <div class="confirm-box">
        <h5>Ready to submit?</h5>
        <p id="confirmMsg">Make sure you've answered all questions before submitting.</p>
        <div class="confirm-btns">
            <button class="btn-nav btn-prev" onclick="closeConfirm()">
                <i class="fas fa-arrow-left"></i> Go back
            </button>
            <button class="btn-nav btn-submit" onclick="submitExam()">
                <i class="fas fa-paper-plane"></i> Submit
            </button>
        </div>
    </div>
</div>

<!-- ═══════════ MAIN CONTENT ═══════════ -->
<div class="exam-wrap">

    <!-- Top bar -->
    <div class="exam-topbar">
        <div>
            <p class="exam-title"><?php echo htmlspecialchars($exam['title']); ?></p>
            <p class="exam-meta">
                <?php echo $total; ?> questions &nbsp;·&nbsp;
                <?php echo $time_per_q; ?>s per question &nbsp;·&nbsp;
                Pass: <?php echo $exam['pass_percentage']; ?>%
            </p>
        </div>
        <div class="timer-pill" id="timerPill">
            <span class="timer-icon"><i class="fas fa-clock"></i></span>
            <span id="timerDisplay">--</span>
        </div>
    </div>

    <!-- Progress bar -->
    <div class="prog-bar-wrap">
        <div class="prog-bar-fill" id="progressBar" style="width: 0%"></div>
    </div>

    <!-- Progress dots -->
    <div class="progress-row" id="dotRow"></div>

    <!-- Question card -->
    <div class="question-card">
        <p class="q-counter" id="qCounter">Question 1 of <?php echo $total; ?></p>
        <p class="q-text"  id="qText"></p>
        <div class="option-list" id="optionList"></div>
    </div>

    <!-- Navigation -->
    <div class="nav-row">
        <button class="btn-nav btn-prev" id="btnPrev" onclick="goTo(currentQ - 1)">
            <i class="fas fa-arrow-left"></i> Previous
        </button>
        <button class="btn-nav btn-skip" id="btnSkip" onclick="skipQuestion()">
            Skip
        </button>
        <button class="btn-nav btn-next" id="btnNext" onclick="goTo(currentQ + 1)">
            Next <i class="fas fa-arrow-right"></i>
        </button>
        <button class="btn-nav btn-submit" id="btnSubmit" onclick="openConfirm()" style="display:none;">
            <i class="fas fa-paper-plane"></i> Finish exam
        </button>
    </div>

</div><!-- /exam-wrap -->


<script>
// ══════════════════════════════════════════════
//  DATA  — questions injected from PHP
// ══════════════════════════════════════════════
const EXAM_ID      = <?php echo $exam_id; ?>;
const TIME_PER_Q   = <?php echo $time_per_q; ?>;
const QUESTIONS    = <?php
    $out = [];
    foreach ($questions as $q) {
        $out[] = [
            'id'   => $q['id'],
            'text' => htmlspecialchars($q['question_text'], ENT_QUOTES),
            'a'    => htmlspecialchars($q['option_a'],       ENT_QUOTES),
            'b'    => htmlspecialchars($q['option_b'],       ENT_QUOTES),
            'c'    => htmlspecialchars($q['option_c'],       ENT_QUOTES),
            'd'    => htmlspecialchars($q['option_d'],       ENT_QUOTES),
        ];
    }
    echo json_encode($out);
?>;

// ══════════════════════════════════════════════
//  STATE
// ══════════════════════════════════════════════
let currentQ  = 0;                          // 0-based index
let answers   = new Array(QUESTIONS.length).fill(null);
let timerInt  = null;
let timeLeft  = TIME_PER_Q;

// ══════════════════════════════════════════════
//  RENDER
// ══════════════════════════════════════════════
function render() {
    const q    = QUESTIONS[currentQ];
    const tot  = QUESTIONS.length;

    // Counter + text
    document.getElementById('qCounter').textContent =
        `Question ${currentQ + 1} of ${tot}`;
    document.getElementById('qText').textContent = q.text;

    // Progress bar
    const pct = ((currentQ + 1) / tot) * 100;
    document.getElementById('progressBar').style.width = pct + '%';

    // Options
    const list = document.getElementById('optionList');
    list.innerHTML = '';
    ['a','b','c','d'].forEach(letter => {
        const btn = document.createElement('button');
        btn.className = 'option-btn' + (answers[currentQ] === letter ? ' selected' : '');
        btn.innerHTML = `
            <span class="option-letter">${letter.toUpperCase()}</span>
            <span class="option-text">${q[letter]}</span>`;
        btn.onclick = () => selectAnswer(letter);
        list.appendChild(btn);
    });

    // Dots
    renderDots();

    // Nav buttons
    document.getElementById('btnPrev').style.visibility   = currentQ === 0      ? 'hidden' : 'visible';
    document.getElementById('btnNext').style.display      = currentQ < tot - 1  ? 'flex'   : 'none';
    document.getElementById('btnSkip').style.display      = currentQ < tot - 1  ? 'flex'   : 'none';
    document.getElementById('btnSubmit').style.display    = currentQ === tot - 1 ? 'flex'   : 'none';

    // Reset timer for this question
    resetTimer();
}

function renderDots() {
    const row = document.getElementById('dotRow');
    row.innerHTML = '';
    QUESTIONS.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'q-dot';
        dot.textContent = i + 1;
        if (i === currentQ)            dot.classList.add('current');
        else if (answers[i] !== null)  dot.classList.add('answered');
        dot.onclick = () => goTo(i);
        row.appendChild(dot);
    });
}

// ══════════════════════════════════════════════
//  NAVIGATION
// ══════════════════════════════════════════════
function goTo(index) {
    if (index < 0 || index >= QUESTIONS.length) return;
    currentQ = index;
    render();
}

function skipQuestion() {
    if (currentQ < QUESTIONS.length - 1) goTo(currentQ + 1);
}

// ══════════════════════════════════════════════
//  ANSWER SELECTION
// ══════════════════════════════════════════════
function selectAnswer(letter) {
    answers[currentQ] = letter;

    // Highlight selected
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    const btns = document.querySelectorAll('.option-btn');
    const idx  = ['a','b','c','d'].indexOf(letter);
    if (btns[idx]) btns[idx].classList.add('selected');

    renderDots();

    // Auto-advance after a short pause (feels natural)
    if (currentQ < QUESTIONS.length - 1) {
        setTimeout(() => goTo(currentQ + 1), 600);
    }
}

// ══════════════════════════════════════════════
//  TIMER
// ══════════════════════════════════════════════
function resetTimer() {
    clearInterval(timerInt);
    timeLeft = TIME_PER_Q;
    updateTimerDisplay();
    timerInt = setInterval(tick, 1000);
}

function tick() {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
        clearInterval(timerInt);
        // Auto-skip when time runs out
        if (currentQ < QUESTIONS.length - 1) {
            goTo(currentQ + 1);
        } else {
            // Last question — prompt submit
            openConfirm();
        }
    }
}

function updateTimerDisplay() {
    const el   = document.getElementById('timerDisplay');
    const pill = document.getElementById('timerPill');
    el.textContent = timeLeft + 's';

    pill.classList.remove('warn', 'urgent');
    if      (timeLeft <= 5)                       pill.classList.add('urgent');
    else if (timeLeft <= Math.ceil(TIME_PER_Q * .3)) pill.classList.add('warn');
}

// ══════════════════════════════════════════════
//  CONFIRM + SUBMIT
// ══════════════════════════════════════════════
function openConfirm() {
    clearInterval(timerInt);
    const unanswered = answers.filter(a => a === null).length;
    const msg = document.getElementById('confirmMsg');
    if (unanswered > 0) {
        msg.innerHTML = `You have <strong>${unanswered} unanswered</strong> question${unanswered > 1 ? 's' : ''}. Unanswered questions will be marked incorrect.`;
    } else {
        msg.textContent = "All questions answered. Go ahead and submit!";
    }
    document.getElementById('confirmModal').classList.add('active');
}

function closeConfirm() {
    document.getElementById('confirmModal').classList.remove('active');
    resetTimer();
}

function submitExam() {
    document.getElementById('confirmModal').classList.remove('active');
    document.getElementById('submittingOverlay').classList.add('active');

    const formData = new FormData();
    formData.append('submit_exam', '1');
    formData.append('exam_id',     EXAM_ID);
    formData.append('answers',     JSON.stringify(answers));

    fetch('process.php', { method: 'POST', body: formData })
        .then(r => r.json())
        .then(data => {
            if (data.success) {
                window.location.href = 'exam_result.php?result_id=' + data.result_id;
            } else {
                document.getElementById('submittingOverlay').classList.remove('active');
                alert('Something went wrong: ' + (data.message || 'Unknown error'));
            }
        })
        .catch(() => {
            document.getElementById('submittingOverlay').classList.remove('active');
            alert('Network error — please try again.');
        });
}

// ══════════════════════════════════════════════
//  WARN ON ACCIDENTAL NAVIGATION AWAY
// ══════════════════════════════════════════════
window.addEventListener('beforeunload', e => {
    e.preventDefault();
    e.returnValue = '';
});

// ══════════════════════════════════════════════
//  BOOT
// ══════════════════════════════════════════════
render();
</script>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
