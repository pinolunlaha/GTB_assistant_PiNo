// src/utils/alertUtils.js
export function utilscustomAlert(message, type, alertBoxId, closeBtnId) {
    return new Promise((resolve) => {
        const alertBox = document.getElementById(alertBoxId);
        const alertMessage = document.getElementById('alert-message');
        const alertIcon = document.getElementById('alert-icon');
        const closeBtn = document.getElementById(closeBtnId);

        // Show the custom alert box
        alertBox.classList.remove('hidden');
        
        // Set the alert message
        alertMessage.innerText = message;

        // Reset the icon content
        alertIcon.innerHTML = ''; // Clear previous icon

        // Conditionally set the Google Material icon based on the type (success or error)
        if (type === 'success') {
            alertIcon.innerHTML = '<span style="color:#003261;font-size:65px;font-weight:bold;margin-bottom:15px;" class="material-symbols-outlined">check_circle</span>';
        } else if (type === 'error') {
            alertIcon.innerHTML = '<span style="color:#003261;font-size:65px;font-weight:bold;margin-bottom:15px;" class="material-symbols-outlined">warning</span>';
        }

        // Close the alert box when the OK button is clicked
        closeBtn.addEventListener('click', function() {
            alertBox.classList.add('hidden');
            resolve(); // Resolve the promise when the alert is closed
        });
    });
}
