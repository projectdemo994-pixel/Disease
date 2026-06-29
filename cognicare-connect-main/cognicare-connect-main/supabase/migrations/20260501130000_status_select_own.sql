-- Doctors/patients must read their own approval row on login (Login.tsx checks doctor_status / patient_status).
-- Without this, admin sees "approved" in the dashboard but the doctor gets null → pending screen.

drop policy if exists "doctor_status_select_own" on public.doctor_status;
create policy "doctor_status_select_own" on public.doctor_status
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "patient_status_select_own" on public.patient_status;
create policy "patient_status_select_own" on public.patient_status
  for select
  to authenticated
  using (auth.uid() = user_id);
