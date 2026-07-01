-- ICT Task Manager — Supabase schema
-- Run this entire file in Supabase SQL Editor (one click "Run")

create table if not exists tickets (
  id text primary key,
  date date not null,
  member_name text not null,
  department text not null,
  category text,
  description text,
  priority text default 'Medium',
  start_time text,
  end_time text,
  status text default 'Pending',
  created_at timestamptz default now()
);

create table if not exists staff (
  staff_id text primary key,
  name text not null,
  designation text,
  join_year int,
  passcode text default '',
  access jsonb default '{"equipmentLog": false, "inventory": false, "reports": false}',
  created_at timestamptz default now()
);

create table if not exists labs (
  lab_id text primary key,
  name text not null,
  floor text,
  created_at timestamptz default now()
);

create table if not exists assets (
  asset_id text primary key,
  type text,
  name text,
  location_type text,
  location_name text,
  status text default 'Working',
  cpu text,
  ram text,
  storage text,
  os text,
  notes text,
  created_at timestamptz default now()
);

create table if not exists issues (
  id text primary key,
  item_name text,
  taken_by text,
  department text,
  purpose text,
  handled_by text,
  issue_date date,
  expected_return_date date,
  return_date date,
  created_at timestamptz default now()
);

-- Enable Row Level Security but allow all access via the public anon key.
-- This is fine for an internal department tool behind passcodes in the app.
-- (For stricter security later, replace these policies with auth-based rules.)

alter table tickets enable row level security;
alter table staff enable row level security;
alter table labs enable row level security;
alter table assets enable row level security;
alter table issues enable row level security;

create policy "public access" on tickets for all using (true) with check (true);
create policy "public access" on staff for all using (true) with check (true);
create policy "public access" on labs for all using (true) with check (true);
create policy "public access" on assets for all using (true) with check (true);
create policy "public access" on issues for all using (true) with check (true);

-- Seed initial staff (edit/add more anytime from the Admin Panel)
insert into staff (staff_id, name, designation, join_year) values
  ('ICT-01', 'Nasima Akter', 'Senior ICT Officer', 2019),
  ('ICT-02', 'Surma', 'ICT Officer', 2021),
  ('ICT-03', 'Sumi Akhter', 'ICT Officer', 2020),
  ('ICT-04', 'Mahfuj Hossain', 'ICT Officer', 2022),
  ('ICT-05', 'Sudeb Chandra Das', 'ICT Officer', 2021),
  ('ICT-06', 'S. M Asraful Islam', 'Network Admin', 2019),
  ('ICT-07', 'Sayed Yeasir Arafat', 'ICT Officer', 2023),
  ('ICT-08', 'Jubayer Hossain', 'ICT Support', 2024)
on conflict (staff_id) do nothing;

insert into labs (lab_id, name, floor) values
  ('LAB-01', 'Computer Lab 1', '2nd Floor'),
  ('LAB-02', 'Computer Lab 2', '3rd Floor')
on conflict (lab_id) do nothing;
