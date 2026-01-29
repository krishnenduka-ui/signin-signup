
let userData = JSON.parse(localStorage.getItem('usersData')) || [];
let currentUser = null;


// Toggle Password
function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}


const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();


    let name = nameValidation();
    let email = emailValidation();
    let phone = phoneValidation();
    let city = cityValidation();
    let password = passwordValidation();
    let confirmPassword = confirmPasswordValidation();

    if (name && email && phone && city && password && confirmPassword) {
      signUp({ name, email, phone, city, password });
    }



    // Validation
    function nameValidation() {
      const name = signupForm['name'].value.trim();
      if (!name) {
        nameError.innerText = "Name required";
        return false;
      } else {
        nameError.innerText = "";
        return name;

      }
    }


    function emailValidation() {
      const email = signupForm['email'].value.trim();
      const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
      if (!email.match(emailRegex)) {

        emailError.innerText = "Invalid email";
        return false;
      }
      emailError.innerText = "";
      return email;
    }




    function phoneValidation() {
      const phone = signupForm['phone'].value.trim();
      const phoneRegex = /^\d{10}$/;
      if (!phone.match(phoneRegex)) {
        phoneError.innerText = "10 digit number required";
        return false;
      }
      phoneError.innerText = "";
      return phone;

    }

    function cityValidation() {
      const city = signupForm['city'].value.trim();
      const cityRegex = /^[A-Za-z]+$/;
      if (!city.match(cityRegex)) {
        cityError.innerText = "Only alphabets allowed";
        return false;
      }
      cityError.innerText = "";
      return city;

    }


    function passwordValidation() {
      const password = signupForm['password'].value;
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
      if (!password.match(passwordRegex)) {
        passwordError.innerText = "Password must be minimum 8 characters with letters & numbers";
        return false;
      }
      passwordError.innerText = "";
      return password;

    }

    function confirmPasswordValidation() {
      const password = signupForm['password'].value;
      const confirmPassword = signupForm['confirmPassword'].value;
      if (password !== confirmPassword) {
        
        confirmPasswordError.innerText = "Passwords do not match";
        return false;
      }
      confirmPasswordError.innerText = "";
      return true;

    }



    
  });
}


const signinForm = document.getElementById('signinform');
if (signinForm) {
  signinForm.addEventListener("submit", function (e) {
    e.preventDefault();
    signIn();
  });
}


// Signup function
function signUp(user) {
  let existUser = userData.find(u => u.email === user.email);
  if (existUser) return alert("Account already registered");

  user.id = Date.now();
  userData.push(user);
  updateStorage();
  alert("User registered successfully!");
}


// Update localStorage 
function updateStorage() {
  localStorage.setItem('usersData', JSON.stringify(userData));
  window.location.href = "signin.html";
}


// Signin function

function signIn() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!email || !password) return alert("Fill all the fields");

  let existUser = userData.find(user => user.email === email);
  if (!existUser) return alert("User not registered");

  if (existUser.password !== password) return alert("Invalid credentials");


  currentUser = existUser;
  localStorage.setItem('currentUser', JSON.stringify(currentUser));

  window.location.href = "landing.html";
}

function check() {
  let isLogged = JSON.parse(localStorage.getItem('currentUser'));
  if (!isLogged) {
    window.location.href = "signin.html";
  }
}

// Logout function

function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = "signin.html";
}
