-- Point Retail POS system page at the solutions folder image.
update public.content_items
set
  image = '/images/solutions/retail-pos.png',
  image_alt = 'Retail point-of-sale system'
where category = 'system'
  and slug = 'retail-pos';
