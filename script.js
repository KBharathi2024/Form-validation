//Javascript for Form Validation
document.getElementById('signupForm').addEventListener('submit', function(e) {
  e.preventDefault();

  let valid = true;

  // Name validation (minimum 3 characters and only letters)
  const name = document.getElementById('name').value;
  if (!/^[a-zA-Z ]{3,}$/.test(name)) {
    document.getElementById('name-error').textContent = 'Please fill out this field';
     document.getElementById('name-error').style.color = 'red'
    valid = false;
  } else {
    document.getElementById('name-error').textContent = '';
  }

  // Email validation (standard email format)
  const email = document.getElementById('email').value;
  if (!/^[a-zA-Z0-9]+@gmail\.com$/.test(email)) {
    document.getElementById('email-error').textContent = 'Enter a valid email address.';
    document.getElementById('email-error').style.color = 'red'
    valid = false;
  } else {
    document.getElementById('email-error').textContent = '';
  }

  // Password validation (minimum 6 chars, uppercase, lowercase, number)
  const password = document.getElementById('password').value;
  if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/.test(password)) {
    document.getElementById('password-error').textContent =
      'Password must be 6+ chars, 1 uppercase, 1 lowercase, 1 number.';
       document.getElementById('password-error').style.color = 'red'
    valid = false;
  } else {
    document.getElementById('password-error').textContent = '';
  }

  if (valid) {
    alert('Form submitted successfully!');
  }
});

