const form = document.getElementById("studentForm");

if(form){
form.addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("name").value;
let sid = document.getElementById("sid").value;
let course = document.getElementById("course").value;
let status = document.getElementById("status").value;

let table = document.getElementById("studentTable");

let row = table.insertRow();

row.innerHTML = `
<td>${name}</td>
<td>${sid}</td>
<td>${course}</td>
<td>${status}</td>
<td><button onclick="deleteRow(this)">Delete</button></td>
`;

updateCount();
form.reset();
});
}

function deleteRow(btn){
btn.parentElement.parentElement.remove();
updateCount();
}

function updateCount(){
let rows = document.querySelectorAll("#studentTable tr");
document.getElementById("totalStudents").innerText = rows.length;

let active = 0;

rows.forEach(row=>{
if(row.cells[3].innerText === "Active"){
active++;
}
});

document.getElementById("activeStudents").innerText = active;
}

function markAttendance(){
document.getElementById("attendanceMsg").innerText =
"Attendance Marked Successfully!";
}