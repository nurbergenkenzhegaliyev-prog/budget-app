import { useEffect, useState } from "react";
import TransactionForm from "../components/TransactionForm.jsx";
import TransactionTable from "../components/TransactionTable.jsx";
import { createExpense, fetchExpenses } from "../services/api.js";

function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);

  const loadExpenses = async () => {
    const data = await fetchExpenses();
    setExpenses(data);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleCreate = async (payload) => {
    await createExpense(payload);
    await loadExpenses();
  };

  return (
    <section>
      <h2 className="page-title">Expenses</h2>
      <div className="row">
        <article className="panel">
          <h3>Add Expense</h3>
          <TransactionForm type="expense" onSubmit={handleCreate} />
        </article>
        <article className="panel">
          <h3>All Expenses</h3>
          <TransactionTable rows={expenses} type="expense" />
        </article>
      </div>
    </section>
  );
}

export default ExpensesPage;
