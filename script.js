const form = document.getElementById("admissionForm");


form.addEventListener("submit",function(event){


let name=document.getElementById("studentName").value;

let phone=document.getElementById("phone").value;


if(name==""){

alert("Enter Name");

event.preventDefault();

}


if(phone.length!=10){

alert("Enter 10 digit phone number");

event.preventDefault();

}


});