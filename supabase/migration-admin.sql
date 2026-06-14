-- PTMarket — права админа на модерацию. Выполнить в Supabase → SQL Editor → Run.
-- Админ (по email) может редактировать и удалять любые объявления и фото.

drop policy if exists "mods_update_own" on public.mods;
drop policy if exists "mods_delete_own" on public.mods;

create policy "mods_update_own_or_admin" on public.mods for update
  using (auth.uid() = seller_id or (auth.jwt() ->> 'email') = 'kotetwink@gmail.com');

create policy "mods_delete_own_or_admin" on public.mods for delete
  using (auth.uid() = seller_id or (auth.jwt() ->> 'email') = 'kotetwink@gmail.com');

-- Удаление чужих фото из бакета для админа
drop policy if exists "mod_photos_owner_delete" on storage.objects;

create policy "mod_photos_owner_or_admin_delete" on storage.objects for delete to authenticated
  using (
    bucket_id = 'mod-photos'
    and (owner = auth.uid() or (auth.jwt() ->> 'email') = 'kotetwink@gmail.com')
  );
