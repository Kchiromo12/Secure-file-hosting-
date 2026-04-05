const token = localStorage.getItem("token");
const filesBody = document.getElementById("filesBody");
const message = document.getElementById("message");
const logoutBtn = document.getElementById("logoutBtn");

if (!token) {
    window.location.href = "login.html";
}

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
});

function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleString();
}

async function loadPublicFiles() {
    try {
        const res = await fetch("http://localhost:5000/api/public-files", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const files = await res.json();

        if (!res.ok) {
            message.textContent = files.message || "Failed to load files";
            message.className = "error";
            return;
        }

        filesBody.innerHTML = "";

        if (files.length === 0) {
            message.textContent = "No files available.";
            return;
        }

        files.forEach(file => {
            const row = document.createElement("tr");

            row.innerHTML = `
        <td>${file.filename}</td>
        <td>${formatFileSize(file.size)}</td>
        <td>${formatDate(file.uploaded_at || file.createdAt)}</td>
        <td>${file.uploaded_by?.username || file.uploaded_by?.email || "Unknown"}</td>
      `;

            filesBody.appendChild(row);
        });
    } catch (error) {
        console.error("Error loading public files:", error);
        message.textContent = "Server error loading files.";
        message.className = "error";
    }
}

loadPublicFiles();
