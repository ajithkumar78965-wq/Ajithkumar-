document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (!email || !message) {
    alert("Please fill in all fields.");
    return;
  }

  alert("Thank you for your message! We'll get back to you soon.");
  
  // You can add actual form submission via email service here (e.g., EmailJS)
  
  // Reset form
  document.getElementById('contactForm').reset();
});