const token = localStorage.getItem("token");
const fileList = document.getElementById("fileList");
const message = document.getElementById("message");
const logoutBtn = document.getElementById("logoutBtn");

// redirect if not logged in
if (!token) {
    window.location.href = "login.html";
}

// logout
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
});

// fetch user files
async function getFiles() {
    try {
        const res = await fetch("http://localhost:5000/api/my-files", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const files = await res.json();

        if (!res.ok) {
            message.textContent = files.message || "Failed to fetch files";
            return;
        }

        fileList.innerHTML = "";

        if (files.length === 0) {
            message.textContent = "No files uploaded yet.";
            return;
        }

        files.forEach(file => {
            const li = document.createElement("li");

            li.innerHTML = `
        ${file.filename}
        <button onclick="downloadFile('${file._id}')">Download</button>
        <button onclick="deleteFile('${file._id}')">Delete</button>
      `;

            fileList.appendChild(li);
        });

    } catch (err) {
        console.error(err);
        message.textContent = "Error loading files";
    }
}

// delete file
async function deleteFile(id) {
    try {
        const res = await fetch(`http://localhost:5000/api/files/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await res.json();

        if (res.ok) {
            alert("Deleted");
            getFiles(); // refresh list
        } else {
            alert(data.message || "Delete failed");
        }

    } catch (err) {
        console.error(err);
        alert("Error deleting file");
    }
}

// download file
function downloadFile(id) {
    window.open(`http://localhost:5000/api/download/${id}`);
}

// load files on page load
getFiles();
