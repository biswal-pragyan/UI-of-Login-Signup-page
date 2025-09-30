// SIGNUP
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();//prevent form from refreshing page
//get value from signup field
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Basic Validation
    if (!/^[a-zA-Z\s]+$/.test(name)) {
      alert("Name can only contain letters and spaces.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      alert("Please enter a valid email.");
      return;
    }
    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Phone must be 10 digits.");
      return;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Save to Local Storage
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPhone", phone);
    localStorage.setItem("userPassword", password);

    alert("Signup successful. You can now login.");
    window.location.href = "index.html";
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
//get value from login field
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
//get value from saved local storage
    const savedEmail = localStorage.getItem("userEmail");
    const savedPassword = localStorage.getItem("userPassword");

    // 1:User has not signed up yet
    if (!savedEmail || !savedPassword) {
      alert("You are not signed up yet. Please sign up first!");
      return;
    }

    // 2: Email does not match
    if (email !== savedEmail) {
      alert("Invalid email. Please check your email or sign up first.");
      return;
    }

    //3: Email matches but password is wrong
    if (password !== savedPassword) {
      alert("Invalid password. Please try again.");
      return;
    }

    // 4: Both email & password match → Login success
    alert("Login successful! Welcome back, " + localStorage.getItem("userName"));
  });
}
