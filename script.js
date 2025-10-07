document.addEventListener("DOMContentLoaded", () => {
  const textBtn = document.getElementById("textBtn");
  const tableBtn = document.getElementById("tableBtn");
  const contentDiv = document.getElementById("content");
  const filterContainer = document.getElementById("filter-container");

  const countrySelect = document.getElementById("countrySelect");
  const statusSelect = document.getElementById("statusSelect");

  // Load text by default
  loadText();

  textBtn.addEventListener("click", () => {
    textBtn.classList.add("active");
    tableBtn.classList.remove("active");
    filterContainer.style.display = "none";
    loadText();
  });

  tableBtn.addEventListener("click", () => {
    tableBtn.classList.add("active");
    textBtn.classList.remove("active");
    filterContainer.style.display = "flex";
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
        const headers = rows[0];
        const data = rows.slice(1);

        // Dynamically populate dropdowns
        const countries = [...new Set(data.map(r => r[0]))].sort(); // Column 0 = Country
        const statuses = [...new Set(data.map(r => r[5]))].sort();  // Column 5 = Status

        // Populate country select
        countrySelect.innerHTML = '<option value="All">All</option>';
        countries.forEach(c => {
          const opt = document.createElement("option");
          opt.value = c;
          opt.textContent = c;
          countrySelect.appendChild(opt);
        });

        // Populate status select
        statusSelect.innerHTML = '<option value="All">All</option>';
        statuses.forEach(s => {
          const opt = document.createElement("option");
          opt.value = s;
          opt.textContent = s;
          statusSelect.appendChild(opt);
        });

        // Render table
        function renderTable(filteredData) {
          let html = "<table><thead><tr>";
          html += headers.map(h => `<th>${h}</th>`).join("");
          html += "</tr></thead><tbody>";
          filteredData.forEach(row => {
            html += "<tr>";
            html += row.map(cell => `<td>${cell}</td>`).join("");
            html += "</tr>";
          });
          html += "</tbody></table>";
          contentDiv.innerHTML = html;
        }

        // Filter function
        function applyFilters() {
          const selectedCountry = countrySelect.value;
          const selectedStatus = statusSelect.value;

          const filtered = data.filter(row => {
            const country = row[0];
            const status = row[5];

            const countryMatch = selectedCountry === "All" || country === selectedCountry;
            const statusMatch = selectedStatus === "All" || status === selectedStatus;

            return countryMatch && statusMatch;
          });

          renderTable(filtered);
        }

        // Initial render
        renderTable(data);

        // Add event listeners
        countrySelect.addEventListener("change", applyFilters);
        statusSelect.addEventListener("change", applyFilters);

      })
      .catch(err => {
        contentDiv.innerHTML = "<p>Error loading table.</p>";
        console.error(err);
      });
  }
});
