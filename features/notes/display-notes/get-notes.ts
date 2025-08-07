import { Effect } from "effect";
import { NoteService } from "../note-service";

export const getNotes = Effect.gen(function* () {
  const notes = yield* NoteService.getNotes;

  return notes;
}).pipe(Effect.either);
