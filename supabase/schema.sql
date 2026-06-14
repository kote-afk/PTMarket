-- PTMarket — схема объявлений. Выполнить в Supabase → SQL Editor → Run.

-- 1. Таблица объявлений
create table if not exists public.mods (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  seller_id   uuid references auth.users(id) on delete set null, -- null = демо-объявление
  seller      text not null,
  name        text not null,
  type        text not null,
  material    text not null,
  weight      int,
  length      int,
  balance     text,
  coating     text,
  price       int not null,
  status      text not null default 'new', -- new | used | sold
  description text,
  tags        text[] not null default '{}',
  photos      text[] not null default '{}'
);

-- 2. Row Level Security: читать могут все, менять — только владелец
alter table public.mods enable row level security;

create policy "mods_select_all"  on public.mods for select using (true);
create policy "mods_insert_own"  on public.mods for insert with check (auth.uid() = seller_id);
create policy "mods_update_own"  on public.mods for update using (auth.uid() = seller_id);
create policy "mods_delete_own"  on public.mods for delete using (auth.uid() = seller_id);

-- 3. Хранилище фото
insert into storage.buckets (id, name, public)
values ('mod-photos', 'mod-photos', true)
on conflict (id) do nothing;

create policy "mod_photos_public_read"
  on storage.objects for select using (bucket_id = 'mod-photos');
create policy "mod_photos_auth_upload"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'mod-photos');
create policy "mod_photos_owner_delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'mod-photos' and owner = auth.uid());

-- 4. Демо-объявления (seller_id = null, не привязаны к аккаунту)
insert into public.mods (seller, name, type, material, weight, length, balance, coating, price, status, description, tags) values
('spinmaster_ru', 'Comssa Pro Carbon', 'Comssa', 'Карбон', 18, 178, 'Центр', 'Матовое', 1290, 'new', 'Турнирный Comssa из карбона. Отлично лежит в руке и держит баланс на быстрых комбо.', '{карбон,лёгкий,турнирный}'),
('kirill_spins', 'Waterfall Sunset', 'Waterfall', 'Алюминий', 22, 176, 'Хвост', 'Глянцевое', 890, 'used', 'Яркий Waterfall с градиентной заливкой и плавной балансировкой под хвост.', '{водопад,градиент}'),
('modshop', 'BaliSong Shadow', 'BaliSong-style', 'Сталь', 31, 165, 'Центр', 'Анодир.', 1750, 'new', 'Стальной BaliSong-style для трюков с раскрытием. Увесистый и плотный в хвате.', '{бабочка,сталь,тяжёлый}'),
('anton_pen', 'Metal Heavy G4', 'Metal', 'Латунь', 40, 170, 'Хвост', 'Шлифовка', 450, 'used', 'Латунный мод с высоким весом — для мощных бросков и силового спиннинга.', '{металл,тяжёлый}'),
('spinmaster_ru', 'Comssa Lite', 'Comssa', 'Пластик', 12, 175, 'Центр', 'Матовое', 390, 'sold', 'Лёгкий бюджетный Comssa — отличный первый мод для отработки базовых трюков.', '{лёгкий,новичкам}'),
('frost_mods', 'Waterfall Ice', 'Waterfall', 'Алюминий', 20, 177, 'Центр', 'Сатин', 1100, 'new', 'Холодный Waterfall в белом сатине. Сбалансированный и приятный на ощупь.', '{водопад,белый}'),
('modshop', 'Metal Balance X', 'Metal', 'Титан', 28, 172, 'Центр', 'Пескоструй', 2400, 'new', 'Премиальный титановый мод с идеальной центровкой. Лёгкий для своего металла.', '{титан,премиум}'),
('kirill_spins', 'BaliSong Trainer', 'BaliSong-style', 'Алюминий', 24, 168, 'Хвост', 'Анодир.', 650, 'used', 'Тренировочный BaliSong-style без острых граней — безопасно учить раскрытия.', '{бабочка,тренировочный}');
