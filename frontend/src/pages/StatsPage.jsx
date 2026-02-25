import { useEffect, useMemo, useState } from "react";
import StatsCards from "../components/StatsCards.jsx";
import YearMonthChart from "../components/YearMonthChart.jsx";
import { fetchStats } from "../services/api.js";

function StatsPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      const data = await fetchStats();
      setStats(data);
    };

    load();
  }, []);

  const monthlyChart = useMemo(
    () =>
      (stats?.charts?.monthly || []).map((item) => ({
        ...item,
        period: `${item.year}-${String(item.month).padStart(2, "0")}`,
      })),
    [stats]
  );

  return (
    <section>
      <h2 className="page-title">Main Stats</h2>
      <StatsCards summary={stats?.summary || {}} />
      <YearMonthChart title="Monthly Overview" data={monthlyChart} xKey="period" />
      <YearMonthChart
        title="Yearly Overview"
        data={stats?.charts?.yearly || []}
        xKey="year"
      />
    </section>
  );
}

export default StatsPage;
