import axios from "axios";

const client = axios.create({
  baseURL: "/api",
});

export const fetchStats = async () => {
  const { data } = await client.get("/stats");
  return data;
};

export const fetchExpenses = async () => {
  const { data } = await client.get("/expenses");
  return data;
};

export const fetchIncomes = async () => {
  const { data } = await client.get("/incomes");
  return data;
};

export const createExpense = async (payload) => {
  const { data } = await client.post("/expenses", payload);
  return data;
};

export const createIncome = async (payload) => {
  const { data } = await client.post("/incomes", payload);
  return data;
};
