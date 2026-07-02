// ==========================
// login.js
// AI Learning Path Generator
// ==========================
// Get Elements
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
// ==========================
// Show / Hide Password
// ==========================
showPassword.addEventListener("change", function () {
    if (this.checked) {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
});
// ==========================
// Login Validation
// ==========================
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    // Get Registered User
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
        alert("No registered user found. Please register first.");
        window.location.href = "register.html";
        return;
    }
    // Validate Login
    if (email === user.email && password === user.password) {
        alert("Login Successful!");
        // Save Login Status
        localStorage.setItem("isLoggedIn", "true");
        // Save User Name
        localStorage.setItem("userName", user.name);
        // Go to Dashboard
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Email or Password!");
    }
});