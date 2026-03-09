window.onload = function(){
    smartech('dispatch','page browse',{});
};

var form = document.getElementById("userForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

var name = document.getElementById("name").value.trim();
var email = document.getElementById("email").value.trim();
var mobile = document.getElementById("mobile").value.trim();

var namePattern = /^[A-Za-z ]+$/;
var mobilePattern = /^[0-9]{10}$/;
var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

if(!namePattern.test(name)){
alert("Name should contain only letters");
return;
}

if(!emailPattern.test(email)){
alert("Enter a valid email");
return;
}

if(!mobilePattern.test(mobile)){
alert("Mobile number must be 10 digits");
return;
}

smartech('contact','1',{
'pk^email': email,
'mobile': mobile,
'NAME': name
});

alert("Form submitted successfully!");

form.reset();
window.location.href = "products.html";
});

}