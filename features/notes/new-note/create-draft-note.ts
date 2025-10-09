import { Crypto } from "@core/services";
import { Result } from "@effect-atom/atom-react";
import { Array, DateTime, Effect, SubscriptionRef } from "effect";
import { Note } from "../note";
import { NotesState } from "../notes-state";

export class CreateDraftNote extends Effect.Service<CreateDraftNote>()(
  "CreateDraftNote",
  {
    effect: Effect.gen(function* () {
      const notesState = yield* NotesState;
      const crypto = yield* Crypto;

      return Effect.gen(function* () {
        const date = yield* DateTime.now;
        const uuid = yield* crypto.randomUUID;

        const draft = Note.make({
          id: uuid,
          title: " ",
          content: " ",
          createdAt: date,
          updatedAt: date,
          isDraft: true,
        });

        yield* SubscriptionRef.update(
          notesState,
          Result.map(Array.prepend(draft))
        );

        return draft.id;
      });
    }),
    dependencies: [NotesState.Default, Crypto.Default],
  }
) {}
