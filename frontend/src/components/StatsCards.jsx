import { currency } from "../utils/format.js";

function StatsCards({ summary }) {
  const cards = [
    { label: "Overall Income", value: summary?.overallIncome || 0 },
    { label: "Overall Expense", value: summary?.overallExpense || 0 },
    { label: "Balance", value: summary?.balance || 0 },
    {
      label: "Avg Monthly Income",
      value: summary?.averageMonthlyIncome || 0,
    },
    {
      label: "Avg Monthly Expense",
      value: summary?.averageMonthlyExpense || 0,
    },
  ];

  return (
    <section className="card-grid">
      {cards.map((card) => (
        <article key={card.label} className="card">
          <p className="card-label">{card.label}</p>
          <p className="card-value">{currency(card.value)}</p>
        </article>
      ))}
    </section>
  );
}

export default StatsCards;
