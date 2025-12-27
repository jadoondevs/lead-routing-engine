import { useState } from "react";

export default function SubmitLead() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    lead_type: "",
    lead_source: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    message: "",
    error: false,
  });

  function validate() {
    if (!form.name.trim()) return "Name is required";
    if (!form.phone.trim()) return "Phone is required";
    if (!/^[0-9+ -]{8,}$/.test(form.phone)) return "Invalid phone number";
    if (!form.email.trim()) return "Email is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Invalid email address";
    if (!form.lead_source.trim()) return "Lead source is required";
    return null;
  }

  async function handleSubmit() {
    const error = validate();
    if (error) {
      setStatus({ loading: false, message: error, error: true });
      return;
    }

    setStatus({ loading: true, message: "Submitting…", error: false });

    try {
      const res = await fetch("http://localhost:4000/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Submission failed");
      }

      setStatus({
        loading: false,
        message: "✅ Lead submitted successfully",
        error: false,
      });

      setForm({
        name: "",
        phone: "",
        email: "",
        lead_type: "",
        lead_source: "",
      });
    } catch (err) {
      setStatus({
        loading: false,
        message: err.message || "Network error",
        error: true,
      });
    }
  }

  return (
    <div className="page">
      <div className="form">
        <h2 className="title">Lead Submission</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="input"
        />

        <input
          type="text"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="input"
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="input"
        />

        <select
          value={form.lead_type}
          onChange={(e) => setForm({ ...form, lead_type: e.target.value })}
          className="select"
        >
          <option value="">Select Lead Type</option>
          <option value="general">General</option>
          <option value="important">Important</option>
          <option value="investor">Investor</option>
        </select>

        <input
          type="text"
          placeholder="Lead Source (website, ad, call)"
          value={form.lead_source}
          onChange={(e) => setForm({ ...form, lead_source: e.target.value })}
          className="input"
        />

        <button
          onClick={handleSubmit}
          disabled={status.loading}
          className="button"
        >
          {status.loading ? "Sending…" : "Submit Lead"}
        </button>

        {status.message && (
          <div className={`status ${status.error ? "error" : "success"}`}>
            {status.message}
          </div>
        )}
      </div>

      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .page {
          min-height: 100vh;
          background: #0b1220;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .form {
          background: #0b1220;
          backdrop-filter: blur(20px);
          padding: 40px;
          border-radius: 20px;
          width: 100%;
          max-width: 450px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .title {
          font-size: 32px;
          font-weight: 800;
          margin-bottom: 30px;
          background: var(--muted);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-align: center;
          letter-spacing: -0.5px;
        }

        .input,
        .select {
          width: 100%;
          padding: 14px 18px;
          margin-bottom: 16px;
          border-radius: 12px;
          border: 2px solid #e5e7eb;
          background: #ffffff;
          color: #1f2937;
          font-size: 15px;
          outline: none;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .input:focus,
        .select:focus {
          border-color: #147a27ff;
          box-shadow: 0 0 0 4px rgba(20, 122, 39, 0.1);
          transform: translateY(-1px);
        }

        .input::placeholder {
          color: #9ca3af;
        }

        .select {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%239ca3af' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 18px center;
          padding-right: 45px;
        }

        .button {
          width: 100%;
          padding: 16px 24px;
          margin-top: 8px;
          border-radius: 12px;
          border: none;
          background: #052e16;
          color: white;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(20, 122, 39, 0.4);
          font-family: inherit;
          letter-spacing: 0.3px;
        }

        .button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(20, 122, 39, 0.5);
        }

        .button:active:not(:disabled) {
          transform: translateY(0);
        }

        .button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .status {
          margin-top: 20px;
          padding: 14px 18px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          text-align: center;
          animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .status.error {
          background: #fee2e2;
          color: #dc2626;
          border: 2px solid #fca5a5;
        }

        .status.success {
          background: #d1fae5;
          color: #059669;
          border: 2px solid #6ee7b7;
        }
      `}</style>
    </div>
  );
}
