import { useModule } from "@core/runtime";
import { DisplayNotesContext } from "@features/notes/display-notes/context";
import { NotesModule } from "@features/notes/module";
import { Effect } from "effect";
import { Stack } from "expo-router";
import React from "react";
import { useUnistyles } from "react-native-unistyles";

export const NotesContext = React.createContext<
  Promise<Effect.Effect.Success<typeof NotesModule>>
>({} as any);

export default function NotesLayout() {
  const { theme } = useUnistyles();

  const module = useModule(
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
  );

  return (
    <NotesContext.Provider value={module}>
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: theme.colors.surface.background },
          title: " ",
          headerStyle: {
            backgroundColor: theme.colors.surface.background,
          },
          headerTintColor: theme.colors.surface.accent,
          headerTitleStyle: {
            color: theme.colors.text.primary,
          },
        }}
      />
    </NotesContext.Provider>
  );
}
