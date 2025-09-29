import { Effect } from "effect";
import { AddNoteButton } from "./add-note-button";
import { CreateDraftNote } from "./create-draft-note";

export const AddNoteModule = Effect.gen(function* () {
  const button = yield* AddNoteButton;

  return { AddNoteButton: button };
}).pipe(Effect.provide(CreateDraftNote.Default));
