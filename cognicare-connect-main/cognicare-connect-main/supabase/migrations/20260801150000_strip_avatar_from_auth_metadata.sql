-- Strip huge avatar data-URLs out of auth JWT metadata.
-- These inflate every Authorization header and often cause browser "Failed to fetch".

UPDATE auth.users
SET raw_user_meta_data =
  COALESCE(raw_user_meta_data, '{}'::jsonb) - 'avatar_url';

-- Confirm avatars are gone from metadata (should return 0)
SELECT count(*) AS users_still_with_avatar_meta
FROM auth.users
WHERE raw_user_meta_data ? 'avatar_url';
