window.addEventListener("DOMContentLoaded", () => {
  loadStudents();
});

function loadStudents() {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  let tbody = document.getElementById("student-data-body");
  tbody.innerHTML = ""; // clear old data

  students.forEach((student, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.surname}</td>
      <td>${student.email}</td>
      <td>${student.password}</td>
      <td>${student.mobile}</td>
      <td>${student.college}</td>
      <td>${student.year}</td>
      <td>${student.teamname}</td>
      <td>${student.teammembers}</td>
      <td>${student.participated}</td>
      <td>${student.idea}</td>
      <td>${student.comments}</td>
      <td>${student.date}</td>
      <td><button onclick="deleteStudent(${index})" style="background:red; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;">Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

function deleteStudent(index) {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  // Remove student at the given index
  students.splice(index, 1);
  // Save updated list back to localStorage
  localStorage.setItem("students", JSON.stringify(students));
  // Reload the table
  loadStudents();
}

function showSection(section){
  document.getElementById('section-title').innerHTML=section;
  document.querySelectorAll('.section').forEach(element => {
    element.classList.remove('active');
  });
  document.getElementById(section).classList.add('active');

}
function logout(){
  alert('logging out....')
  window.location.reload();
}