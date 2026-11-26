-- Run ONCE in Supabase -> SQL Editor -> New query -> Run.
-- Uses NEW table names (listings, posts, testimonials, faqs, slides, site_content)
-- so it will not clash with any old "properties" table. Safe to run again.

create table if not exists listings (
  id uuid primary key default gen_random_uuid(),
  name text not null default '', address text not null default '',
  price numeric not null default 0, image text not null default '',
  beds int not null default 0, baths int not null default 0, area int not null default 0,
  description text not null default '', created_at timestamptz not null default now());

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  title text not null default '', tag text not null default '', image text not null default '',
  excerpt text not null default '', content text not null default '',
  author text not null default 'Admin', created_at timestamptz not null default now());

create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  text text not null default '', name text not null default '', status text not null default '',
  image text not null default '', sort_order int not null default 0,
  created_at timestamptz not null default now());

create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null default '', answer text not null default '',
  sort_order int not null default 0, created_at timestamptz not null default now());

create table if not exists slides (
  id uuid primary key default gen_random_uuid(),
  location text not null default '', title text not null default '', image text not null default '',
  stat_beds text not null default '', stat_baths text not null default '',
  stat_feature text not null default '', feature_icon text not null default '/Pool.jpg',
  price numeric not null default 0, sort_order int not null default 0,
  created_at timestamptz not null default now());

-- One row per website section (footer, blog heading, FAQ text ...). Admin -> Site content edits these.
create table if not exists site_content (
  key text primary key, data jsonb not null default '{}');

-- SECURITY: everyone can read, only a logged-in admin can change
do $$ declare t text; begin
  foreach t in array array['listings','posts','testimonials','faqs','slides','site_content'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "read" on %I', t);
    execute format('create policy "read" on %I for select using (true)', t);
    execute format('drop policy if exists "write" on %I', t);
    execute format('create policy "write" on %I for all to authenticated using (true) with check (true)', t);
  end loop;
end $$;

-- IMAGE BUCKET (if "Bucket not found" appears: Storage -> New bucket -> name "images" -> Public ON)
insert into storage.buckets (id, name, public) values ('images','images',true)
on conflict (id) do update set public = true;
drop policy if exists "images read" on storage.objects;
create policy "images read" on storage.objects for select using (bucket_id = 'images');
drop policy if exists "images insert" on storage.objects;
create policy "images insert" on storage.objects for insert to authenticated with check (bucket_id = 'images');
drop policy if exists "images update" on storage.objects;
create policy "images update" on storage.objects for update to authenticated using (bucket_id = 'images');
drop policy if exists "images delete" on storage.objects;
create policy "images delete" on storage.objects for delete to authenticated using (bucket_id = 'images');

-- SAMPLE DATA = your current hard-coded content, so the site looks the same right away
insert into listings (name,address,price,image,beds,baths,area)
select * from (values
 ('Serenity Height Villas','15 S Aurora Ave, Miami',570000,'/Serenity.jpg',4,3,120),
 ('Mountain Retreat Villa','Mysculin, Faroe, IS',630000,'/Mountain1.jpg',2,2,150),
 ('Modern Luxe Villa','20 S Aurora Ave, Miami',1200000,'/ModernLuxury.jpg',1,2,240),
 ('Royal Orchid Villas','12 Emerald Heights, LA',780000,'/RoyalOrchid.jpg',3,4,180),
 ('Grand Vista Villas','25 Skyline Boulevard, SD',710000,'/GrandVista.jpg',3,3,170),
 ('Imperial Pearl Villas','18 Sapphire Bay Road, NS',630000,'/Imperial pear.jpg',4,2,134)
) v(name,address,price,image,beds,baths,area) where not exists (select 1 from listings);

insert into slides (location,title,image,stat_beds,stat_baths,stat_feature,feature_icon,price,sort_order)
select * from (values
 ('Palm Springs, CA',E'Futuristic\nHaven','/image.jpg','4 Bedrooms','4 Bathrooms','Parking Space','/Parking.jpg',4750000,1),
 ('Miami, FL',E'Tropical\nModern Estate','/SecondSlide.jpg','5 Bedrooms','6 Bathrooms','Private Infinity Pool','/Pool.jpg',6850000,2),
 ('Zermatt, Switzerland',E'Alpine Serenity\nEstate','/Third.jpg','5 Bedrooms','4 Bathrooms','Mountain View','/Mountain.jpg',0,3)
) v(location,title,image,stat_beds,stat_baths,stat_feature,feature_icon,price,sort_order)
where not exists (select 1 from slides);

insert into testimonials (text,name,status,image,sort_order)
select * from (values
 ('We found my ideal home in no time! The listings were detailed, the photos were accurate, and the whole process felt seamless. Customer service was top-notch, answering all my questions. I will definitely use this platform again in the future!','Emily & John Smith','Buyer','/Cuple1.jpg',1),
 ('The entire experience was wonderful. We found our dream home, and the process was simple, smooth, and completely stress-free. I would absolutely recommend this platform!','Michael Anderson','Homeowner','/couple2.jpg',2),
 ('Finding the perfect property has never been easier. The team was helpful, professional, and made every step of the journey feel effortless.','Sarah Williams','Buyer','/cuple3.jpg',3)
) v(text,name,status,image,sort_order) where not exists (select 1 from testimonials);

insert into faqs (question,answer,sort_order)
select * from (values
 ('Can I personalize my Homely?','Yes! You can personalize your Homely experience according to your preferences and needs.',1),
 ('How can I find my dream home?','Browse our property listings and use filters to find a home that matches your needs.',2),
 ('Can I schedule a property visit?','Yes! Contact our team to arrange a convenient time to visit your preferred property.',3)
) v(question,answer,sort_order) where not exists (select 1 from faqs);

insert into posts (title,tag,image,excerpt,content,created_at)
select * from (values
 ('Home buying tips','Tips','/Tips.jpg','Simple steps to buy your first home with confidence.',E'Set a realistic budget that includes registration and furnishing.\n\nCheck your credit score early.\n\nVisit the area at different times of day.\n\nVerify every document with a lawyer before paying.','2026-11-14'::timestamptz),
 ('Boost home value','Guides','/Guides.jpg','Small upgrades that make a big difference when you sell.',E'Declutter every room.\n\nGive the walls a fresh neutral coat of paint.\n\nFix small repairs and let in natural light.','2023-10-04'::timestamptz),
 ('Mortgage rates update','Updates','/Updates.jpg','What recent rate changes mean for buyers.',E'Rates change often, so compare offers from several lenders and check the total monthly cost before you decide.','2026-09-21'::timestamptz)
) v(title,tag,image,excerpt,content,created_at) where not exists (select 1 from posts);
