import { LegendList } from "@legendapp/list";
import { Either } from "effect";
import { Text } from "react-native";
import { Divider } from "../../../core/components/divider";
import { Note } from "../note";
import { NoteCard } from "./note-card";
import { useNoteList } from "./use-note-list";

interface NoteListProps {
  onPress?: (note: Note) => void;
}

export const NoteList = ({ onPress }: NoteListProps) => {
  const { data: notes, isLoading } = useNoteList();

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
            <>
              <LegendList
                data={notesArray}
                renderItem={({ item }) => (
                  <NoteCard note={item} onPress={onPress} />
                )}
                keyExtractor={keyExtractor}
                ListEmptyComponent={<Text>No notes available</Text>}
                style={{ width: "100%", flex: 1, backgroundColor: "white" }}
                contentContainerStyle={{ flexGrow: 1 }}
                ItemSeparatorComponent={Divider}
                recycleItems
              />
            </>
          ),
        })
      )}
    </>
  );
};

const keyExtractor = (item: Note) => item.id;
