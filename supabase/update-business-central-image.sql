-- Point Business Central system page at the new solutions image.
update public.content_items
set
  image = '/images/solutions/microsoft-dynamics-365-business-central.png',
  image_alt = 'Microsoft Dynamics 365 Business Central'
where category = 'system'
  and slug = 'microsoft-dynamics-365-business-central';
