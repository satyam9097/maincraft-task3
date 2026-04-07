document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;

if(name === "" || email === "" || message === ""){
alert("All fields are required!");
return;
}

// get old data
let oldData = JSON.parse(localStorage.getItem("formData")) || [];

// add new data
oldData.push({name, email, message});

// save again
localStorage.setItem("formData", JSON.stringify(oldData));

alert("Data Saved Successfully!");

// clear form
document.getElementById("contactForm").reset();

});