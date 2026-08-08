fetch("/students")

.then(response=>response.json())

.then(data=>{


let table="";


data.forEach(student=>{


table += `

<tr>

<td>${student.id}</td>

<td>${student.name}</td>

<td>${student.phonenumber}</td>


</tr>


`;


});


document.getElementById("studentData").innerHTML=table;


});