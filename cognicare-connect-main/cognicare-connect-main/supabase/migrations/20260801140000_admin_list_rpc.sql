-- Bypass fragile RLS for admin queue reads/updates.
-- Run in Supabase SQL Editor (DiseaseAlzheimers123), then redeploy is NOT required for SQL-only parts,
-- but do redeploy after pushing the matching frontend change.

-- 1) Ensure YOUR admin account has role=admin in user_roles
-- Replace the email, then run:
--
-- insert into public.user_roles (user_id, role)
-- select id, 'admin'::public.app_role
-- from auth.users
-- where lower(email) = lower('YOUR_ADMIN_EMAIL@example.com')
-- on conflict do nothing;

-- 2) Admin list RPC (SECURITY DEFINER → bypasses RLS after admin check)
CREATE OR REPLACE FUNCTION public.admin_list_managed_users(_role public.app_role)
RETURNS TABLE (
  user_id uuid,
  role public.app_role,
  status public.doctor_approval_status,
  rejection_reason text,
  full_name text,
  phone text,
  specialization text,
  experience_years integer,
  patient_code text
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Only admins can list managed users';
  END IF;

  IF _role NOT IN ('doctor'::public.app_role, 'patient'::public.app_role) THEN
    RAISE EXCEPTION 'Role must be doctor or patient';
  END IF;

  RETURN QUERY
  SELECT
    ur.user_id,
    ur.role,
    COALESCE(
      CASE
        WHEN _role = 'doctor'::public.app_role THEN ds.status
        ELSE ps.status
      END,
      'pending'::public.doctor_approval_status
    ) AS status,
    CASE
      WHEN _role = 'doctor'::public.app_role THEN ds.rejection_reason
      ELSE ps.rejection_reason
    END AS rejection_reason,
    p.full_name,
    p.phone,
    p.specialization,
    p.experience_years,
    p.patient_code
  FROM public.user_roles ur
  LEFT JOIN public.profiles p ON p.id = ur.user_id
  LEFT JOIN public.doctor_status ds ON ds.user_id = ur.user_id
  LEFT JOIN public.patient_status ps ON ps.user_id = ur.user_id
  WHERE ur.role = _role
  ORDER BY p.full_name NULLS LAST, ur.user_id;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_list_managed_users(public.app_role) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.admin_list_managed_users(public.app_role) TO authenticated;

-- 3) Admin update status RPC
CREATE OR REPLACE FUNCTION public.admin_set_approval_status(
  target_user_id uuid,
  target_role public.app_role,
  next_status public.doctor_approval_status,
  reason text DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Only admins can update approval status';
  END IF;

  IF target_role = 'doctor'::public.app_role THEN
    INSERT INTO public.doctor_status (user_id, status, rejection_reason, reviewed_by, reviewed_at)
    VALUES (target_user_id, next_status, reason, auth.uid(), now())
    ON CONFLICT (user_id) DO UPDATE
      SET status = EXCLUDED.status,
          rejection_reason = EXCLUDED.rejection_reason,
          reviewed_by = EXCLUDED.reviewed_by,
          reviewed_at = EXCLUDED.reviewed_at,
          updated_at = now();
  ELSIF target_role = 'patient'::public.app_role THEN
    INSERT INTO public.patient_status (user_id, status, rejection_reason, reviewed_by, reviewed_at)
    VALUES (target_user_id, next_status, reason, auth.uid(), now())
    ON CONFLICT (user_id) DO UPDATE
      SET status = EXCLUDED.status,
          rejection_reason = EXCLUDED.rejection_reason,
          reviewed_by = EXCLUDED.reviewed_by,
          reviewed_at = EXCLUDED.reviewed_at,
          updated_at = now();
  ELSE
    RAISE EXCEPTION 'target_role must be doctor or patient';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_set_approval_status(uuid, public.app_role, public.doctor_approval_status, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.admin_set_approval_status(uuid, public.app_role, public.doctor_approval_status, text) TO authenticated;

-- 4) Quick check: who has admin role?
SELECT u.email, ur.role, ur.user_id
FROM public.user_roles ur
JOIN auth.users u ON u.id = ur.user_id
WHERE ur.role = 'admin';
