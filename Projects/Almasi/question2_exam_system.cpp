#include <iostream>
#include <string>
#include <stdexcept>   // for runtime_error and invalid_argument
using namespace std;

// ============================================================
//  QUESTION 2 — University Online Exam System
//  Abstract base class: Exam
//  Derived classes: MultipleChoiceExam, EssayExam
//  Includes: constructors, destructors, exception handling
// ============================================================


// ------------------------------------------------------------
// CUSTOM EXCEPTION: InvalidScoreException
// Thrown when someone tries to enter a score that doesn't
// make sense — like a negative number or over 100.
// ------------------------------------------------------------
class InvalidScoreException : public runtime_error {
public:
    InvalidScoreException(const string& message)
        : runtime_error(message) {}
};


// ------------------------------------------------------------
// CUSTOM EXCEPTION: ExamNotFoundException
// Thrown when we try to access an exam that doesn't exist.
// ------------------------------------------------------------
class ExamNotFoundException : public runtime_error {
public:
    ExamNotFoundException(const string& message)
        : runtime_error(message) {}
};


// ------------------------------------------------------------
// BASE CLASS: Exam
// Holds information every exam will have — an ID, a subject,
// and how long it runs for. gradeExam() is pure virtual
// because grading works differently for each exam type.
// ------------------------------------------------------------
class Exam {
protected:
    int    examID;           // unique number to identify this exam
    string subject;          // e.g. "Mathematics" or "Biology"
    int    durationMinutes;  // how long the exam runs in minutes

public:
    // Constructor
    Exam(int id, string examSubject, int duration) {
        examID          = id;
        subject         = examSubject;
        durationMinutes = duration;
    }

    // Pure virtual — each derived class grades differently
    virtual double gradeExam(double rawScore) = 0;

    // Print basic exam info
    virtual void displayExamInfo() {
        cout << "Exam ID  : " << examID          << endl;
        cout << "Subject  : " << subject          << endl;
        cout << "Duration : " << durationMinutes  << " minutes" << endl;
    }

    // Virtual destructor
    virtual ~Exam() {
        cout << "Exam [" << examID << "] record removed." << endl;
    }
};


// ------------------------------------------------------------
// DERIVED CLASS: MultipleChoiceExam
// A straightforward MCQ exam.
// Extra attributes: number of questions and marks per question.
// Grading: checks that the raw score makes sense, then
//          converts it to a percentage.
// ------------------------------------------------------------
class MultipleChoiceExam : public Exam {
private:
    int numberOfQuestions;    // total questions on the paper
    int marksPerQuestion;     // how many marks each question is worth

public:
    // Constructor
    MultipleChoiceExam(int id, string subject, int duration,
                       int numQuestions, int marksEach)
        : Exam(id, subject, duration) {

        // Sanity check — questions and marks must be positive
        if (numQuestions <= 0 || marksEach <= 0) {
            throw invalid_argument("Number of questions and marks per question must be greater than zero.");
        }

        numberOfQuestions = numQuestions;
        marksPerQuestion  = marksEach;
    }

    // Grade the exam — rawScore is how many questions the student got right
    double gradeExam(double rawScore) override {

        double maximumPossibleScore = numberOfQuestions * marksPerQuestion;

        // Validate the score before doing anything with it
        if (rawScore < 0) {
            throw InvalidScoreException("Score cannot be negative.");
        }
        if (rawScore > maximumPossibleScore) {
            throw InvalidScoreException("Score exceeds the maximum possible marks for this exam.");
        }

        // Convert to a percentage and return
        double percentageScore = (rawScore / maximumPossibleScore) * 100.0;
        return percentageScore;
    }

    void displayExamInfo() override {
        Exam::displayExamInfo();
        cout << "Type     : Multiple Choice" << endl;
        cout << "Questions: " << numberOfQuestions << " x " << marksPerQuestion << " marks each" << endl;
        cout << "Total    : " << (numberOfQuestions * marksPerQuestion) << " marks" << endl;
    }

    ~MultipleChoiceExam() {
        cout << "MultipleChoiceExam object destroyed." << endl;
    }
};


