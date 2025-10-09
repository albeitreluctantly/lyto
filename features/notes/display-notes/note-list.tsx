import { Divider } from "@core/components/divider";
import { Atom, Result, useAtomValue } from "@effect-atom/atom-react";
import { ContentUnavailableView, Host } from "@expo/ui/swift-ui";
import type { Effect } from "effect/Effect";
import { useMemo } from "react";
import { FlatList, Text, View } from "react-native";
import { Note } from "../note";
import type { NotesState } from "../notes-state";
import { NoteCard } from "./components/note-card";
import { LoadingView } from "core/components/loading-view";

interface NoteListProps {
  state: Effect.Success<typeof NotesState>;
  onPress?: (note: Note) => void;
}

export const NoteList = ({ onPress, state }: NoteListProps) => {
  const atom = useMemo(() => Atom.subscriptionRef(state), [state]);

  const notes = useAtomValue(atom);

  return Result.match(notes, {
    onInitial: () => <LoadingView />,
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
    onFailure: (failure) => {
      return (
        <Host matchContents style={{ flex: 1 }}>
          <ContentUnavailableView
            title="Oops!"
            description="Something went wrong while loading your notes."
            systemImage="exclamationmark.triangle"
          />
        </Host>
      );
    },
  });
};

const keyExtractor = (item: Note) => item.id;
