// Welcome popup
window.onload = function () {
	alert("WELCOME TO MOBILE LEGEND");
};

// Start Now alert
function startNow() {
	alert("PLEASE FILL IN THE FORM RIGHT NOW !!");
}

// Submit form (hide form, show message)
function submitForm() {
	document.getElementById("formContainer").style.display = "none";
	document.getElementById("thankYouMessage").style.display = "block";
	return false;
}

// Dark / Light Mode
function darkMode() {
	document.getElementById("page").classList.remove("light-mode");
}

function lightMode() {
	document.getElementById("page").classList.add("light-mode");
}

// Text Size
function largeText() {
	document.getElementById("page").classList.add("large-text");
	document.getElementById("page").classList.remove("small-text");
}

function smallText() {
	document.getElementById("page").classList.add("small-text");
	document.getElementById("page").classList.remove("large-text");
}

function normalText() {
	document.getElementById("page").classList.remove("large-text");
	document.getElementById("page").classList.remove("small-text");
}
