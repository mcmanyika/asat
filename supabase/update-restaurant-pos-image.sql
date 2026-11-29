-- Point Restaurant POS system page at the solutions folder image.
update public.content_items
set
  image = '/images/solutions/restaurant-pos.png',
  image_alt = 'Modern restaurant POS service scene'
where category = 'system'
  and slug = 'restaurant-pos';
