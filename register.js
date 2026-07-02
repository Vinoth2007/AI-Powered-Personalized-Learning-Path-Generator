// ==========================
// register.js
// AI Learning Path Generator
// ==========================
// Get Elements
const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const mobileInput = document.getElementById("mobile");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const showPassword = document.getElementById("showPassword");
// ==========================
// Show / Hide Password
// ==========================
showPassword.addEventListener("change", function () {
    if (this.checked) {
        passwordInput.type = "text";
        confirmPasswordInput.type = "text";
    } else {
        passwordInput.type = "password";
        confirmPasswordInput.type = "password";
    }
});
// ==========================
// Register Form
// ==========================
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const mobile = mobileInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    // Empty Check
    if (
        name === "" ||
        email === "" ||
        mobile === "" ||
        password === "" ||
        confirmPassword === ""
    ) {
        alert("Please fill all fields.");
        return;
    }
    // Mobile Validation
    if (mobile.length !== 10) {
        alert("Enter a valid 10-digit mobile number.");
        return;
    }
    // Password Match
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }
    // Save User Data
    const user = {
        name: name,
        email: email,
        mobile: mobile,
        password: password
    };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Registration Successful!");
    // Redirect to Login
    window.location.href = "login.html";
});