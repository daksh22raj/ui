let students = [];
let filteredStudents = [];

// Load JSON data
fetch("students.json")
  .then(res => res.json())
  .then(data => {
    students = data;
    filteredStudents = [...students]; // copy
    renderTable(filteredStudents);
  });

// Render table function
function renderTable(data) {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  data.forEach(student => {
    const row = document.createElement("tr");

    // Full name with image
    const fullNameCell = `
      <td>
        <img src="${student.image}" alt="student"/>
        ${student.first_name} ${student.last_name}
      </td>
    `;

    row.innerHTML = `
      <td>${student.id}</td>
      ${fullNameCell}
      <td>${student.gender}</td>
      <td>${student.class}</td>
      <td>${student.marks}</td>
      <td>${student.passing ? "Passing" : "Failed"}</td>
      <td>${student.email}</td>
    `;

    tbody.appendChild(row);
  });
}

// Search function
function handleSearch() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  filteredStudents = students.filter(s =>
    s.first_name.toLowerCase().includes(query) ||
    s.last_name.toLowerCase().includes(query) ||
    s.email.toLowerCase().includes(query)
  );
  renderTable(filteredStudents);
}

// Sorting functions
function sortAZ() {
  filteredStudents.sort((a, b) =>
    (a.first_name + " " + a.last_name).localeCompare(b.first_name + " " + b.last_name)
  );
  renderTable(filteredStudents);
}

function sortZA() {
  filteredStudents.sort((a, b) =>
    (b.first_name + " " + b.last_name).localeCompare(a.first_name + " " + a.last_name)
  );
  renderTable(filteredStudents);
}

function sortByMarks() {
  filteredStudents.sort((a, b) => a.marks - b.marks);
  renderTable(filteredStudents);
}

function sortByPassing() {
  filteredStudents = students.filter(s => s.passing);
  renderTable(filteredStudents);
}

function sortByClass() {
  filteredStudents.sort((a, b) => a.class - b.class);
  renderTable(filteredStudents);
}

function sortByGender() {
  const males = students.filter(s => s.gender.toLowerCase() === "male");
  const females = students.filter(s => s.gender.toLowerCase() === "female");

  document.getElementById("table-container").innerHTML = `
    <h2>Female Students</h2>
    ${createTable(females)}
    <h2>Male Students</h2>
    ${createTable(males)}
  `;
}

// Helper to create separate tables for gender sorting
function createTable(data) {
  let rows = data.map(s => `
    <tr>
      <td>${s.id}</td>
      <td><img src="${s.image}" alt="student"/> ${s.first_name} ${s.last_name}</td>
      <td>${s.gender}</td>
      <td>${s.class}</td>
      <td>${s.marks}</td>
      <td>${s.passing ? "Passing" : "Failed"}</td>
      <td>${s.email}</td>
    </tr>
  `).join("");

  return `
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Full Name</th>
          <th>Gender</th>
          <th>Class</th>
          <th>Marks</th>
          <th>Passing</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}
