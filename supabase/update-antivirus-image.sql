-- Point Antivirus solution page at the solutions folder image.
update public.content_items
set
  image = '/images/solutions/antivirus.png',
  image_alt = 'Modern office cybersecurity dashboard'
where category = 'solution'
  and slug = 'antivirus';
