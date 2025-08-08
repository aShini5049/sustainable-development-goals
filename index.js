const form = document.querySelector(".cta-form");
const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const whereSelect = document.getElementById("select-where");
const packageSelect = document.getElementById("select-package");
const ratingRadio = document.getElementsByName("rating");
const feedbackMessage = document.getElementById("feedback-message");

const popup = document.getElementById("popup");
const wrap = document.getElementById("popup-wrapper");

const message = document.getElementById("message");

// add event listener for form submission
form.addEventListener("submit", (e) => {
  e.preventDefault(); // prevent default form submission behavior

  // check if all fields are valid
  if (
    validateFullName() &&
    validateEmail() &&
    validateWhereSelect() &&
    validatePackageSelect() &&
    validateRatingRadio() &&
    validateFeedbackMessage()
  ) {
    const body = `Name: ${fullName.value}\nEmail: ${email.value}\nHeard from: ${
      whereSelect.value
    }\nPackage: ${
      packageSelect.value
    }\nRating: ${getSelectedRating()}\nFeedback: ${feedbackMessage.value}`;
    const subject = "Feedback from your website";
    popup.classList.toggle("active-popup");


    popup.scrollIntoView();

    // reset the form
    form.reset();
  }
});

// validation functions for each form field
function validateFullName() {
  if (fullName.value.trim() === "") {
    message.innerHTML = `* Please enter your full name.`;
    fullName.style.boxShadow = "0 0 10px red"; // add red box shadow
    fullName.focus();
    return false;
  }
  fullName.style.boxShadow = "none"; // remove box shadow
  message.innerHTML = ``;
  return true;
}

function validateEmail() {
  const emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(email.value)) {
    // alert("Please enter a valid email address.");
    message.innerHTML = `* Please enter a valid email address.`;
    email.style.boxShadow = "0 0 10px red"; // add red box shadow
    email.focus();
    return false;
  }
  message.innerHTML = ``;
  email.style.boxShadow = "none"; // remove box shadow
  return true;
}

function validateWhereSelect() {
  if (whereSelect.value === "") {
    // alert("Please select where you heard from us.");
    message.innerHTML = `* Please select where you heard from us.`;
    whereSelect.style.boxShadow = "0 0 10px red"; // add red box shadow
    whereSelect.focus();
    return false;
  }
  message.innerHTML = ``;
  whereSelect.style.boxShadow = "none"; // remove box shadow
  return true;
}

function validatePackageSelect() {
  if (packageSelect.value === "") {
    // alert("Please select a package.");
    message.innerHTML = `* Please select a feature.`;
    packageSelect.style.boxShadow = "0 0 10px red"; // add red box shadow
    packageSelect.focus();
    return false;
  }
  message.innerHTML = ``;
  packageSelect.style.boxShadow = "none"; // remove box shadow
  return true;
}

function validateRatingRadio() {
  if (!getSelectedRating()) {
    // alert("Please select a rating.");
    message.innerHTML = `* Please select a rating.`;
    return false;
  }
  message.innerHTML = ``;
  return true;
}

// helper function to get the selected rating
function getSelectedRating() {
  for (let i = 0; i < ratingRadio.length; i++) {
    if (ratingRadio[i].checked) {
      return ratingRadio[i].value;
    }
  }
  return null;
}

function validateFeedbackMessage() {
  if (feedbackMessage.value.trim() === "") {
    // alert("Please enter your feedback.");
    message.innerHTML = `* Please enter your feedback.`;
    feedbackMessage.style.boxShadow = "0 0 10px red"; // add red box shadow
    feedbackMessage.focus();
    return false;
  }
  message.innerHTML = ``;
  feedbackMessage.style.boxShadow = "none"; // remove box shadow
  return true;
}

function closePopup() {
  popup.classList.remove("active-popup");
}