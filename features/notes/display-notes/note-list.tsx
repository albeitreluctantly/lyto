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
import Animated, { LinearTransition } from "react-native-reanimated";

interface NoteListProps {
  state: Effect.Success<typeof NotesState>;
  onPress?: (note: Note) => void;
  onDelete?: (noteId: Note["id"]) => void;
}

export const NoteList = ({ onPress, onDelete, state }: NoteListProps) => {
  const atom = useMemo(() => Atom.subscriptionRef(state), [state]);

  const notes = useAtomValue(atom);

  return Result.match(notes, {
    onInitial: () => <LoadingView />,
    onSuccess: (success) => (
      <Animated.FlatList
        itemLayoutAnimation={LinearTransition}
        data={success.value}
        renderItem={({ item }) => (
          <NoteCard note={item} onPress={onPress} onDelete={onDelete} />
        )}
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
        style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}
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
