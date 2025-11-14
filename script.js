// Registration Validation
document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("regPass").value;

    if (name.length < 3) {
        document.getElementById("regMessage").innerText = "Name must be at least 3 characters!";
        return;
    }

    document.getElementById("regMessage").innerText = "Registration Successful!";
});

// Login Validation
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPass").value;

    if (pass.length < 6) {
        document.getElementById("loginMessage").innerText = "Password should be 6 characters!";
        return;
    }

    document.getElementById("loginMessage").innerText = "Login Successful!";
});
