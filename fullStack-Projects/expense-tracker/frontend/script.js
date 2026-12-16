const API_URL = "/api/expenses";

// DOM elements
const expenseForm = document.getElementById("expenseForm");
const amountInput = document.getElementById("amount");
const descriptionInput = document.getElementById("description");
const categoryInput = document.getElementById("category");

const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
const expenseCount = document.getElementById("expenseCount");

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

const message = document.getElementById("message");
const emptyMessage = document.getElementById("emptyMessage");

// Application state
let expenses = [];
let editingId = null;
let isBusy = false;

// Pure function to calculate total
function calculateTotal(items) {
    const totalInPaise = items.reduce((total, expense) => {
        return total + Math.round(Number(expense.amount) * 100);
    }, 0);

    return totalInPaise / 100;
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Reusable API request function
async function apiRequest(url, options = {}) {
    const response = await fetch(url, options);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Something went wrong"
        );
    }

    return data;
}

// Display messages
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

// Disable actions while a request is running
function setBusy(value) {
    isBusy = value;

    submitBtn.disabled = value;
    cancelBtn.disabled = value;

    amountInput.disabled = value;
    descriptionInput.disabled = value;
    categoryInput.disabled = value;

    expenseList.querySelectorAll("button").forEach(button => {
        button.disabled = value;
    });
}

// Fetch all expenses
async function loadExpenses() {
    expenses = await apiRequest(API_URL);

    renderExpenses();
}

// Render expenses on screen
function renderExpenses() {
    expenseList.replaceChildren();

    totalAmount.textContent = formatCurrency(
        calculateTotal(expenses)
    );

    expenseCount.textContent =
        `${expenses.length} expense${expenses.length === 1 ? "" : "s"}`;

    emptyMessage.hidden = expenses.length > 0;
    emptyMessage.textContent = "No expenses added yet.";

    expenses.forEach(expense => {

        const li = document.createElement("li");
        li.className = "expense-item";

        const details = document.createElement("div");
        details.className = "expense-details";

        const description = document.createElement("h3");
        description.textContent = expense.description;

        const category = document.createElement("p");
        category.textContent = expense.category;

        details.append(description, category);

        const amount = document.createElement("span");
        amount.className = "expense-amount";
        amount.textContent = formatCurrency(expense.amount);

        const actions = document.createElement("div");
        actions.className = "expense-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.disabled = isBusy;

        editBtn.addEventListener("click", () => {
            editExpense(expense.id);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.disabled = isBusy;

        deleteBtn.addEventListener("click", () => {
            deleteExpense(expense.id);
        });

        actions.append(editBtn, deleteBtn);

        li.append(details, amount, actions);

        expenseList.appendChild(li);
    });
}

// Create or update expense
expenseForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isBusy) return;

    const expense = {
        amount: amountInput.value,
        description: descriptionInput.value.trim(),
        category: categoryInput.value
    };

    const isEditing = editingId !== null;

    const url = isEditing
        ? `${API_URL}/${editingId}`
        : API_URL;

    const method = isEditing ? "PUT" : "POST";

    setBusy(true);

    try {
        const savedExpense = await apiRequest(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expense)
        });

        if (isEditing) {
            expenses = expenses.map(item =>
                item.id === savedExpense.id
                    ? savedExpense
                    : item
            );
        } else {
            expenses.unshift(savedExpense);
        }

        resetForm();
        renderExpenses();

        showMessage(
            isEditing
                ? "Expense updated successfully!"
                : "Expense added successfully!",
            "success"
        );

    } catch (error) {
        showMessage(error.message, "error");

    } finally {
        setBusy(false);
    }
});

// Fill the form for editing
function editExpense(id) {
    if (isBusy) return;

    const expense = expenses.find(item => item.id === id);

    if (!expense) return;

    editingId = id;

    amountInput.value = expense.amount;
    descriptionInput.value = expense.description;
    categoryInput.value = expense.category;

    formTitle.textContent = "Edit Expense";
    submitBtn.textContent = "Update Expense";

    cancelBtn.hidden = false;

    showMessage("", "");

    amountInput.focus();
}

// Delete an expense
async function deleteExpense(id) {
    if (isBusy) return;

    const confirmed = window.confirm(
        "Are you sure you want to delete this expense?"
    );

    if (!confirmed) return;

    setBusy(true);

    try {
        await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        expenses = expenses.filter(expense => {
            return expense.id !== id;
        });

        if (editingId === id) {
            resetForm();
        }

        renderExpenses();

        showMessage(
            "Expense deleted successfully!",
            "success"
        );

    } catch (error) {
        showMessage(error.message, "error");

    } finally {
        setBusy(false);
    }
}

// Reset form
function resetForm() {
    editingId = null;

    expenseForm.reset();

    formTitle.textContent = "Add Expense";
    submitBtn.textContent = "Add Expense";

    cancelBtn.hidden = true;
}

// Cancel editing
cancelBtn.addEventListener("click", () => {
    resetForm();
    showMessage("", "");
});

// Load expenses when page opens
async function initialize() {
    setBusy(true);

    try {
        await loadExpenses();

    } catch (error) {
        emptyMessage.textContent = "Unable to load expenses.";

        showMessage(error.message, "error");

    } finally {
        setBusy(false);
    }
}

initialize();