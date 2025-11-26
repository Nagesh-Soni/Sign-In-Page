let form = document.querySelector("form");
let email = document.querySelector("#email");
let pass = document.querySelector("#password");
let eremail = document.querySelector("#err-email");
let erpass = document.querySelector("#err-pass");
let success = document.querySelector("#success");

const isEmailValid = (em) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
// const isPasswordValid = (pass) =>
//   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(pass);

email.addEventListener("input", function () {
  if (isEmailValid(email.value.trim())) {
    eremail.classList.remove("show");
  } else {
    eremail.classList.add("show");
  }
});

pass.addEventListener("input", function () {
  if (!(pass.value.length >= 8)) {
    erpass.classList.add("show");
  } else {
    erpass.classList.remove("show");
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (isEmailValid(email.value.trim()) && pass.value.length >= 8) {
    success.style.display = "block"; // instantly shows
  }
});
