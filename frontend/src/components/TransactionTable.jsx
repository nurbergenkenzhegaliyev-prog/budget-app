import { currency, shortDate } from "../utils/format.js";

function TransactionTable({ rows, type }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Category</th>
          <th>Description</th>
          <th>{type === "income" ? "Income" : "Expense"}</th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={4}>No records yet.</td>
          </tr>
        ) : (
          rows.map((item) => (
            <tr key={item._id}>
              <td>{shortDate(item.date)}</td>
              <td>{item.category}</td>
              <td>{item.description || "-"}</td>
              <td>{currency(item.amount)}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default TransactionTable;
