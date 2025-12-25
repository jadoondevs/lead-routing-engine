# Lead Routing & Allocation Engine (n8n + Supabase)

A queue-based lead routing system built using n8n workflows and PostgreSQL.
Designed to ingest, validate, deduplicate, and fairly assign leads to agents
in a concurrency-safe way.

## Overview

This project solves the problem of distributing incoming leads across agents
without duplicates, race conditions, or manual intervention.

The system is implemented entirely using:
- n8n workflows
- PostgreSQL (Supabase)

## Architecture

External System / Website
        ↓
n8n Webhook (Ingest Leads)
        ↓
Normalization & Validation
        ↓
Leads Table (Upsert)
        ↓
Lead Queue
        ↓
Allocator Workflow
        ↓
Agent Assignment

## Workflows

### 1. Ingest Leads
- Receives leads via webhook
- Normalizes phone/email
- Validates required fields
- Upserts into `leads`
- Enqueues into `lead_queue`

### 2. Lead Allocator
- Locks next unprocessed lead
- Selects an active agent
- Assigns lead (round-robin)
- Updates queue status
- Logs assignment

## Key Features

- Idempotent lead ingestion
- Queue-based processing
- Database-level locking
- No double assignment
- Agent fairness
- Fully auditable

## Tech Stack

- n8n
- PostgreSQL (Supabase)
- SQL (locking, allocation logic)

## Notes

This project intentionally focuses on workflow-driven automation.
A backend API can be added later if needed, but is not required for
core functionality.
