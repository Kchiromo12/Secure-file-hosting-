const token = localStorage.getItem("token");
const form = document.getElementById("uploadForm");
const message = document.getElementById("message");
const logoutBtn = document.getElementById("logoutBtn");

if (!token) {
    window.location.href = "login.html";
}

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fileInput = document.getElementById("file");

    if (!fileInput.files.length) {
        message.textContent = "Please choose a file.";
        message.className = "error";
        return;
    }

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    try {
        const res = await fetch("http://localhost:5000/api/upload", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        });

        const data = await res.json();

        if (res.ok) {
            message.textContent = data.message || "File uploaded successfully";
            message.className = "success";
            form.reset();
        } else {
            message.textContent = data.message || "Upload failed";
            message.className = "error";
        }
    } catch (error) {
        console.error("Upload error:", error);
        message.textContent = "Server error during upload.";
        message.className = "error";
    }
});