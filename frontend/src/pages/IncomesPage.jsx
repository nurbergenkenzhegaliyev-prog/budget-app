import { useEffect, useState } from "react";
import TransactionForm from "../components/TransactionForm.jsx";
import TransactionTable from "../components/TransactionTable.jsx";
import { createIncome, fetchIncomes } from "../services/api.js";

function IncomesPage() {
  const [incomes, setIncomes] = useState([]);

  const loadIncomes = async () => {
    const data = await fetchIncomes();
    setIncomes(data);
  };

  useEffect(() => {
    loadIncomes();
  }, []);

  const handleCreate = async (payload) => {
    await createIncome(payload);
    await loadIncomes();
  };

  return (
    <section>
      <h2 className="page-title">Incomes</h2>
      <div className="row">
        <article className="panel">
          <h3>Add Income</h3>
          <TransactionForm type="income" onSubmit={handleCreate} />
        </article>
        <article className="panel">
          <h3>All Incomes</h3>
          <TransactionTable rows={incomes} type="income" />
        </article>
      </div>
    </section>
  );
}

export default IncomesPage;
