const contentGrid = document.getElementById("contentGrid");
const searchInput = document.getElementById("searchInput");
const subjectFilter = document.getElementById("subjectFilter");
const tabBtns = document.querySelectorAll(".tab-btn");

let currentType = "all";

function renderCards() {
  const searchText = searchInput.value.toLowerCase();
  const selectedSubject = subjectFilter.value;

  const filtered = studyMaterials.filter((item) => {
    const matchesType = currentType === "all" || item.type === currentType;
    const matchesSubject = selectedSubject === "all" || item.subject === selectedSubject;
    const matchesSearch =
      item.title.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText) ||
      item.subject.toLowerCase().includes(searchText);

    return matchesType && matchesSubject && matchesSearch;
  });

  if (filtered.length === 0) {
    contentGrid.innerHTML = `<p style="color:#94a3b8; text-align:center; grid-column:1/-1;">Koi result nahi mila.</p>`;
    return;
  }

  contentGrid.innerHTML = filtered
    .map(
      (item) => `
      <div class="card">
        <div>
          <span class="badge ${item.type}">${item.type} • ${item.subject}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
        <a href="${item.link}" target="_blank" rel="noopener" class="btn-open">Open PDF / View</a>
      </div>
    `
    )
    .join("");
}

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentType = btn.dataset.type;
    renderCards();
  });
});

searchInput.addEventListener("input", renderCards);
subjectFilter.addEventListener("change", renderCards);

// Initial load
renderCards();
