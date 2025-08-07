import { Effect } from "effect";
import { Stack } from "expo-router";
import React, { Suspense, use, useMemo } from "react";
import { Text } from "react-native";
import { DisplayNotesContext } from "../../../features/notes/display-notes/context";
import { NotesModule } from "../../../features/notes/module";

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
      Effect.runPromise(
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
    <Suspense fallback={<Text>Loading...</Text>}>
      <Screen module={module} />
    </Suspense>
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

  return (
    <>
      <Stack.Screen
        options={{
          title: "Notes",
          headerShown: true,
          headerShadowVisible: false,
        }}
      />
      {displayNotes}
      <addNote.AddNoteButton />
    </>
  );
};
