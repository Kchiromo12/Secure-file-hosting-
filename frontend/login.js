const form = document.getElementById("loginForm");
const message = document.getElementById("message");

console.log("login.js loaded");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    console.log("form submitted");

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
        const res = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        console.log(data);

        if (res.ok) {
            localStorage.setItem("token", data.token);
            alert("Login successful");
            window.location.href = "upload.html";
        } else {
            message.textContent = data.message || "Login failed";
            message.className = "error";
        }
    } catch (error) {
        console.error("Login error:", error);
        message.textContent = "Server error. Please try again.";
        message.className = "error";
    }
});