var first = document.querySelector(".firstName");
var last = document.querySelector(".lastName");
var email = document.querySelector(".email");
var phone = document.querySelector(".phone");
var password = document.querySelector(".password");
var confirmPassword = document.querySelector(".confirmPassword");
var gender = document.getElementById("gender");
var birthday = document.querySelector(".birthday");

function error(inputName, message) {
    inputName.classList.add("error");
    inputName.style.border = "0.2em solid red";
    inputName.style.boxShadow = "0px 0px 25px red";
    inputName.placeholder = message;
}
function success(inputName, message) {
    inputName.classList.remove("error"); // يشيل كلاس الخطأ
    inputName.style.border = "1px solid #ccc"; // يرجعه لاصله
    inputName.placeholder = message; // يرجع النص الافتراضي
    inputName.style.boxShadow = "none";

}
function check() {
    if (first.value.trim() == "" || first.value.length < 3 || first.value.includes(" ")) {
        error(first, "  First Name");
        return false;
    }
    else {
        success(first, "  First Name")
    }
    if (last.value.trim() == "" || last.value.length < 3 || last.value.includes(" ")) {
        error(last, "  Last Name");
        return false;
    }
    else {
        success(last, "  Last Name");
    }
     let emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g;
    if (email.value == "" || !emailPattern.test(email.value)) {
        error(email,"  Email@gmail.com");
        return false;
    }
    else {
        success(email, "  Email@gmail.com");
    }
    let egyptPhonePattern = /^(010|011|012|015)[0-9]{8}$/;
    if (phone.value == "" || !egyptPhonePattern.test(phone.value)) {
        error(phone,"  Your Number");
        return false;
    }
    else {
        success(phone, "  Your Number");
    }
    if (password.value.trim() == "" || password.value.length < 6) {
        error(password,"  Password");
        return false;
    }
    else {
        success(password, "  Password");
    }
    if (confirmPassword.value.trim() !== password.value.trim()) {
        error(confirmPassword,"  Confirm Password");
        return false;
    }
    else {
        success(confirmPassword, "  Confirm Password")
    }
    if(gender.value=="")
    {
        error(gender,"-- Gender --")
        return false;
    }
    else{
        success(gender, "-- Gender --");
    }
    if(birthday.value=="")
    {
        error(birthday,"Birthday");
        return false;
    }
    else{
        success(birthday, "birthday");
    }

    
    return true;
}



first.onfocus = function () {
    success(first, "  First Name");
};
last.onfocus = function () {
    success(last, "  Last Name");
};
email.onfocus = function () {
    success(email, "  Email@gmail.com");
};
phone.onfocus = function () {
    success(phone, "  Your Number");
};
password.onfocus = function () {
    success(password, "  Password");
};
confirmPassword.onfocus = function () {
    success(confirmPassword, "  Confirm Password");
};
gender.onfocus = function () {
    success(gender, "-- Gender --");
};
birthday.onfocus = function () {
    success(birthday, "Birthday");
};