import { Effect } from "effect";
import { AddNoteButton } from "./add-note-button";
import { Note } from "../note";
import { NoteService } from "../note-service";
import { AddNoteContext } from "./context";

export const AddNoteModule = Effect.gen(function* () {
  const { addNote } = yield* NoteService;

  const context = yield* AddNoteContext;

  const createNote = (note: Note) =>
    Effect.runPromise(addNote(note).pipe(Effect.either));

  return {
    AddNoteButton: () => <AddNoteButton pressHandler={context.pressHandler} />,
    createNote,
  };
});
