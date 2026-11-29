-- Point Pharmacy POS system page at the solutions folder image.
update public.content_items
set
  image = '/images/solutions/pharmacy-pos.png',
  image_alt = 'Modern pharmacy checkout scene'
where category = 'system'
  and slug = 'pharmacy-pos';
