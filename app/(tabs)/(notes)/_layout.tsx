import { Effect, Fiber } from "effect";
import { Stack } from "expo-router";
import React, { useEffect, useMemo } from "react";
import { useUnistyles } from "react-native-unistyles";
import { AppRuntimeClient } from "@core/runtime";
import { DisplayNotesContext } from "@features/notes/display-notes/context";
import { NotesModule } from "@features/notes/module";

export const NotesContext = React.createContext<
  Promise<Effect.Effect.Success<typeof NotesModule>>
>({} as any);

export default function NotesLayout() {
  const { theme } = useUnistyles();

  const module = useMemo(
    () =>
      AppRuntimeClient.runFork(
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

  useEffect(
    () => () =>
      void Effect.runPromise(Fiber.interrupt(module).pipe(Effect.asVoid)),
    [module]
  );

  return (
    <NotesContext.Provider value={Effect.runPromise(module)}>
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
