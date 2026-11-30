-- Use the ASAT logo for Retail and Supermarkets on the industries page.
update public.content_items
set
  image = '/images/industries/retail-logo.png',
  image_alt = 'ASAT Technologies retail and supermarket solutions'
where category = 'industry'
  and slug = 'retail';
