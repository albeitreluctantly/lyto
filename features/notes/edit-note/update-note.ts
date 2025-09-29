import { Effect } from "effect";
import { Note } from "../note";
import { NoteService } from "../note-service";

interface UpdateNotePayload {
  id: string;
  title: string;
  content: string;
}

export const updateNote = (note: Note) =>
  Effect.gen(function* () {
    return yield* NoteService.updateNote(note);
  });
