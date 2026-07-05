// script.js

document.addEventListener("DOMContentLoaded", () => {
    const signupForm = document.getElementById("signupForm");
    const loginForm = document.getElementById("loginForm");

    // Helper function to show errors
    const showError = (input, message) => {
        input.classList.add("invalid");
        const errorSpan = input.nextElementSibling;
        errorSpan.textContent = message;
    };

    // Helper function to clear errors
    const clearError = (input) => {
        input.classList.remove("invalid");
        const errorSpan = input.nextElementSibling;
        errorSpan.textContent = "";
    };

    // Validation Logic
    const validateEmail = (input) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!input.value.trim()) {
            showError(input, "Email is required.");
            return false;
        } else if (!emailRegex.test(input.value.trim())) {
            showError(input, "Please enter a valid email address.");
            return false;
        }
        clearError(input);
        return true;
    };

    const validatePassword = (input, minLength = 6) => {
        if (!input.value) {
            showError(input, "Password is required.");
            return false;
        } else if (input.value.length < minLength) {
            showError(input, `Password must be at least ${minLength} characters.`);
            return false;
        }
        clearError(input);
        return true;
    };

    const validateRequired = (input, fieldName) => {
        if (!input.value.trim()) {
            showError(input, `${fieldName} is required.`);
            return false;
        }
        clearError(input);
        return true;
    };

    // --- SIGNUP SUBMIT ---
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nameInput = document.getElementById("signupName");
        const emailInput = document.getElementById("signupEmail");
        const passwordInput = document.getElementById("signupPassword");

        const isNameValid = validateRequired(nameInput, "Name");
        const isEmailValid = validateEmail(emailInput);
        const isPasswordValid = validatePassword(passwordInput, 8); // Signup requires 8 chars

        if (isNameValid && isEmailValid && isPasswordValid) {
            alert("Signup Successful! (Ready to send data to backend)");
            signupForm.reset();
        }
    });

    // --- LOGIN SUBMIT ---
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const emailInput = document.getElementById("loginEmail");
        const passwordInput = document.getElementById("loginPassword");

        const isEmailValid = validateEmail(emailInput);
        const isPasswordValid = validatePassword(passwordInput, 6);

        if (isEmailValid && isPasswordValid) {
            alert("Login Successful! (Ready to authenticate)");
            loginForm.reset();
        }
    });
});