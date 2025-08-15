import { Effect } from "effect";
import { Stack } from "expo-router";
import React, { Suspense, use, useMemo } from "react";
import { DisplayNotesContext } from "@features/notes/display-notes/context";
import { NotesModule } from "@features/notes/module";
import { AppView } from "@core/components/view";
import { AppText } from "@core/components/text";
import { AppRuntimeClient } from "../../../core/runtime";
import { useBottomTabBarHeight } from "react-native-bottom-tabs";

/*
Functionality:
-Persist added and updated notes
-Search notes in the SQLite database
-Delete notes
-Reorder notes
-Pin notes
-Probably no pagination
*/

export default function NotesScreen() {
  const module = useMemo(
    () =>
      AppRuntimeClient.runPromise(
        NotesModule.pipe(
          Effect.provideService(
            DisplayNotesContext,
            DisplayNotesContext.of({
              onNotePress: (note) => {
                console.log("Note pressed:", note);
              },
            })
          )
        )
      ),
    []
  );

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      <AppView expanded safeArea>
        <Suspense fallback={<AppText>Loading...</AppText>}>
          <Screen module={module} />
        </Suspense>
      </AppView>
    </>
  );
}

type EffectResult<T> = T extends Effect.Effect<infer R, any, any> ? R : never;

const Screen = ({
  module,
}: {
  module: Promise<EffectResult<typeof NotesModule>>;
}) => {
  const test = use(module);

  const { addNote, displayNotes } = test;

  const bottomTabBarHeight = useBottomTabBarHeight();

  return (
    <>
      <displayNotes.NoteList />
      <AppView
        style={{
          position: "absolute",
          right: 0,
          bottom: bottomTabBarHeight,
          padding: 16,
        }}
      >
        <addNote.AddNoteButton />
      </AppView>
    </>
  );
};
