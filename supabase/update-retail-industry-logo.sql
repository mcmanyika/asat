-- Restore the supermarket aisle photo for Retail and Supermarkets.
update public.content_items
set
  image = '/images/industries/retail.png',
  image_alt = 'Retail and supermarket technology environment'
where category = 'industry'
  and slug = 'retail';
