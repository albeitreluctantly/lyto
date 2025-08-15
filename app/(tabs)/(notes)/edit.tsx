import NoteEditor from "@features/notes/edit-note/edit-note";
import { Stack } from "expo-router";

export default function EditNoteScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Edit Note" }} />
      <NoteEditor />
    </>
  );
}
