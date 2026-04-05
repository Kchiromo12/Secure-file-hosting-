const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
        const response = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = data.message || "Registration successful";
            message.className = "success";

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1000);
        } else {
            message.textContent = data.message || "Registration failed";
            message.className = "error";
        }
    } catch (error) {
        message.textContent = "Server error. Please try again.";
        message.className = "error";
        console.error("Register error:", error);
    }
});