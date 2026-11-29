-- Point industry catalog images at /images/industries/*
update public.content_items
set
  image = '/images/industries/retail.png',
  image_alt = 'Retail and supermarket technology environment'
where category = 'industry' and slug = 'retail';

update public.content_items
set
  image = '/images/industries/pharmacy.png',
  image_alt = 'Pharmacist using pharmacy computer systems'
where category = 'industry' and slug = 'pharmacy';

update public.content_items
set
  image = '/images/industries/hospitality.png',
  image_alt = 'Restaurant staff using a hospitality point-of-sale terminal'
where category = 'industry' and slug = 'hospitality';

update public.content_items
set
  image = '/images/industries/corporate.png',
  image_alt = 'Corporate team reviewing business analytics in a meeting'
where category = 'industry' and slug = 'corporate';
