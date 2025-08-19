function validateData(){
    var user= document.getElementById("name").value;
    var email= document.getElementById("email").value;
    var pass= document.getElementById("pass").value;
    var confirm= document.getElementById("confirm").value;
    var result= document.getElementById("result");
    var submit= document.getElementById("submit");

    result.setAttribute("class" , "alert alert-danger text-center");
    submit.setAttribute("class" , "btn btn-danger btn-block");

    if(user=="" && email=="" && pass=="" && confirm==""){
        result.innerHTML="Enter Valid Data";
        return false;
    }
    else if(user.length<5 || user.length>15){
        result.innerHTML="Enter 5-15 Character in name";
        return false;
    }
    else if(email.indexOf("@",2) == -1 || email.indexOf(".com")== -1){
        result.innerHTML="Enter Valid Email";
        return false;
    }
    else if(pass.length<8){
        result.innerHTML="Enter Strong Password";
        return false;
    }
    else if(confirm!= pass){
        result.innerHTML="Matched Password";
        return false;
    }
    else{
        return true;
    }
}