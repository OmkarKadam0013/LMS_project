import { useEffect, useState } from "react";
import { getAnalytics } from "../../api/admin.api";

const Analytics = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getAnalytics().then(setStats).catch(() => {});
  }, []);

  if (!stats) return null;

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6">
        Platform Analytics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Stat label="Total Users" value={stats.users} />
        <Stat label="Total Courses" value={stats.courses} />
        <Stat label="Certificates Issued" value={stats.certificates} />
      </div>
    </div>
  );
};

const Stat = ({ label, value }) => (
  <div className="rounded-xl bg-slate-50 p-6 text-center">
    <p className="text-4xl font-bold text-blue-600">
      {value}
    </p>
    <p className="mt-2 text-gray-600 font-medium">
      {label}
    </p>
  </div>
);

export default Analytics;
