const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const age = document.getElementById("age").value;

    // Full Name Validation
    if (fullname === "" || fullname.split(" ").length < 2) {
        alert("Full Name must contain at least 2 words.");
        return;
    }

    // Email Validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Password Validation
    const passwordPattern =
        /^(?=.*[A-Z])(?=.*[0-9])(?=.*[\W_]).{8,}$/;

    if (!password.match(passwordPattern)) {
        alert(
            "Password must be at least 8 characters and include one uppercase letter, one number, and one special character."
        );
        return;
    }

    // Confirm Password Validation
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // Age Validation
    if (age < 18) {
        alert("You must be 18 years or older.");
        return;
    }

    // Success Message
    alert("Registration successful!");
});