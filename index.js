document.getElementById("addRow").addEventListener("click", function () {
  const name = document.getElementById("courseName").value.trim();
  if (!name) {
    alert("Please enter a course name.");
    return;
  }

  const days = [
    document.getElementById("mon").checked,
    document.getElementById("tue").checked,
    document.getElementById("wed").checked,
    document.getElementById("thu").checked,
    document.getElementById("fri").checked
  ];

  const tbody = document.querySelector("#timetable tbody");
  const row = document.createElement("tr");

  const courseCell = document.createElement("td");
  courseCell.textContent = name;
  row.appendChild(courseCell);

  days.forEach(day => {
    const td = document.createElement("td");
    td.innerHTML = day ? "✅" : "❌";
    td.className = day ? "check" : "cross";
    row.appendChild(td);
  });

  tbody.appendChild(row);
});

document.getElementById("clear").addEventListener("click", function () {
  document.getElementById("courseName").value = "";
  ["mon", "tue", "wed", "thu", "fri"].forEach(id => {
    document.getElementById(id).checked = false;
  });
});
