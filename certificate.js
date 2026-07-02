// ==========================
// certificate.js
// ==========================
// Student Name
const studentName =
localStorage.getItem("userName") || "Student";
// Course Name
const course =
localStorage.getItem("selectedCourse") || "Python";
// Quiz Score
const score =
localStorage.getItem("quizScore") || "0";
// Show Student Name
document.getElementById("studentName").innerHTML =
studentName;
// Show Course Name
document.getElementById("courseName").innerHTML =
course.toUpperCase();
// Show Quiz Score
document.getElementById("score").innerHTML =
score + "%";
// Current Date
const today = new Date();
document.getElementById("date").innerHTML =
today.toLocaleDateString();
// ==========================
// Certificate Check
// ==========================
const unlocked =
localStorage.getItem("certificateUnlocked");
if(unlocked !== "true"){
    alert("Complete the Quiz with 60% or above to unlock the Certificate.");
    window.location.href="quiz.html";
}
// ==========================
// Download Certificate
// ==========================
function downloadCertificate(){
    alert("Certificate Download Started.");
    window.print();
}
// ==========================
// Print Certificate
// ==========================
function printCertificate(){
    window.print();
}
// ==========================
// Dashboard
// ==========================
function goDashboard(){
    window.location.href="dashboard.html";
}