// ------------------------------------------------------------
// DERIVED CLASS: EssayExam
// A written exam where students answer open-ended questions.
// Extra attributes: the essay topic and the marking rubric name.
// Grading: scores are given directly out of 100 by the marker.
// ------------------------------------------------------------
class EssayExam : public Exam {
private:
    string essayTopic;       // what the student is writing about
    string markingRubric;    // the rubric the marker uses

public:
    // Constructor
    EssayExam(int id, string subject, int duration,
              string topic, string rubric)
        : Exam(id, subject, duration) {

        // Topic and rubric can't be left empty
        if (topic.empty() || rubric.empty()) {
            throw invalid_argument("Essay topic and marking rubric cannot be empty.");
        }

        essayTopic    = topic;
        markingRubric = rubric;
    }

    // Grade the essay — marker gives a direct score out of 100
    double gradeExam(double markerScore) override {

        // Score must be between 0 and 100
        if (markerScore < 0 || markerScore > 100) {
            throw InvalidScoreException("Essay score must be between 0 and 100.");
        }

        // Essay scores are already a percentage, return as-is
        return markerScore;
    }

    void displayExamInfo() override {
        Exam::displayExamInfo();
        cout << "Type     : Essay" << endl;
        cout << "Topic    : " << essayTopic    << endl;
        cout << "Rubric   : " << markingRubric << endl;
    }

    ~EssayExam() {
        cout << "EssayExam object destroyed." << endl;
    }
};


// ------------------------------------------------------------
// MAIN — Demo: create both exam types, grade them,
//         and show what happens when bad data is passed in.
// ------------------------------------------------------------
int main() {

    cout << "========================================" << endl;
    cout << "   UNIVERSITY ONLINE EXAM SYSTEM        " << endl;
    cout << "========================================" << endl << endl;

    // ── Test 1: Normal MCQ exam ──────────────────────────────
    cout << "--- Multiple Choice Exam ---" << endl;
    try {
        MultipleChoiceExam mathExam(101, "Mathematics", 90, 20, 5);
        mathExam.displayExamInfo();

        double studentRawScore = 85.0;   // student got 85 out of 100
        double finalGrade = mathExam.gradeExam(studentRawScore);
        cout << "Student score : " << studentRawScore << " / 100" << endl;
        cout << "Final grade   : " << finalGrade << "%" << endl;

    } catch (const InvalidScoreException& e) {
        cout << "Score error: " << e.what() << endl;
    } catch (const invalid_argument& e) {
        cout << "Setup error: " << e.what() << endl;
    }

    cout << endl;

    // ── Test 2: Normal Essay exam ────────────────────────────
    cout << "--- Essay Exam ---" << endl;
    try {
        EssayExam historyExam(102, "History", 120,
                              "Causes of World War I",
                              "Critical Analysis Rubric");
        historyExam.displayExamInfo();

        double markerGave = 78.0;   // marker gave 78 out of 100
        double finalGrade = historyExam.gradeExam(markerGave);
        cout << "Marker's score: " << markerGave << " / 100" << endl;
        cout << "Final grade   : " << finalGrade << "%" << endl;

    } catch (const InvalidScoreException& e) {
        cout << "Score error: " << e.what() << endl;
    } catch (const invalid_argument& e) {
        cout << "Setup error: " << e.what() << endl;
    }

    cout << endl;

    // ── Test 3: Trigger InvalidScoreException (score too high) ──
    cout << "--- Exception Test: Score Too High ---" << endl;
    try {
        MultipleChoiceExam scienceExam(103, "Biology", 60, 10, 4);

        double impossibleScore = 999.0;   // no way this is valid
        double grade = scienceExam.gradeExam(impossibleScore);
        cout << "Grade: " << grade << endl;

    } catch (const InvalidScoreException& e) {
        cout << "Caught exception: " << e.what() << endl;
    }

    cout << endl;

    // ── Test 4: Trigger invalid_argument (negative questions) ──
    cout << "--- Exception Test: Bad Exam Setup ---" << endl;
    try {
        MultipleChoiceExam badExam(104, "Chemistry", 60, -5, 10);
        // This should never run — constructor throws first
        cout << "Exam created successfully." << endl;

    } catch (const invalid_argument& e) {
        cout << "Caught exception: " << e.what() << endl;
    }

    cout << endl;

    // ── Test 5: Essay with missing topic ────────────────────
    cout << "--- Exception Test: Empty Essay Topic ---" << endl;
    try {
        EssayExam badEssay(105, "English", 90, "", "Standard Rubric");
        cout << "Essay exam created." << endl;

    } catch (const invalid_argument& e) {
        cout << "Caught exception: " << e.what() << endl;
    }

    cout << endl;
    cout << "Program ending — destructors will now run:" << endl;
    cout << "==========================================" << endl;

    return 0;
}
