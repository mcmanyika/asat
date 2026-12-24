-- Update invoice layout phone to match the public site.
-- app_settings.value is text (JSON string).

update public.app_settings
set
  value = jsonb_set(
    coalesce(nullif(value, '')::jsonb, '{}'::jsonb),
    '{companyPhone}',
    to_jsonb('+263 791344444'::text),
    true
  )::text,
  updated_at = now()
where key = 'invoice_layout';
