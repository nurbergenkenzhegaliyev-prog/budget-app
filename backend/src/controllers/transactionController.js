import { Transaction } from "../models/Transaction.js";

const getDateParts = (dateValue) => {
  const date = new Date(dateValue);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
  };
};

const sortByPeriod = (a, b) => {
  if (a.year !== b.year) return a.year - b.year;
  return a.month - b.month;
};

export const addIncome = async (req, res) => {
  try {
    const { category, description, amount, date } = req.body;

    const income = await Transaction.create({
      type: "income",
      category,
      description,
      amount,
      date,
    });

    res.status(201).json(income);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const addExpense = async (req, res) => {
  try {
    const { category, description, amount, date } = req.body;

    const expense = await Transaction.create({
      type: "expense",
      category,
      description,
      amount,
      date,
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getIncomes = async (_req, res) => {
  try {
    const incomes = await Transaction.find({ type: "income" }).sort({ date: -1 });
    res.json(incomes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getExpenses = async (_req, res) => {
  try {
    const expenses = await Transaction.find({ type: "expense" }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStats = async (_req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: 1 });

    const overallIncome = transactions
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + item.amount, 0);

    const overallExpense = transactions
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + item.amount, 0);

    const monthlyMap = new Map();

    for (const item of transactions) {
      const { year, month } = getDateParts(item.date);
      const key = `${year}-${String(month).padStart(2, "0")}`;

      if (!monthlyMap.has(key)) {
        monthlyMap.set(key, {
          year,
          month,
          income: 0,
          expense: 0,
        });
      }

      const entry = monthlyMap.get(key);
      if (item.type === "income") entry.income += item.amount;
      if (item.type === "expense") entry.expense += item.amount;
    }

    const monthly = Array.from(monthlyMap.values()).sort(sortByPeriod);

    const averageMonthlyIncome =
      monthly.length > 0
        ? monthly.reduce((sum, item) => sum + item.income, 0) / monthly.length
        : 0;

    const averageMonthlyExpense =
      monthly.length > 0
        ? monthly.reduce((sum, item) => sum + item.expense, 0) / monthly.length
        : 0;

    const yearlyMap = new Map();

    for (const item of monthly) {
      if (!yearlyMap.has(item.year)) {
        yearlyMap.set(item.year, { year: item.year, income: 0, expense: 0 });
      }

      const entry = yearlyMap.get(item.year);
      entry.income += item.income;
      entry.expense += item.expense;
    }

    const yearly = Array.from(yearlyMap.values()).sort((a, b) => a.year - b.year);

    res.json({
      summary: {
        overallIncome,
        overallExpense,
        balance: overallIncome - overallExpense,
        averageMonthlyIncome,
        averageMonthlyExpense,
      },
      charts: {
        monthly,
        yearly,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
