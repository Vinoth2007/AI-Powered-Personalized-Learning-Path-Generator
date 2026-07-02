// ==========================
// videos.js
// ==========================
// Current Topic
const topic =
localStorage.getItem("currentTopic") || "Introduction";
// Topic Number
let topicNumber =
Number(localStorage.getItem("topicNumber")) || 1;
// Show Topic Name
document.getElementById("topicTitle").innerHTML =
topic;
// ==========================
// Topic Notes
// ==========================
const videoLinks = {

    // ======================
    // PYTHON
    // ======================

    "Introduction to Python":
    "https://www.youtube.com/embed/rfscVSOvtbw",

    "Python Installation":
    "https://www.youtube.com/embed/YfO28Ihehbk",

    "Variables":
    "https://www.youtube.com/embed/GqUC4Igrc6c",

    "Data Types":
    "https://www.youtube.com/embed/ohCDWZgNIU0",

    "Operators":
    "https://www.youtube.com/embed/v5MR5JnKcZI",

    "If Else":
    "https://www.youtube.com/embed/DZwmZ8Usvnk",

    "Loops":
    "https://www.youtube.com/embed/6iF8Xb7Z3wQ",

    "Functions":
    "https://www.youtube.com/embed/9Os0o3wzS_I",

    "Lists":
    "https://www.youtube.com/embed/W8KRzm-HUcc",

    "OOP":
    "https://www.youtube.com/embed/JeznW_7DlB0",
// ======================
// JAVA
// ======================

"Introduction to Java":
"https://www.youtube.com/embed/eIrMbAQSU34",

"JDK Installation":
"https://www.youtube.com/embed/BGTx91t8q50",

"Variables (Java)":
"https://www.youtube.com/embed/GoXwIVyNvX0",

"Data Types (Java)":
"https://www.youtube.com/embed/GoXwIVyNvX0",

"Operators (Java)":
"https://www.youtube.com/embed/VLnLw11EvoQ",

"If Else (Java)":
"https://www.youtube.com/embed/7wiPGP_0AUA",

"Loops (Java)":
"https://www.youtube.com/embed/xk4_1vDrzzo",

"Methods":
"https://www.youtube.com/embed/5o3fMLPY7qY",

"Arrays":
"https://www.youtube.com/embed/xzjZy-dHHLw",

"OOP (Java)":
"https://www.youtube.com/embed/wN0x9eZLix4",
// ======================
// C PROGRAMMING
// ======================

"Introduction to C":
"https://www.youtube.com/embed/KJgsSFOSQv0",

"C Installation":
"https://www.youtube.com/embed/87SH2Cn0s9A",

"Variables (C)":
"https://www.youtube.com/embed/irqbmMNs2Bo",

"Data Types (C)":
"https://www.youtube.com/embed/irqbmMNs2Bo",

"Operators (C)":
"https://www.youtube.com/embed/5r-6Q8GZs5A",

"If Else (C)":
"https://www.youtube.com/embed/QdM79Y5X4F8",

"Loops (C)":
"https://www.youtube.com/embed/1S9STyczCcQ",

"Functions (C)":
"https://www.youtube.com/embed/o5bWjWGi2K8",

"Arrays (C)":
"https://www.youtube.com/embed/7J6-ibFLA5Q",

"Pointers":
"https://www.youtube.com/embed/zuegQmMdy8M",
// ======================
// C++
// ======================

"Introduction to C++":
"https://www.youtube.com/embed/vLnPwxZdW4Y",

"C++ Installation":
"https://www.youtube.com/embed/8jLOx1hD3_o",

"Variables (C++)":
"https://www.youtube.com/embed/ZzaPdXTrSb8",

"Data Types (C++)":
"https://www.youtube.com/embed/ZzaPdXTrSb8",

"Operators (C++)":
"https://www.youtube.com/embed/2S8p9o2wN9U",

"If Else (C++)":
"https://www.youtube.com/embed/2S8p9o2wN9U",

"Loops (C++)":
"https://www.youtube.com/embed/Rub-JsjMhWY",

"Functions (C++)":
"https://www.youtube.com/embed/8jLOx1hD3_o",

"Classes":
"https://www.youtube.com/embed/ZzaPdXTrSb8",

"OOP (C++)":
"https://www.youtube.com/embed/wN0x9eZLix4",

};
const player = document.getElementById("videoPlayer");
if (player && videoLinks[topic]) {
    player.src = videoLinks[topic];
}
const notesData = {

"Introduction to Python":
"Python is a high-level, easy-to-learn programming language. It is widely used in Web Development, AI, Data Science, Automation, and Machine Learning.",

"Python Installation":
"Download Python from python.org, install it, and verify using 'python --version'.",

"Variables":
"Variables are used to store data. Example: name = 'Ragul'",

"Data Types":
"Python supports int, float, str, bool, list, tuple, set and dictionary.",

"Operators":
"Operators include Arithmetic (+, -, *, /), Comparison (==, >, <), Logical (and, or, not).",

"If Else":
"if, elif and else statements are used for decision making.",

"Loops":
"for loop and while loop are used to repeat tasks.",

"Functions":
"Functions are created using the def keyword to reuse code.",

"Lists":
"Lists store multiple values and are mutable.",

"OOP":
"OOP concepts include Class, Object, Inheritance, Polymorphism, Abstraction and Encapsulation."

};
// Display Notes
document.getElementById("notes").innerHTML =
notesData[topic] || "Notes Coming Soon.";
// ==========================
// Complete Topic
// ==========================
function completeCurrentTopic(){
    let completed =
    JSON.parse(localStorage.getItem("completedTopics")) || [];
    if(!completed.includes(topic)){
        completed.push(topic);
        localStorage.setItem(
            "completedTopics",
            JSON.stringify(completed)
        );
    }
    alert("Topic Completed!");
}
// ==========================
// Next Topic
// ==========================
function continueLearning(){
    topicNumber++;
    localStorage.setItem("topicNumber",topicNumber);
    window.location.href =
    "roadmap.html";
}
// ==========================
// Course Completed
// ==========================
let completed =
JSON.parse(localStorage.getItem("completedTopics")) || [];
if(completed.length >= 10){
    localStorage.setItem(
        "quizUnlocked",
        "true"
    );
}
function watchVideo(){
    const link=videoLinks[topic];
    if(link){
        const youtubeLink=link.replace("/embed/","/watch?v=");
        window.open(youtubeLink,"_blank");
    }
}
