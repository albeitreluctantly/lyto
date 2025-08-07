import { Effect } from "effect";
import { Note } from "../note";
import { NoteService } from "../note-service";

export const createNote = (note: Note) =>
  Effect.gen(function* () {
    return yield* NoteService.addNote(note);
  });
