// ==========================
// assessment.js
// AI Learning Path Generator
// ==========================
// Get Form
const assessmentForm = document.getElementById("assessmentForm");
assessmentForm.addEventListener("submit", function(event){
    event.preventDefault();
    // Get Answers
    const language =document.querySelector('input[name="q1"]:checked');
    const experience =document.getElementById("experience").value;
    const learningStyle =document.querySelector('input[name="style"]:checked');
    // Validation
    if(language == null){
        alert("Please select a programming language.");
        return;
    }
    if(learningStyle == null){
        alert("Please select a learning style.");
        return;
    }
    let recommendedCourse = "";
    // AI Recommendation Logic
    if(experience === "Beginner"){
        recommendedCourse=language.value;
    }
    else if(experience === "Intermediate"){
        recommendedCourse = language.value;
    }
    else{
        recommendedCourse = language.value;
    }
    // Save Recommendation
    localStorage.setItem(
        "recommendedCourse",
        recommendedCourse
    );
    // Save Learning Style
    localStorage.setItem(
        "learningStyle",
        learningStyle.value
    );
    // Show Result
    document.getElementById("result").innerHTML =
    "✅ Recommended Learning Path : <b>" +
    recommendedCourse.toUpperCase() +
    "</b>";
    // Redirect after 3 seconds
    setTimeout(function(){
        window.location.href = "roadmap.html";
    },3000);
});