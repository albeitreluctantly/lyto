import { LoadingView } from "@core/components/loading-view";
import { AppView } from "@core/components/view";
import { Host } from "@expo/ui/swift-ui";
import { Stack } from "expo-router";
import React, { Suspense, use } from "react";
import { NotesContext } from "./_layout";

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
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          title: "Notes",
        }}
      />
      <Suspense fallback={<LoadingView />}>
        <AppView expanded safeArea>
          <Screen />
        </AppView>
      </Suspense>
    </>
  );
}

const Screen = () => {
  const notesFeature = use(NotesContext);
  const { addNote, displayNotes } = use(notesFeature);

  const bottomTabBarHeight = 80; // expo native tabs don't provide tab bar height yet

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
