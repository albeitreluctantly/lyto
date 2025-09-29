import { AppTextInput } from "@core/components/text";
import { useForm } from "@tanstack/react-form";
import { Effect } from "effect";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback } from "react";
import { ScrollView } from "react-native";
import { AddNote } from "../add-note";
import { DeleteNote } from "../delete-note";

export const NoteEditor = Effect.gen(function* () {
  const addNote = yield* AddNote;
  const deleteNote = yield* DeleteNote;

  return function NoteEditor() {
    const { id } = useLocalSearchParams<"/edit/[id]">();

    const form = useForm({
      defaultValues: {
        title: "",
        content: "",
      },
    });

    useFocusEffect(
      useCallback(() => {
        return () => {
          if (form.state.values.title || form.state.values.content) {
            Effect.runPromise(addNote(form.state.values));
          }

          Effect.runPromise(deleteNote(id));
        };
      }, [form.state.values, id])
    );

    return (
      <ScrollView>
        <form.Field name="title">
          {(field) => (
            <AppTextInput
              variant="heading1"
              placeholder="Title"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              autoFocus
            />
          )}
        </form.Field>
        <form.Field name="content">
          {(field) => (
            <AppTextInput
              placeholder="Note"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              multiline
              style={{ flex: 1 }}
            />
          )}
        </form.Field>
      </ScrollView>
    );
  };
});
