document.getElementById("shoeForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let isValid = true;

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let size = document.getElementById("size").value.trim();

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let confirmPasswordError = document.getElementById("confirmPasswordError");
    let phoneError = document.getElementById("phoneError");
    let sizeError = document.getElementById("sizeError");

    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";
    phoneError.textContent = "";
    sizeError.textContent = "";

    if (name === "") {
        nameError.textContent = "Name is required!";
        isValid = false;
    } else if (name.length < 3) {
        nameError.textContent = "Name must be at least 3 characters!";
        isValid = false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email === "") {
        emailError.textContent = "Email is required!";
        isValid = false;
    } else if (!email.match(emailPattern)) {
        emailError.textContent = "Enter a valid email!";
        isValid = false;
    }

    if (password === "") {
        passwordError.textContent = "Password is required!";
        isValid = false;
    } else if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters!";
        isValid = false;
    }

    if (confirmPassword === "") {
        confirmPasswordError.textContent = "Please confirm your password!";
        isValid = false;
    } else if (confirmPassword !== password) {
        confirmPasswordError.textContent = "Passwords do not match!";
        isValid = false;
    }

    let phonePattern = /^[0-9]{10}$/;
    if (phone === "") {
        phoneError.textContent = "Phone number is required!";
        isValid = false;
    } else if (!phone.match(phonePattern)) {
        phoneError.textContent = "Enter a valid 10-digit phone number!";
        isValid = false;
    }

    if (size === "") {
        sizeError.textContent = "Shoe size is required!";
        isValid = false;
    } else if (size < 4 || size > 15) {
        sizeError.textContent = "Shoe size must be between 4 and 15!";
        isValid = false;
    }

    if (isValid) {
        alert("Registration successful! 🎉");
        this.reset();
    }
});
