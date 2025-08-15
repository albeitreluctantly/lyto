import { Either } from "effect";
import { Text, FlatList } from "react-native";
import { Divider } from "@core/components/divider";
import { Note } from "../note";
import { NoteCard } from "./components/note-card";
import { useNoteList } from "./use-note-list";

interface NoteListProps {
  getNotes: () => Promise<Either.Either<Note[], any>>;
  onPress?: (note: Note) => void;
}

export const NoteList = ({ onPress, getNotes }: NoteListProps) => {
  const { data: notes, isLoading } = useNoteList({
    query: getNotes,
  });

  return (
    <>
      {isLoading ? (
        <Text>Loading...</Text>
      ) : (
        Either.match(notes!, {
          onLeft: (error) => (
            <Text>Error loading notes: {error.toString()}</Text>
          ),
          onRight: (notesArray) => (
            <FlatList
              data={notesArray}
              renderItem={({ item }) => (
                <NoteCard note={item} onPress={onPress} />
              )}
              keyExtractor={keyExtractor}
              ListEmptyComponent={<Text>No notes available</Text>}
              ItemSeparatorComponent={Divider}
              style={{ flex: 1 }}
            />
          ),
        })
      )}
    </>
  );
};

const keyExtractor = (item: Note) => item.id;
