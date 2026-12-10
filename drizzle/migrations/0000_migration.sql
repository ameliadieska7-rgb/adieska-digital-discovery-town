create type public.app_role as enum ('admin','user');
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade not null, role app_role not null, unique(user_id, role));
grant select on public.user_roles to authenticated; grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));
create or replace function public.has_role(_user_id uuid, _role app_role) returns boolean language sql stable security definer set search_path = public as $$ select exists (select 1 from public.user_roles where user_id=_user_id and role=_role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

-- first account ever created becomes admin
create or replace function public.handle_first_admin() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.user_roles where role='admin') then
    insert into public.user_roles(user_id, role) values (new.id, 'admin');
  end if;
  return new;
end $$;
create trigger on_auth_user_created_admin after insert on auth.users for each row execute function public.handle_first_admin();

create table public.categories (id uuid primary key default gen_random_uuid(), name text not null, scope text not null default 'shop', created_at timestamptz not null default now(), unique(name, scope));

create table public.products (id uuid primary key default gen_random_uuid(), name text not null, checkout_url text not null, price numeric not null default 0, cover_url text not null, category_id uuid references public.categories(id) on delete set null, description text, target_age text, is_free boolean not null default false, is_best_seller boolean not null default false, is_new boolean not null default false, is_featured boolean not null default false, published boolean not null default true, created_at timestamptz not null default now());
create table public.digital_tools (id uuid primary key default gen_random_uuid(), name text not null, website_url text not null, cover_url text, description text, category_id uuid references public.categories(id) on delete set null, pricing text, affiliate_url text, published boolean not null default true, sort_order int not null default 0, created_at timestamptz not null default now());
create table public.affiliate_products (id uuid primary key default gen_random_uuid(), name text not null, affiliate_url text not null, price numeric not null default 0, cover_url text not null, category_id uuid references public.categories(id) on delete set null, description text, badge text, published boolean not null default true, created_at timestamptz not null default now());
create table public.ebooks (id uuid primary key default gen_random_uuid(), name text not null, checkout_url text not null, price numeric not null default 0, cover_url text not null, category_id uuid references public.categories(id) on delete set null, description text, is_free boolean not null default false, published boolean not null default true, created_at timestamptz not null default now());
create table public.blog_posts (id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique, cover_url text, category_id uuid references public.categories(id) on delete set null, excerpt text, content text not null default '', published_at date not null default current_date, status text not null default 'draft', created_at timestamptz not null default now());
create table public.site_settings (id int primary key default 1 check (id=1), site_title text not null default 'Adieska Digital Town', tagline text not null default 'A Little Town, A Big World of Creativity.', hero_description text, contact_email text, instagram_url text, tiktok_url text, threads_url text, updated_at timestamptz not null default now());
insert into public.site_settings(id) values (1);

create index on public.products(category_id); create index on public.digital_tools(category_id); create index on public.affiliate_products(category_id); create index on public.ebooks(category_id); create index on public.blog_posts(category_id);

do $$ declare t text; begin
  foreach t in array array['categories','products','digital_tools','affiliate_products','ebooks','blog_posts','site_settings'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('grant select on public.%I to anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
    execute format('create policy "admin insert" on public.%I for insert to authenticated with check ((select public.has_role((select auth.uid()), ''admin'')))', t);
    execute format('create policy "admin update" on public.%I for update to authenticated using ((select public.has_role((select auth.uid()), ''admin'')))', t);
    execute format('create policy "admin delete" on public.%I for delete to authenticated using ((select public.has_role((select auth.uid()), ''admin'')))', t);
  end loop;
end $$;
-- public read
create policy "anon read" on public.categories for select to anon using (true);
create policy "auth read" on public.categories for select to authenticated using (true);
create policy "anon read" on public.site_settings for select to anon using (true);
create policy "auth read" on public.site_settings for select to authenticated using (true);
create policy "anon read" on public.products for select to anon using (published);
create policy "auth read" on public.products for select to authenticated using (published or (select public.has_role((select auth.uid()), 'admin')));
create policy "anon read" on public.digital_tools for select to anon using (published);
create policy "auth read" on public.digital_tools for select to authenticated using (published or (select public.has_role((select auth.uid()), 'admin')));
create policy "anon read" on public.affiliate_products for select to anon using (published);
create policy "auth read" on public.affiliate_products for select to authenticated using (published or (select public.has_role((select auth.uid()), 'admin')));
create policy "anon read" on public.ebooks for select to anon using (published);
create policy "auth read" on public.ebooks for select to authenticated using (published or (select public.has_role((select auth.uid()), 'admin')));
create policy "anon read" on public.blog_posts for select to anon using (status='published');
create policy "auth read" on public.blog_posts for select to authenticated using (status='published' or (select public.has_role((select auth.uid()), 'admin')));

insert into public.categories(name, scope) values
('Worksheet','shop'),('Ebook','shop'),('Printable','shop'),('Template','shop'),('Educational Games','shop'),('Activity Packs','shop'),('Learning Materials','shop'),
('AI Tools','tools'),('Website Builder','tools'),('Design Tools','tools'),('Video Editing','tools'),('Photo Editing','tools'),('Productivity Tools','tools'),('Creator Tools','tools'),('Learning Apps','tools'),
('Educational Products','affiliate'),('Learning Toys','affiliate'),('School Supplies','affiliate'),('Books','affiliate'),('Creative Supplies','affiliate'),('Parenting Products','affiliate'),('Digital Products','affiliate'),('Home & Lifestyle','affiliate'),
('Ebook Pendidikan Anak','ebook'),('Ebook Aktivitas Kreatif','ebook'),('Ebook Parenting','ebook'),('Ebook Panduan Belajar','ebook'),('Printable Ebook','ebook'),
('Tips Parenting','blog'),('Positive Parenting','blog'),('Pendidikan Anak','blog'),('Tips Mendampingi Belajar','blog'),('Aktivitas Keluarga','blog'),('Inspirasi Pola Asuh','blog'),('Family Learning','blog');