import { Divider } from "@core/components/divider";
import { Atom, Result, useAtomValue } from "@effect-atom/atom-react";
import { FlatList, Text } from "react-native";
import { Note } from "../note";
import { NoteCard } from "./components/note-card";
import type { Effect } from "effect/Effect";
import type { NotesState } from "../notes-state";
import { useMemo } from "react";
import {
  CircularProgress,
  ContentUnavailableView,
  Host,
} from "@expo/ui/swift-ui";

interface NoteListProps {
  state: Effect.Success<typeof NotesState>;
  onPress?: (note: Note) => void;
}

export const NoteList = ({ onPress, state }: NoteListProps) => {
  const atom = useMemo(() => Atom.subscriptionRef(state), [state]);

  const notes = useAtomValue(atom);

  return Result.match(notes, {
    onInitial: () => <Text>Loading...</Text>,
    onSuccess: (success) => (
      <FlatList
        data={success.value}
        renderItem={({ item }) => <NoteCard note={item} onPress={onPress} />}
        keyExtractor={keyExtractor}
        ListEmptyComponent={
          <Host matchContents style={{ flex: 1 }}>
            <ContentUnavailableView
              title="No notes available"
              description="Create a new note to get started."
              systemImage="note.text"
            />
          </Host>
        }
        ItemSeparatorComponent={Divider}
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
      />
    ),
    onFailure: (failure) => (
      <Text>Error loading notes: {failure.cause.toString()}</Text>
    ),
  });
};

const keyExtractor = (item: Note) => item.id;
