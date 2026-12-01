-- A short note on each board (Alyssa, Dec 1): the Admin Web's scope calls this feature "Saved Routine
-- Notes", for organizing saved notes, not a routine builder. Optional and private to the board's owner,
-- covered by the existing "Rename own boards" update policy.
alter table public.boards
  add column note text not null default '' check (char_length(note) <= 500);

comment on column public.boards.note is 'Optional note the owner writes on a board (Saved Routine Notes). Up to 500 characters.';
