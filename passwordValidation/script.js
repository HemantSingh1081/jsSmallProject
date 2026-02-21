function showhide(){
    //let password = document.getElementById("password");
    //  var pattern = /^([a-z])[A-Z]0-9]{8,}$/;
    //  if(pattern.test(password)){
    //     alert("Password is valid");

    //  }
    //  else{
    //     alert("Password is invalid");
    //  }
     let password = document.getElementById("password");
     if(password.type === "password"){
        password.type = "text";
        password.textContent = "Hide";
     }
     else {
        password.type = "password";
        password.textContent = "Show";
     }
}