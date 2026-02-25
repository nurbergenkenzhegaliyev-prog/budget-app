import { NavLink } from "react-router-dom";

const links = [
  { to: "/stats", label: "Main Stats" },
  { to: "/expenses", label: "Expenses" },
  { to: "/incomes", label: "Incomes" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <h1>Budget App</h1>
      <nav className="nav-list">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
