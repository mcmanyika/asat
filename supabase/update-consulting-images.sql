-- Point consulting pages at images in /images/solutions/*
update public.content_items
set
  image = '/images/solutions/retail-consulting.png',
  image_alt = 'Retail consulting discussion in a store environment'
where category = 'consulting' and slug = 'retail-consulting';

update public.content_items
set
  image = '/images/solutions/business-analytics.png',
  image_alt = 'Collaborative business analytics meeting'
where category = 'consulting' and slug = 'business-analytics';
