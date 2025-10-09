import { Effect } from "effect";
import { NewNoteButton } from "./new-note-button";
import { CreateDraftNote } from "./create-draft-note";

export const NewNoteModule = Effect.gen(function* () {
  const button = yield* NewNoteButton;

  return { NewNoteButton: button };
}).pipe(Effect.provide(CreateDraftNote.Default));
