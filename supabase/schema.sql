-- Python 10/B & 10/F Sınav Uygulaması - Supabase Veritabanı Şeması
-- Bu SQL kodunu Supabase Dashboard -> SQL Editor bölümünde çalıştırın.

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  student_name text not null check (char_length(trim(student_name)) between 2 and 80),
  scope_label text not null check (char_length(scope_label) <= 100),
  score integer not null check (score between 0 and 100),
  correct_count integer not null check (correct_count >= 0),
  wrong_count integer not null check (wrong_count >= 0),
  blank_count integer not null check (blank_count >= 0),
  total_questions integer not null check (total_questions > 0),
  duration_sec integer not null check (duration_sec >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.question_responses (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.quiz_attempts(id) on delete cascade,
  question_id integer not null check (question_id between 1 and 1000),
  question_category text not null check (char_length(question_category) <= 100),
  selected_option_index integer check (selected_option_index is null or selected_option_index between 0 and 3),
  selected_answer_text text,
  correct_option_index integer not null check (correct_option_index between 0 and 3),
  correct_answer_text text not null,
  is_correct boolean not null,
  difficulty_rating text not null check (difficulty_rating in ('kolay', 'orta', 'zor')),
  created_at timestamptz not null default now()
);

create index if not exists idx_quiz_attempts_created_at
  on public.quiz_attempts (created_at desc);

create index if not exists idx_question_responses_attempt_id
  on public.question_responses (attempt_id);

create index if not exists idx_question_responses_question_id
  on public.question_responses (question_id);

-- Tablo yetkileri:
-- Öğrenciler (anon) yalnızca yeni sınav sonucu EKLEYEBİLİR (INSERT), diğer sonuçları OKUYAMAZ.
-- Yalnızca giriş yapmış yönetici (authenticated) tüm sonuçları OKUYABİLİR (SELECT).
grant usage on schema public to anon, authenticated;

revoke all on table public.quiz_attempts from anon, authenticated;
revoke all on table public.question_responses from anon, authenticated;

grant insert on table public.quiz_attempts to anon, authenticated;
grant insert on table public.question_responses to anon, authenticated;

grant select on table public.quiz_attempts to authenticated;
grant select on table public.question_responses to authenticated;

-- Row Level Security (RLS) Politikaları
alter table public.quiz_attempts enable row level security;
alter table public.question_responses enable row level security;

-- Eski herkese açık okuma politikalarını kaldır
drop policy if exists "Allow anonymous read on quiz_attempts" on public.quiz_attempts;
drop policy if exists "Allow anonymous read on question_responses" on public.question_responses;

-- Öğrenciler yeni sınav kaydı ekleyebilir
drop policy if exists "Allow anonymous insert on quiz_attempts" on public.quiz_attempts;
create policy "Allow anonymous insert on quiz_attempts"
  on public.quiz_attempts
  for insert
  to anon, authenticated
  with check (
    char_length(trim(student_name)) between 2 and 80
    and score between 0 and 100
    and total_questions > 0
  );

drop policy if exists "Allow anonymous insert on question_responses" on public.question_responses;
create policy "Allow anonymous insert on question_responses"
  on public.question_responses
  for insert
  to anon, authenticated
  with check (
    difficulty_rating in ('kolay', 'orta', 'zor')
    and question_id between 1 and 1000
  );

-- Yalnızca giriş yapmış yönetici (authenticated) kayıtları okuyabilir
drop policy if exists "Allow authenticated read on quiz_attempts" on public.quiz_attempts;
create policy "Allow authenticated read on quiz_attempts"
  on public.quiz_attempts
  for select
  to authenticated
  using (true);

drop policy if exists "Allow authenticated read on question_responses" on public.question_responses;
create policy "Allow authenticated read on question_responses"
  on public.question_responses
  for select
  to authenticated
  using (true);

-- PostgREST şema önbelleğini yenile
notify pgrst, 'reload schema';
