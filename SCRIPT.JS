document.addEventListener("DOMContentLoaded", () => {
    const greetingText = document.getElementById("greeting");
    const actionButton = document.getElementById("action-btn");

    // Smoothly update initial text once page loads
    setTimeout(() => {
        greetingText.style.opacity = 0;
        setTimeout(() => {
            greetingText.innerText = "Your live web application is fully secured, lightning fast, and running on Cloudflare's global edge network.";
            greetingText.style.opacity = 1;
        }, 200);
    }, 500);

    // Add click interaction to the button
    actionButton.addEventListener("click", () => {
        actionButton.innerText = "🚀 Launching Success!";
        actionButton.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)"; // Changes to Green
        actionButton.style.boxShadow = "0 6px 20px rgba(16, 185, 129, 0.4)";
        
        // Create an alert delay
        setTimeout(() => {
            alert("Congratulations! Your UI is working perfectly.");
        }, 100);
    });
});
