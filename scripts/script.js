const registeredUserDetails = document.querySelector(".registeredUserDetails");
registeredUserDetails.style.display = "none";

function registerUser() {
  let fullName = prompt("Enter your full name:");

  while (validateFullName(fullName) === false) {
    fullName = prompt("Full Name must contain at least two words.");
    if (fullName == null) return;
  }

  if (fullName == null) return;

  let email = prompt("Enter your email address:");

  while (validateEmail(email) === false) {
    email = prompt("Invalid email format. Please Enter Valid Email ");
    if (email == null) return;
  }

  if (email == null) return;

  let password = prompt("Enter your password:");

  while (validatePassword(password) === false) {
    password = prompt(
      "Password must be at least 8 characters long and include an uppercase letter, a number, and a special character."
    );
    if (password == null) return;
  }

  if (password == null) return;

  let confirmPassword = prompt("Confirm your password:");

  while (confirmPassword !== password) {
    alert("Password Does Not Match");
    confirmPassword = prompt("Password Incorrect, Confirm Password? Again");
    if (confirmPassword == null) return;
  }

  if (confirmPassword == null) return;

  let age = prompt("Enter your age:");

  while (validateAge(age) === false) {
    age = prompt("Age must be Number and 18 or older.");
    if (age == null) return;
  }

  if (age == null) return;

  alert("Registration successful!");

  const registeredUserDetails = document.querySelector(
    ".registeredUserDetails"
  );
  registeredUserDetails.style.display = "block";
  registeredUserDetails.innerHTML = `
            <h3>Registered User Details</h3>
            <p><strong>Full Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Age:</strong> ${age}</p>
          `;
}

function validateFullName(name) {
  if (name == null) {
    return true;
  }

  if (!name || name.trim().split(" ").length < 2) {
    return false;
  } else {
    return true;
  }
}

function validateEmail(email) {
  if (email == null) {
    return true;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return false;
  } else {
    return true;
  }
}

function validatePassword(password) {
  if (password == null) {
    return true;
  }

  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
  if (!passwordRegex.test(password)) {
    return false;
  } else {
    return true;
  }
}

function validateAge(age) {
  if (age == null) {
    return true;
  }

  if (isNaN(age) || Number(age) < 18) {
    return false;
  } else {
    return true;
  }
}
