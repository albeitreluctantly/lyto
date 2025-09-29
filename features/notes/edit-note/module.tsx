import { Effect } from "effect";
import { NoteEditor } from "./note-editor";
import { openEditor } from "./open-editor";

export const EditNoteModule = Effect.gen(function* () {
  const editor = yield* NoteEditor;

  return { NoteEditor: editor, openEditor };
});
