create table public.agents (
  id uuid not null default gen_random_uuid (),
  name text not null,
  email text not null,
  whatsapp text not null,
  skills text[] not null,
  max_active_leads integer not null,
  max_leads_per_day integer not null default 5,
  active boolean not null default true,
  constraint agents_pkey primary key (id)
) TABLESPACE pg_default;


create table public.leads (
  id uuid not null default gen_random_uuid (),
  phone text not null,
  name text not null,
  lead_type text not null,
  lead_source text not null,
  email text null,
  other_info jsonb null,
  first_seen_at timestamp with time zone not null default now(),
  last_seen_at timestamp with time zone not null default now(),
  constraint leads_pkey primary key (id),
  constraint leads_phone_key unique (phone)
) TABLESPACE pg_default;


create table public.lead_queue (
  lead_id uuid not null,
  status text not null default 'pending'::text,
  enqueued_at timestamp with time zone null default now(),
  constraint lead_queue_pkey primary key (lead_id),
  constraint lead_queue_lead_id_fkey foreign KEY (lead_id) references leads (id)
) TABLESPACE pg_default;


create table public.assignments (
  id uuid not null default gen_random_uuid (),
  lead_id uuid not null,
  agent_id uuid not null,
  assigned_at timestamp with time zone not null default now(),
  routing_version integer not null,
  constraint assignments_pkey primary key (id),
  constraint assignments_lead_id_key unique (lead_id),
  constraint assignments_agent_id_fkey foreign KEY (agent_id) references agents (id),
  constraint assignments_lead_id_fkey foreign KEY (lead_id) references leads (id)
) TABLESPACE pg_default;


create table public.assignment_log (
  id bigserial not null,
  lead_id uuid null,
  agent_id uuid null,
  routing_version integer null,
  reason jsonb null,
  created_at timestamp with time zone null default now(),
  constraint assignment_log_pkey primary key (id)
) TABLESPACE pg_default;