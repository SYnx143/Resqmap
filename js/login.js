
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    if (email === "admin@uc.com" && password === "admin123") {

        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("role", "admin");

        window.location.href = "dashboard.html";

    } else {
        message.textContent = "Invalid email or password.";
        message.style.color = "red";
    }

});
