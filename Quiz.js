const API_URL = "https://pdf-to-quiz-web.onrender.com/upload"; // Update with your Render backend URL

async function uploadPDF() {
    const fileInput = document.getElementById('pdfFile');
    if (!fileInput.files.length) {
        alert('Please select a PDF file.');
        return;
    }

    const formData = new FormData();
    formData.append('file', fileInput.files[0]);

    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            body: formData
        });

        if (!res.ok) {
            throw new Error(`Server error: ${res.statusText}`);
        }

        const data = await res.json();
        document.getElementById('result').innerText = JSON.stringify(data, null, 2);
    } catch (err) {
        document.getElementById('result').innerText = `Error: ${err.message}`;
    }
}
