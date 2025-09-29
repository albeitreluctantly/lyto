import { use } from "react";
import { NotesContext } from "../_layout";

export default function EditNoteScreen() {
  const notesFeature = use(NotesContext);

  const { editNote } = use(notesFeature);

  return (
    <>
      <editNote.NoteEditor />
    </>
  );
}
