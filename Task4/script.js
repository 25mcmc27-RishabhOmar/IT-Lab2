// ================= NAME VALIDATION =================
function checkName(){
    var name = document.getElementById("name").value;
    var pattern = /^[A-Za-z ]+$/;

    if(name === ""){
        document.getElementById("nameError").innerHTML = "Name is required";
        return false;
    }
    else if(!pattern.test(name)){
        document.getElementById("nameError").innerHTML = "Only alphabets allowed";
        return false;
    }
    else{
        document.getElementById("nameError").innerHTML = "";
        return true;
    }
}

// ================= EMAIL VALIDATION =================
function checkEmail(){
    var email = document.getElementById("email").value;
    var pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!pattern.test(email)){
        document.getElementById("emailError").innerHTML = "Invalid email format";
        return false;
    }
    else{
        document.getElementById("emailError").innerHTML = "";
        return true;
    }
}

// ================= PASSWORD + STRENGTH =================
function checkPassword(){
    var pass = document.getElementById("password").value;

    var upper = /[A-Z]/.test(pass);
    var lower = /[a-z]/.test(pass);
    var number = /[0-9]/.test(pass);
    var special = /[@$!%*?&]/.test(pass);

    var score = 0;
    if(pass.length >= 8) score++;
    if(upper) score++;
    if(lower) score++;
    if(number) score++;
    if(special) score++;

    // Using Math object
    var strength = Math.min(score * 20, 100);
    document.getElementById("strength").innerHTML =
        "Password Strength: " + strength + "%";

    if(score < 5){
        document.getElementById("passError").innerHTML =
        "Must contain Uppercase, Lowercase, Number & Symbol";
        return false;
    }
    else{
        document.getElementById("passError").innerHTML = "";
        return true;
    }
}

// ================= CONFIRM PASSWORD =================
function checkConfirmPassword(){
    var pass = document.getElementById("password").value;
    var confirmPass = document.getElementById("confirmPassword").value;

    if(confirmPass === ""){
        document.getElementById("confirmError").innerHTML = "Please confirm password";
        return false;
    }
    else if(pass !== confirmPass){
        document.getElementById("confirmError").innerHTML = "Passwords do not match";
        return false;
    }
    else{
        document.getElementById("confirmError").innerHTML = "";
        return true;
    }
}

// ================= DOB VALIDATION (18+) =================
function checkDOB(){
    var dob = document.getElementById("dob").value;

    if(dob === ""){
        document.getElementById("dobError").innerHTML = "Please select date";
        return false;
    }

    var birthYear = new Date(dob).getFullYear();
    var currentYear = new Date().getFullYear();
    var age = currentYear - birthYear;

    if(age < 18){
        document.getElementById("dobError").innerHTML =
        "Age must be at least 18 years";
        return false;
    }
    else{
        document.getElementById("dobError").innerHTML = "";
        return true;
    }
}

// ================= PHONE VALIDATION =================
function checkPhone(){
    var phone = document.getElementById("phone").value;
    var pattern = /^\d{10}$/;

    if(!pattern.test(phone)){
        document.getElementById("phoneError").innerHTML =
        "Enter exactly 10 digits";
        return false;
    }
    else{
        document.getElementById("phoneError").innerHTML = "";
        return true;
    }
}

// ================= FORM SUBMISSION =================
function validateForm(){

    var n  = checkName();
    var e  = checkEmail();
    var p  = checkPassword();
    var c  = checkConfirmPassword();
    var d  = checkDOB();
    var ph = checkPhone();

    if(n && e && p && c && d && ph){
        alert("🎉 Registration Successful!");
        return true;
    }
    else{
        alert("❌ Please correct all errors before registering");
        return false;
    }
}
