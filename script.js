const expenseForm = document.getElementById("expense-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const filterCategory = document.getElementById("filter-category");
const expenseList = document.getElementById("expense-list");
const totalElement = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function updateTotal(filteredExpenses = expenses) {
  const total = filteredExpenses.reduce((sum, expense) => {
    return sum + expense.amount;
  }, 0);

  totalElement.textContent = `$${total.toFixed(2)}`;
}

function renderExpenses(filteredExpenses = expenses) {
  expenseList.innerHTML = "";

  if (filteredExpenses.length === 0) {
    expenseList.innerHTML = `
      <p class="empty-message">No expenses found.</p>
    `;

    updateTotal(filteredExpenses);
    return;
  }

  filteredExpenses.forEach((expense) => {
    const li = document.createElement("li");
    li.classList.add("expense-item");

    li.innerHTML = `
      <div class="expense-info">
        <strong>${expense.description}</strong>
        <span class="category">${expense.category}</span>
        <span>$${expense.amount.toFixed(2)}</span>
      </div>

      <button class="delete-btn" onclick="deleteExpense(${expense.id})">
        Delete
      </button>
    `;

    expenseList.appendChild(li);
  });

  updateTotal(filteredExpenses);
}

function addExpense(event) {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (!description || isNaN(amount) || amount <= 0) {
    alert("Please enter a valid description and amount.");
    return;
  }

  const newExpense = {
    id: Date.now(),
    description,
    amount,
    category,
  };

  expenses.push(newExpense);

  saveExpenses();
  renderExpenses();

  expenseForm.reset();
}

function deleteExpense(id) {
  expenses = expenses.filter((expense) => expense.id !== id);

  saveExpenses();
  applyFilter();
}

function applyFilter() {
  const selectedCategory = filterCategory.value;

  if (selectedCategory === "All") {
    renderExpenses(expenses);
    return;
  }

  const filteredExpenses = expenses.filter(
    (expense) => expense.category === selectedCategory
  );

  renderExpenses(filteredExpenses);
}

expenseForm.addEventListener("submit", addExpense);
filterCategory.addEventListener("change", applyFilter);

renderExpenses();