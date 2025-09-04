document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Page reload hone se rokta hai

  // Input values get karna
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  // Console me check karne ke liye print
  console.log("Name: " + name);
  console.log("Email: " + email);
  console.log("Message: " + message);

  // Success message dikhana
  document.getElementById("successMessage").style.display = "block";

  // Form reset karna
  document.getElementById("contactForm").reset();
});