function showLogin(){
document.getElementById("loginForm").classList.remove("hidden");
document.getElementById("signupForm").classList.add("hidden");
clearErrors();
}

function showSignup(){
document.getElementById("signupForm").classList.remove("hidden");
document.getElementById("loginForm").classList.add("hidden");
clearErrors();
}

function validEmail(email){
return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function togglePassword(inputId, btn){
const input = document.getElementById(inputId);

if (input.type === "password") {
input.type = "text";
btn.innerText = "Hide";
} 
else {
input.type = "password";
btn.innerText = "Show";
}
}

function clearErrors(){
document.querySelectorAll(".error").forEach(e=>e.innerText="");
}

document.getElementById("signupForm").onsubmit = function (e) {
e.preventDefault();
clearErrors();

var name = document.getElementById("name").value.trim();
var email = document.getElementById("signupEmail").value.trim();
var pass = document.getElementById("signupPassword").value.trim();

if (name === "") {
document.getElementById("nameError").innerText =
"Name is required";
return;
}

if (email === "" || !validEmail(email)) {
document.getElementById("signupEmailError").innerText =
"Please enter a valid email";
return;
}

if (pass.length < 6) {
document.getElementById("signupPasswordError").innerText =
"Password must be at least 6 characters";
return;
}

var existingUser = JSON.parse(localStorage.getItem("user"));
if (existingUser && existingUser.email === email) {
document.getElementById("signupEmailError").innerText =
"Email already registered";
return;
}

var user = {
name: name,
email: email,
password: pass,
};

localStorage.setItem("user", JSON.stringify(user));

document.getElementById("name").value = "";
document.getElementById("signupEmail").value = "";
document.getElementById("signupPassword").value = "";

showLogin();
};


document.getElementById("loginForm").onsubmit = function (e) {
e.preventDefault();
clearErrors();

var email = document.getElementById("loginEmail").value.trim();
var pass = document.getElementById("loginPassword").value.trim();
var user = JSON.parse(localStorage.getItem("user"));

if (email === "") {
document.getElementById("loginEmailError").innerText =
"Email is required";
return;
}

if (pass === "") {
document.getElementById("loginPasswordError").innerText =
"Password is required";
return;
}

if (user && user.email === email && user.password === pass) {
document.getElementById("loginEmail").value = "";
document.getElementById("loginPassword").value = "";

document.getElementById("loginForm").classList.add("hidden");
document.getElementById("welcomeBox").classList.remove("hidden");

document.getElementById("welcomeText").innerText =
"Welcome, " + user.name + "!";
} 
else {
document.getElementById("loginPasswordError").innerText =
"Invalid email or password";
}
};

function logout() {
document.getElementById("welcomeBox").classList.add("hidden");
document.getElementById("loginForm").classList.remove("hidden");
}