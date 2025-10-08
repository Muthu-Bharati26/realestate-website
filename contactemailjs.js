emailjs.init("hvUVG35CAq_xi8jTX"); // Replace with your EmailJS public key

function sendEmail(event) {
    event.preventDefault(); // Prevent form submission

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const submitButton = document.querySelector("button[type='submit']");
    submitButton.disabled = true; // Disable the button to prevent multiple clicks

    // Parameters for EmailJS
    const params = {
        name: name,
        email: email,
        message: message
    };

    // Send email using EmailJS
    emailjs.send("service_efqmrww", "template_dxg1m27", params)
        .then(response => {
            console.log("SUCCESS!", response.status, response.text);
            alert("Message sent successfully!");
            document.getElementById("contactForm").reset(); // Reset the form
        })
        .catch(error => {
            console.error("FAILED...", error);
            alert("Failed to send message. Please try again later.");
        })
        .finally(() => {
            submitButton.disabled = false; // Re-enable the button
        });
}