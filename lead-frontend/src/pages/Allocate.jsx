export default function Allocate() {
  const allocate = async () => {
    const res = await fetch("http://localhost:4000/api/allocate", {
      method: "POST",
    });
    const data = await res.json();
    alert(data.message || "Allocation executed");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Lead Allocation</h2>
        <p style={styles.text}>
          Assign the next pending lead using routing rules.
        </p>

        <button style={styles.button} onClick={allocate}>
          Allocate Next Lead
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    background: "var(--panel)",
    border: "1px solid var(--border)",
    borderRadius: 16,
    padding: 32,
    width: 420,
  },
  text: {
    color: "var(--muted)",
    marginBottom: 20,
  },
  button: {
    width: "100%",
    padding: 14,
    borderRadius: 10,
    border: "none",
    background: "var(--accent)",
    color: "#052e16",
    fontWeight: 700,
    cursor: "pointer",
  },
};
