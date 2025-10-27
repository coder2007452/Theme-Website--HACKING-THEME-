function saveFile(textareaId, extension) {
    const textarea = document.getElementById(textareaId);
    const text = textarea.value;
    const blob = new Blob([text], { type: `text/${extension}` });
    const filename = `code.${extension}`;
    const link = document.createElement('a');

    link.href = URL.createObjectURL(blob);
    link.download = filename;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
}
// Function to resize textarea height based on content
function resizeTextarea(textarea) {
    textarea.style.height = 'auto'; // Reset height to auto to properly calculate the scroll height
    textarea.style.height = Math.max(textarea.scrollHeight, textarea.dataset.defaultHeight) + 'px'; // Set height to scrollHeight of textarea or default height, whichever is larger
}

// Event listener for textarea input
document.querySelectorAll('textarea').forEach(textarea => {
    textarea.dataset.defaultHeight = textarea.offsetHeight; // Store default height
    textarea.addEventListener('input', function() {
        resizeTextarea(this);
    });
});
