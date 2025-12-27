# Lead Routing & Allocation Engine

_(n8n + Supabase + Node.js + React)_

A queue-based lead routing system designed to **ingest, deduplicate, allocate, and track leads**
in a concurrency-safe and auditable way.

---

## Overview

This project solves the problem of distributing incoming leads across agents
**without duplicates, race conditions, or manual intervention**.

The system is built using:

- Workflow automation (n8n)
- Strong database guarantees (PostgreSQL / Supabase)
- Thin backend APIs (Node.js + Express)
- A minimal React frontend for operations

---

## Architecture

User / Website
->
React Frontend
->
Node.js API (Express)
->
PostgreSQL (Supabase)
->
n8n Workflows
->
Agent Assignment + Logs

---

## System Flow

### Lead Ingestion Flow

Frontend Form
->
POST /api/leads
->
n8n Ingest Workflow
->
Normalize + Validate
->
leads (UPSERT by phone)
->
lead_queue

### Lead Allocation Flow

POST /api/allocate
->
n8n Allocator Workflow
->
Lock next pending lead
->
Pick least-loaded agent
->
assignments
->
assignment_log


---

## Workflows

### 1. Ingest Leads

- Receives leads via webhook / API
- Normalizes phone and email
- Validates required fields
- Deduplicates by phone number
- Upserts into `leads`
- Enqueues into `lead_queue`
- Logs repeat submissions

---

### 2. Lead Allocator

- Locks next unprocessed lead using:
  ```sql
  FOR UPDATE SKIP LOCKED

- Selects an active agent with available capacity

- Assigns leads fairly (least active leads)

- Updates agent load

- Updates lead status

- Logs assignment decisions
---

## API Endpoints
### Submit Lead
```
POST /api/leads
```

#### Request Body
```
{
  "name": "John Doe",
  "phone": "03001234567",
  "email": "john@example.com",
  "lead_type": "general",
  "lead_source": "website"
}
```

#### Response
```
{
  "success": true,
  "id": "lead-uuid"
}
```
---

### Allocate Next Lead
```
POST /api/allocate
```

#### Response
```
{
  "success": true,
  "message": "Lead allocated"
}
```
---

## Dashboard Data
```
GET /api/dashboard
```

### Response
```
[
  {
    "name": "John Doe",
    "phone": "03001234567",
    "lead_type": "general",
    "agent": "Agent A",
    "assigned_at": "2025-01-12T10:30:00Z"
  }
]
```
---


## Database Schema (Core Tables)
- agents — agent capacity and availability

- leads — normalized, deduplicated leads

- lead_queue — processing queue

- assignments — final ownership

- assignment_log — full audit trail

All critical logic is enforced at the database level.
---

## Key Features

- Idempotent lead ingestion

- Phone-based deduplication

- Queue-based processing

- Concurrency-safe allocation

- Fair agent distribution

- Full audit logs

- Frontend + API ready

- Workflow-driven automation
---

## Tech Stack

- Automation: n8n

- Backend: Node.js, Express

- Database: PostgreSQL (Supabase)

- Frontend: React

- SQL: Row-level locking and allocation logic
---

## Notes

This system is intentionally designed with:

- Thin backend

- Strong database logic

- Workflow-driven orchestration

- Minimal but functional frontend

- It is production-safe by design, not demo-grade.
---

## Status

Active Development

Core ingestion, allocation, and dashboard are fully functional.

Planned improvements:

- Skill-based routing

- SLA timers

- Auto-allocation via cron

- Authentication and RBAC

