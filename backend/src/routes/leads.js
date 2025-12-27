import express from "express";
import fetch from "node-fetch";
import { apiKey } from "../middleware/apiKey.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, phone, email, lead_type, lead_source } = req.body;

    // basic validation
    if (!name || !phone) {
      return res.status(400).json({ error: "name and phone required" });
    }

    // light normalization (n8n does the real work)
    const payload = {
      name: name.trim(),
      phone: phone.replace(/\D/g, ""),
      email: email?.toLowerCase().trim(),
      lead_type: lead_type ?? "general",
      lead_source: lead_source ?? "website",
    };

    const response = await fetch(process.env.N8N_INGEST_WEBHOOK, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.API_KEY, // shared secret
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(text);
    }

    return res.json({ success: true });
  } catch (err) {
    console.error("Lead ingest failed:", err.message);
    return res.status(500).json({ error: "Internal error" });
  }
});

export default router;
