let eyeicon = document.getElementById("eyeicon");
let password = document.getElementById("password");

eyeicon.onclick = function() {
    if(password.type == "password"){
        password.type = "text";
        eyeicon.src = "eye-solid-full.svg";
       
    }else{
        password.type = "password";
        eyeicon.src = "eye-slash-solid-full.svg";
    }
}