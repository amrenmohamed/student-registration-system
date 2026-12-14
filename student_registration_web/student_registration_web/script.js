const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");
const message = document.getElementById("message");
const search = document.getElementById("search");
let students = JSON.parse(localStorage.getItem("students") || "[]");

function save() { localStorage.setItem("students", JSON.stringify(students)); }
function render() {
  const term = search.value.toLowerCase();
  list.innerHTML = "";
  students.filter(s => [s.name,s.id,s.className].some(v => v.toLowerCase().includes(term)))
    .forEach(s => {
      const row = document.createElement("tr");
      [s.name,s.id,s.className].forEach(value => {
        const cell = document.createElement("td"); cell.textContent = value; row.appendChild(cell);
      });
      const action = document.createElement("td");
      const button = document.createElement("button");
      button.textContent = "Delete"; button.className = "delete";
      button.addEventListener("click", () => {
        students = students.filter(item => item.id !== s.id);
        save(); render(); message.textContent = "Student deleted.";
      });
      action.appendChild(button); row.appendChild(action); list.appendChild(row);
    });
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const student = {
    name: document.getElementById("name").value.trim(),
    id: document.getElementById("studentId").value.trim(),
    className: document.getElementById("studentClass").value.trim()
  };
  if (students.some(s => s.id.toLowerCase() === student.id.toLowerCase())) {
    message.textContent = "That Student ID already exists."; return;
  }
  students.push(student); save(); render(); form.reset();
  message.textContent = "Student added successfully.";
});
search.addEventListener("input", render);
document.getElementById("clearAll").addEventListener("click", () => {
  if (confirm("Delete every student?")) { students = []; save(); render(); message.textContent = "All students deleted."; }
});
render();
