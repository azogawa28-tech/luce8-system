-- 投稿履歴テーブル
create table posts (
  id uuid default gen_random_uuid() primary key,
  business text not null check (business in ('nail', 'kitchen')),
  caption text not null,
  hashtags text not null,
  post_type text not null,
  tags text[] default '{}',
  posted_at timestamp with time zone,
  created_at timestamp with time zone default now()
);

-- 出店依頼テーブル
create table inquiries (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  organization text,
  email text not null,
  phone text,
  event_name text not null,
  event_date text not null,
  event_location text not null,
  expected_visitors text,
  message text,
  status text default 'new' check (status in ('new', 'contacted', 'confirmed', 'declined')),
  created_at timestamp with time zone default now()
);

-- インデックス
create index posts_business_idx on posts(business);
create index posts_created_at_idx on posts(created_at desc);
create index inquiries_status_idx on inquiries(status);
create index inquiries_created_at_idx on inquiries(created_at desc);
