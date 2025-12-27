export default function Home() {
  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Lead Routing System</h1>
      <p style={styles.subtitle}>
        Centralized intake, deterministic allocation, full audit trail
      </p>

      <div style={styles.grid}>
        <a href="/submit" style={styles.card}>
          <h3>Submit Lead</h3>
          <p>Add new leads into the system</p>
        </a>

        <a href="/allocate" style={styles.card}>
          <h3>Allocate Leads</h3>
          <p>Run allocation engine</p>
        </a>

        <a href="/dashboard" style={styles.card}>
          <h3>Dashboard</h3>
          <p>View assignments & status</p>
        </a>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
  },
  title: {
    fontSize: 42,
    fontWeight: 800,
    marginBottom: 10,
  },
  subtitle: {
    color: "var(--muted)",
    marginBottom: 40,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 20,
    width: "100%",
    maxWidth: 700,
  },
  card: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 14,
    padding: 24,
    transition: "all 0.2s ease",
  },
};
