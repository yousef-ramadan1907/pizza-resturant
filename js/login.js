let username = document.querySelector(".text");
let password = document.querySelector(".password");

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
    if (username.value.trim() == "" || username.value.length < 3) {
        error(username, "  Username");
        console.log("yousef");
        return false;
    }
    else {
        success(username, "  Username");
    }
    if (password.value.trim() == "" || password.value.length < 6) {
        error(password,"  Password");
        return false;
    }
    else {
        success(password, "  Password");
    }
    return true;

}

username.onfocus = function () {
    success(username, "  Username");
};
password.onfocus = function () {
    success(password, "  Password");
};