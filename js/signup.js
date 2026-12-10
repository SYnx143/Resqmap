
const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");

signupForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
        showMessage("Password must have at least 8 characters.", "red");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match.", "red");
        return;
    }

    const users = JSON.parse(localStorage.getItem("resqmapUsers")) || [];

    const existingUser = users.find(user =>
        user.email === email || user.username.toLowerCase() === username.toLowerCase()
    );

    if (existingUser) {
        showMessage("Email or username already exists.", "red");
        return;
    }

    // Hash the password for this front-end demonstration.
    const encodedPassword = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", encodedPassword);
    const passwordHash = Array.from(new Uint8Array(hashBuffer))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    const newUser = {
        user_id: Date.now(),
        full_name: fullName,
        email: email,
        username: username,
        password: passwordHash,
        role: "user",
        status: "active",
        created_at: new Date().toISOString()
    };

    users.push(newUser);

    localStorage.setItem("resqmapUsers", JSON.stringify(users));

    showMessage("Account created successfully!", "green");

    signupForm.reset();
});

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}
  