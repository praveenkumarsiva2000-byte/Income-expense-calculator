let entries = JSON.parse(localStorage.getItem("entries")) || [];
let editId = null;

const entryForm = document.getElementById("entryForm");
const entryList = document.getElementById("entryList");

const totalIncomeEl = document.getElementById("totalIncome");
const totalExpenseEl = document.getElementById("totalExpense");
const netBalanceEl = document.getElementById("netBalance");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");

/* Save to localStorage */
function saveData() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

/* Calculate summary */
function updateSummary() {
  let income = 0;
  let expense = 0;

  entries.forEach(e => {
    if (e.type === "income") income += e.amount;
    else expense += e.amount;
  });

  totalIncomeEl.textContent = `₹${income}`;
  totalExpenseEl.textContent = `₹${expense}`;
  netBalanceEl.textContent = `₹${income - expense}`;
}

/* Render entries */
function renderEntries(filter = "all") {
  entryList.innerHTML = "";

  entries
    .filter(e => filter === "all" || e.type === filter)
    .forEach(e => {
      const li = document.createElement("li");
      li.className = `entry ${e.type}`;
      li.innerHTML = `
        <span>${e.description} - ₹${e.amount}</span>
        <div class="actions">
          <button onclick="editEntry(${e.id})"><i class="fa fa-pen"></i></button>
          <button onclick="deleteEntry(${e.id})"><i class="fa fa-trash"></i></button>
        </div>
      `;
      entryList.appendChild(li);
    });
}

/* Add / Update */
entryForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = document.querySelector("input[name='type']:checked").value;

  if (!description || amount <= 0) return;

  if (editId) {
    entries = entries.map(item =>
      item.id === editId ? { ...item, description, amount, type } : item
    );
    editId = null;
  } else {
    entries.push({
      id: Date.now(),
      description,
      amount,
      type
    });
  }

  saveData();
  updateSummary();
  renderEntries();
  entryForm.reset();
});

/* Edit */
function editEntry(id) {
  const entry = entries.find(e => e.id === id);
  descriptionInput.value = entry.description;
  amountInput.value = entry.amount;
  document.querySelector(`input[value="${entry.type}"]`).checked = true;
  editId = id;
}

/* Delete */
function deleteEntry(id) {
  entries = entries.filter(e => e.id !== id);
  saveData();
  updateSummary();
  renderEntries();
}

/* Filters */
document.querySelectorAll("input[name='filter']").forEach(radio => {
  radio.addEventListener("change", e => {
    renderEntries(e.target.value);
  });
});

/* Initial load */
updateSummary();
renderEntries();
