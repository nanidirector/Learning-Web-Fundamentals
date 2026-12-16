const Expense = require("../models/expense");

const categories = [
    "Food",
    "Transport",
    "Shopping",
    "Entertainment",
    "Bills",
    "Other"
];

// Validate expense data
function validateExpense(data = {}) {
    const { amount, description, category } = data;

    if (
        !["number", "string"].includes(typeof amount) ||
        !Number.isFinite(Number(amount)) ||
        Number(amount) <= 0 ||
        Number(amount) > 99999999.99 ||
        !/^\d+(\.\d{1,2})?$/.test(String(amount))
    ) {
        return "Enter a valid positive amount with up to two decimal places";
    }

    if (
        typeof description !== "string" ||
        !description.trim() ||
        description.trim().length > 255
    ) {
        return "Description must contain 1 to 255 characters";
    }

    if (!categories.includes(category)) {
        return "Please select a valid category";
    }

    return null;
}

// Validate expense ID
function isValidId(id) {
    return (
        /^\d+$/.test(id) &&
        Number.isSafeInteger(Number(id)) &&
        Number(id) > 0
    );
}

// CREATE EXPENSE
// POST /api/expenses
exports.createExpense = async (req, res, next) => {
    try {
        const error = validateExpense(req.body);

        if (error) {
            return res.status(400).json({
                message: error
            });
        }

        const { amount, description, category } = req.body;

        const expense = await Expense.create({
            amount,
            description: description.trim(),
            category
        });

        return res.status(201).json(expense);

    } catch (error) {
        next(error);
    }
};

// GET ALL EXPENSES
// GET /api/expenses
exports.getExpenses = async (req, res, next) => {
    try {
        const expenses = await Expense.findAll({
            order: [["id", "DESC"]]
        });

        return res.status(200).json(expenses);

    } catch (error) {
        next(error);
    }
};

// UPDATE EXPENSE
// PUT /api/expenses/:id
exports.updateExpense = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid expense ID"
            });
        }

        const error = validateExpense(req.body);

        if (error) {
            return res.status(400).json({
                message: error
            });
        }

        const expense = await Expense.findByPk(id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        const { amount, description, category } = req.body;

        await expense.update({
            amount,
            description: description.trim(),
            category
        });

        return res.status(200).json(expense);

    } catch (error) {
        next(error);
    }
};

// DELETE EXPENSE
// DELETE /api/expenses/:id
exports.deleteExpense = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid expense ID"
            });
        }

        const deleted = await Expense.destroy({
            where: { id }
        });

        if (!deleted) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        return res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};