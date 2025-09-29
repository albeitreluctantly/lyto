import { Result } from "@effect-atom/atom-react";
import { Effect, SubscriptionRef } from "effect";
import type { NoteService } from "./note-service";

type GetNotes = typeof NoteService.getNotes;

export class NotesState extends Effect.Service<NotesState>()("NotesState", {
  effect: Effect.gen(function* () {
    return yield* SubscriptionRef.make<
      Result.Result<
        Effect.Effect.Success<GetNotes>,
        Effect.Effect.Error<GetNotes>
      >
    >(Result.initial());
  }),
}) {}
