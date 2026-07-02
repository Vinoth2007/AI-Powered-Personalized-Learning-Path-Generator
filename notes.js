// ==========================
// notes.js
// ==========================
// Get Current Course & Topic
const course =localStorage.getItem("selectedCourse") || "python";
const topic =localStorage.getItem("currentTopic") || "Introduction";
// Show Topic Title
document.getElementById("topicTitle").innerHTML = topic;
// ==========================
// Notes Data
// ==========================
const notes = {
python:{
"Introduction":"Python is a simple, high-level programming language used for web development, AI, automation and data science.",
"Variables":"Variables are used to store data values in Python.",
"Data Types":"Common data types are int, float, string and boolean.",
"Operators":"Operators perform arithmetic, comparison and logical operations."
},
java:{
"Introduction":"Java is an object-oriented programming language used for desktop, web and Android applications.",
"Variables":"Variables store data values in Java.",
"Data Types":"Primitive data types include int, double, char and boolean."
},
c:{
"Introduction":"C is a procedural programming language widely used in system programming.",
"Variables":"Variables store values using different data types.",
"Pointers":"Pointers store memory addresses."
},
cpp:{
"Introduction":"C++ extends C with Object-Oriented Programming.",
"Classes":"Classes define objects and their behavior.",
"Inheritance":"Inheritance allows one class to acquire properties of another."
}
};
// Display Notes
if(notes[course] && notes[course][topic]){
document.getElementById("notesContent").innerHTML =
notes[course][topic];
}else{
document.getElementById("notesContent").innerHTML =
"Notes will be added soon.";
}
// ==========================
// Navigation
// ==========================
function previousTopic(){
    window.history.back();
}
function nextTopic(){
    window.location.href="videos.html";
}
function goRoadmap(){
    window.location.href="roadmap.html";
}