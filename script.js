// Form elements
const formEl = document.querySelector('form');
const fnameEl = document.querySelector("#fname");
const lnameEl = document.querySelector("#lname");
const emailEl = document.querySelector("#email");
const queryEl = document.querySelector('input[type="radio"]:checked'); 
const messageEl = document.querySelector("#message");
const consentEl = document.querySelector('input[type="checkbox"]');
const buttonEl = document.querySelector("button");
// Error elements
const fnameError = document.querySelector("#fnameError");
const lnameError = document.querySelector("#lnameError");
const emailError = document.querySelector("#emailError");
const queryError = document.querySelector("#queryError");
const messageError = document.querySelector("#messageError");
const consentError = document.querySelector("#consentError");


formEl.addEventListener("submit", (e) => {
    e.preventDefault();

    // Name validation
  if(fnameEl.value.trim() === "") {
   fnameError.classList.add("show"); 
  } else {
    fnameError.classList.remove("show");
  }

  if(lnameEl.value.trim() === "") {
    lnameError.classList.add("show");
  } else {
    lnameError.classList.remove("show");
  }
//    Email validation
const emailPattern = /^[^] +@[^ ]+.[a-z]{2,3}$/;
if(emailEl === "") {
    emailError.textContent = "This field is required";
    emailError.classList.add("show");
   
} else if (!emailPattern.test(emailEl)) {
    emailError.textContent = "Enter a valid email";
    emailError.classList.add("show");
} else {
    emailError.classList.remove("show");
}
// Query, message & consent validation
if(!queryEl) {
    queryError.classList.add("show");
} else {
    queryError.classList.remove("show");
}
if(messageEl === "") {
    messageError.classList.add("show");
} else {
    messageError.classList.remove("show");
}
if(!consentEl.checked) {
    consentError.classList.add("show");
} else {
    consentError.classList.remove("show");
}
    
});


