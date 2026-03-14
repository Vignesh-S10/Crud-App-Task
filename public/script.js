let editId = null;

async function fetchStudents(){

const res = await fetch("/students");
const data = await res.json();

let html = "";

data.forEach(student => {

html += `
<tr>
<td>${student.name}</td>
<td>${student.id}</td>
<td>${student.city}</td>

<td>
<button class="editBtn" onclick="editStudent('${student._id}','${student.name}','${student.id}','${student.city}')">
Edit
</button>
</td>

<td>
<button class="deleteBtn" onclick="deleteStudent('${student._id}')">
Delete
</button>
</td>

</tr>
`;

});

document.getElementById("tableBody").innerHTML = html;

}

fetchStudents();


async function addStudent(){

const name = document.getElementById("name").value;
const id = document.getElementById("sid").value;
const city = document.getElementById("city").value;

if(editId){

await fetch(`/students/${editId}`,{
method:"PUT",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,id,city})
});

editId=null;

}else{

await fetch("/students",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,id,city})
});

}

document.getElementById("name").value="";
document.getElementById("sid").value="";
document.getElementById("city").value="";

fetchStudents();

}


function editStudent(_id,name,id,city){

document.getElementById("name").value=name;
document.getElementById("sid").value=id;
document.getElementById("city").value=city;

editId=_id;

}


async function deleteStudent(id){

await fetch(`/students/${id}`,{
method:"DELETE"
});

fetchStudents();

}