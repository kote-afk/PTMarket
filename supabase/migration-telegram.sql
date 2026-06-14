-- PTMarket — миграция: контакт продавца + чистка полей. Выполнить в Supabase → SQL Editor → Run.

-- Контакт продавца (телеграм), привязанный к объявлению
alter table public.mods add column if not exists telegram text;

-- Материал больше не обязателен (убран из формы)
alter table public.mods alter column material drop not null;

-- Демо-объявления: длина переводится из мм в см (только старые значения > 50)
update public.mods set length = round(length / 10.0) where seller_id is null and length > 50;
