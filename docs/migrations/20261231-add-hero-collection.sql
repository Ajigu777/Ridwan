-- Allow Illustrasuite hero slides in the shared content_items table.
alter table public.content_items
  drop constraint if exists content_items_collection_check;

alter table public.content_items
  add constraint content_items_collection_check
  check (collection in ('hero', 'services', 'projects', 'clients', 'testimonials', 'approach'));
