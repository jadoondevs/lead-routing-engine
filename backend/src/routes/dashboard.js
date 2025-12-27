import "dotenv/config";
import express from "express";
import { pool } from "../db.js";

const router = express.Router();

router.get("/dashboard", async (req, res) => {
  const { rows } = await pool.query(`
    SELECT
      l.name,
      l.phone,
      l.lead_type,
      l.lead_source,
      l.status,
      a.name AS agent,
      ass.assigned_at
    FROM assignments ass
    JOIN leads l ON l.id = ass.lead_id
    JOIN agents a ON a.id = ass.agent_id
    ORDER BY ass.assigned_at DESC
  `);

  res.json(rows);
});

router.get("/agents", async (req, res) => {
  const { rows } = await pool.query(`
    SELECT
      name,
      email,
      active_leads,
      max_active_leads
    FROM agents
    WHERE active = true
  `);

  res.json(rows);
});

router.get("/logs", async (req, res) => {
  const { rows } = await pool.query(`
    SELECT
      al.created_at,
      al.reason,
      l.phone,
      a.name AS agent
    FROM assignment_log al
    LEFT JOIN leads l ON l.id = al.lead_id
    LEFT JOIN agents a ON a.id = al.agent_id
    ORDER BY al.created_at DESC
    LIMIT 100
  `);

  res.json(rows);
});

export default router;
