function validateForm() {
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let msg = document.getElementById("message");
  
    // Check for empty fields
    if (!username || !email || !phone || !password || !confirmPassword) {
      msg.innerHTML = "❌ All fields are required.";
      msg.style.color = "red";
      return false;
    }
  
    // Validate phone number (10 digits only)
    let phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      msg.innerHTML = "❌ Phone number must be 10 digits and numeric.";
      msg.style.color = "red";
      return false;
    }
  
    // Validate email format
    let emailRegex = /^[a-zA-Z0-9._]+@[a-zA-Z]{3,}\.[a-zA-Z]{2,3}$/;
    if (!emailRegex.test(email)) {
      msg.innerHTML = "❌ Invalid email format.";
      msg.style.color = "red";
      return false;
    }
  
    // Password validation: at least 7 characters, 1 capital, 1 digit, 1 special (&,$,#,@)
    let passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[&$#@]).{7,}$/;
    if (!passwordRegex.test(password)) {
      msg.innerHTML =
        "❌ Password must be at least 7 characters with 1 capital letter, 1 digit & 1 special character (&,$,#,@).";
      msg.style.color = "red";
      return false;
    }
  
    // Match passwords
    if (password !== confirmPassword) {
      msg.innerHTML = "❌ Passwords do not match.";
      msg.style.color = "red";
      return false;
    }
  
    msg.innerHTML = "✅ Registration Successful!";
    msg.style.color = "green";
    return false; // prevent actual form submission
  }
  