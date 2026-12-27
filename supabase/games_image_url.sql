-- Run once in the Supabase SQL editor. Adds a link to an image for every game.
-- Only the link is stored, the image stays on the other website.
alter table public.games add column if not exists image_url text;

update public.games set image_url = 'https://image.api.playstation.com/vulcan/img/rnd/202111/0506/hcFeWRVGHYK72uOw6Mn6f4Ms.jpg' where id = 1;
update public.games set image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGMhY8xRfLtqadnFJMXGMg2NAcxq-BzE0LxnFgZJV1yQ&s=10' where id = 2;
update public.games set image_url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHgrRMXpa9G3uMZnPXmH5GIKXgQauDnYU5IEki1FQIxQ&s' where id = 3;
