import { Effect } from "effect";
import NoteEditor from "./edit-note";
import { openEditor } from "./open-editor";

export const EditNoteModule = Effect.gen(function* () {
  return { NoteEditor, openEditor };
});
