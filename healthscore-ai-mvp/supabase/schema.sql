create type account_phase as enum ('Onboarding','Ongoing');
create type account_status as enum ('Ativo','Cancelado (Churn)');
create table accounts (
 id text primary key,
 name text not null,
 csm text,
 tier text,
 phase account_phase not null default 'Ongoing',
 status account_status not null default 'Ativo',
 mrr numeric(14,2) default 0,
 current_data jsonb not null default '{}'::jsonb,
 score numeric(5,2), projected_score numeric(5,2), health_band text, cluster text,
 churn_reason text, churned_at timestamptz, updated_at timestamptz not null default now()
);
create table account_snapshots (
 id bigint generated always as identity primary key,
 account_id text references accounts(id),
 captured_at timestamptz not null default now(),
 raw_data jsonb not null,
 score numeric(5,2), projected_score numeric(5,2), health_band text, cluster text
);
create table score_models (
 id bigint generated always as identity primary key,
 name text not null,
 phase account_phase not null,
 active boolean default true,
 rules jsonb not null,
 updated_at timestamptz default now()
);
create table alerts (
 id bigint generated always as identity primary key,
 account_id text references accounts(id),
 severity text not null,
 code text not null,
 message text not null,
 status text not null default 'open',
 created_at timestamptz default now(),
 cooldown_until timestamptz
);
create table import_runs (
 id bigint generated always as identity primary key,
 filename text,
 mode text not null default 'upsert',
 rows_received int default 0,
 rows_inserted int default 0,
 rows_updated int default 0,
 rows_failed int default 0,
 created_at timestamptz default now()
);
