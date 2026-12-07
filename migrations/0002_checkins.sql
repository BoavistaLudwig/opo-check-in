create table if not exists checkins (
  url        text primary key,
  name       text not null,
  handle     text not null,
  role       text not null,
  org        text not null,
  when_label text not null,
  quote      text not null,
  lane       text not null check (lane in ('now', 'past')),
  updated_at timestamptz not null default now()
);

create table if not exists checkin_meta (
  id                  int primary key,
  checkins_updated_at timestamptz not null,
  note                text not null default ''
);

insert into checkin_meta (id, checkins_updated_at, note)
values (1, '2026-11-10T08:54:03+00:00', 'seed')
on conflict (id) do nothing;
