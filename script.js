// Function to copy text to clipboard
document.getElementById('copyBtn').addEventListener('click', function() {
  // Get biography text
  const biographyText = document.getElementById('biography').innerText;
  // Copy to clipboard
  navigator.clipboard.writeText(biographyText).then(function() {
    // Show success message
    const message = document.getElementById('copiedMessage');
    message.style.display = 'block';
    // Hide message after 2 seconds
    setTimeout(function() {
      message.style.display = 'none';
    }, 2000);
  }).catch(function(err) {
    alert('Failed to copy: ', err);
  });
});