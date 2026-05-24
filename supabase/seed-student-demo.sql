-- Run AFTER creating a student account in Supabase Auth.
-- Replace YOUR_USER_UUID with the user's id from Authentication → Users.

-- Example enrollments + fees for demo portal data:
/*
insert into public.enrollments (student_id, course_id, progress, status)
select 'YOUR_USER_UUID'::uuid, c.id, v.progress, 'active'
from (values
  ('foundation-batch', 45),
  ('digital-marketing', 20)
) as v(slug, progress)
join public.courses c on c.slug = v.slug;

insert into public.payments (student_id, title, amount, due_date, status)
values
  ('YOUR_USER_UUID', 'Q1 Tuition Fee', 6000.00, current_date + 15, 'pending'),
  ('YOUR_USER_UUID', 'Registration Fee', 1500.00, current_date - 30, 'paid');
*/
