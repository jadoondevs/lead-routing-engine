import { useEffect, useState } from "react";

export default function Dashboard() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/dashboard")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load dashboard");
        return res.json();
      })
      .then(setRows)
      .catch(console.error);
  }, []);

  return (
    <div style={styles.page}>
      <h2>Assignment Dashboard</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Lead</th>
            <th>Phone</th>
            <th>Type</th>
            <th>Agent</th>
            <th>Assigned</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.name}</td>
              <td>{r.phone}</td>
              <td>{r.lead_type}</td>
              <td>{r.agent || "-"}</td>
              <td>{new Date(r.assigned_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
const styles = {
  page: {
    padding: 40,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 20,
    background: "var(--panel)",
    borderRadius: 12,
    overflow: "hidden",
  },
};
