setInterval(() => {
    document.getElementById("clock").textContent =
        new Date().toLocaleString();
}, 1000);
////////////////
function submitForm(event) {
    event.preventDefault(); // Prevent form submission

    const email = document.getElementById("inputEmail").value.trim();
    const phone = document.getElementById("inputPhone").value.trim();

    // Email validation: must be gmail or yahoo
    const emailPattern = /^[\w.-]+@(gmail\.com|yahoo\.com)$/i;

    // Phone validation: exactly 11 digits, numbers only
    const phonePattern = /^\d{11}$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid Gmail or Yahoo email address.");
      return;
    }

    if (!phonePattern.test(phone)) {
      alert("Phone number must be numeric and exactly 11 digits.");
      return;
    }

    // If all validations pass
    alert("Form submitted successfully!");
    // You can uncomment below line to allow actual submission
    // event.target.submit();
}
///////////////
function submitForm1(event) {
    event.preventDefault();
    alert("Form submitted successfully!");
  }