create table if not exists events (
  url        text primary key,
  name       text not null,
  starts_at  timestamptz not null,
  place      text not null,
  city       text not null check (city in ('Porto', 'Gaia', 'Matosinhos')),
  price      text not null,
  note       text not null,
  updated_at timestamptz not null default now()
);
