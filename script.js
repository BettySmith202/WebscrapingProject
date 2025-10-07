document.addEventListener("DOMContentLoaded", () => {
  const textBtn = document.getElementById("textBtn");
  const tableBtn = document.getElementById("tableBtn");
  const contentDiv = document.getElementById("content");

  // Load text by default
  loadText();

  textBtn.addEventListener("click", () => {
    textBtn.classList.add("active");
    tableBtn.classList.remove("active");
    loadText();
  });

  tableBtn.addEventListener("click", () => {
    tableBtn.classList.add("active");
    textBtn.classList.remove("active");
    loadTable();
  });

  function loadText() {
    fetch("text.txt")
      .then(res => res.text())
      .then(data => {
        contentDiv.innerHTML = `<div class="text-content"><p>${data.replace(/\n/g, "</p><p>")}</p></div>`;
      })
      .catch(err => {
        contentDiv.innerHTML = "<p>Error loading text.</p>";
        console.error(err);
      });
  }

  function loadTable() {
    fetch("darksky_table_0.csv")
      .then(res => res.text())
      .then(csv => {
        const rows = csv.trim().split("\n").map(row => row.split(","));
        let html = "<table><thead><tr>";
        html += rows[0].map(h => `<th>${h}</th>`).join("");
        html += "</tr></thead><tbody>";
        for (let i = 1; i < rows.length; i++) {
          html += "<tr>";
          html += rows[i].map(cell => `<td>${cell}</td>`).join("");
          html += "</tr>";
        }
        html += "</tbody></table>";
        contentDiv.innerHTML = html;
      })
      .catch(err => {
        contentDiv.innerHTML = "<p>Error loading table.</p>";
        console.error(err);
      });
  }
});
