-- Point IT solution pages at images in /images/solutions/*
update public.content_items
set
  image = '/images/solutions/antivirus.png',
  image_alt = 'Modern office cybersecurity dashboard'
where category = 'solution' and slug = 'antivirus';

update public.content_items
set
  image = '/images/solutions/firewalls.png',
  image_alt = 'Firewall protection in a data center'
where category = 'solution' and slug = 'firewalls';

update public.content_items
set
  image = '/images/solutions/networking.png',
  image_alt = 'Network technicians working in a data center'
where category = 'solution' and slug = 'networking';
