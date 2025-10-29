-- Run this in your Supabase SQL editor to create the Expense Tracker schema

-- Clean up old demo tables (optional)
drop table if exists enrollments cascade;
drop table if exists students cascade;
drop table if exists courses cascade;

-- Categories for expenses
create table if not exists categories (
  id bigserial primary key,
  name text not null unique,
  color text default '#2563eb',
  created_at timestamptz not null default now()
);

-- Expenses table
create table if not exists expenses (
  id bigserial primary key,
  title text not null,
  amount numeric(12,2) not null check (amount >= 0),
  spent_at date not null,
  category_id bigint references categories(id) on delete set null,
  notes text,
  created_at timestamptz not null default now()
);

-- Helpful indexes
create index if not exists idx_expenses_spent_at on expenses(spent_at);
create index if not exists idx_expenses_category on expenses(category_id);
