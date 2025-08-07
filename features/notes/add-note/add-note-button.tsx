import { Button } from "react-native";
import { useAddNote } from "./use-add-note";

export const AddNoteButton = () => {
  const createNote = useAddNote();

  return (
    <Button
      title="Add Note"
      onPress={() => {
        // navigate("/edit");
        createNote.mutate({
          id: Math.random().toString(36).substring(7),
          title: "New Note",
          content: "This is a new note.",
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }}
    />
  );
};
