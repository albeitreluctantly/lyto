import { AiError, LanguageModel, Model, Response } from "@effect/ai";
import { apple } from "@react-native-ai/apple";
import { Console, Effect, Layer, Match } from "effect";

const make = Effect.gen(function* () {
  const model = yield* Effect.succeed(apple());

  return yield* LanguageModel.make({
    generateText: Effect.fnUntraced(function* (options) {
      const promptContent = options.prompt.content;

      const result = yield* Effect.tryPromise({
        try: () =>
          model.doGenerate({
            // Readonly vs mutable issue
            prompt: promptContent as any,
          }),
        catch: (_error) => {
          return new AiError.UnknownError({
            module: "AppleLanguageModel",
            method: "generateText",
            description:
              _error instanceof Error ? _error.message : String(_error),
          });
        },
      });

      return result.content.map((part) => {
        return Match.value(part).pipe(
          Match.when({ type: "text" }, (part) =>
            Response.makePart("text", { text: part.text })
          ),
          Match.when({ type: "tool-call" }, (part) =>
            Response.makePart("tool-call", {
              id: part.toolCallId,
              name: part.toolName,
              params: { input: part.input },
              providerExecuted: part.providerExecuted,
            })
          ),
          Match.when({ type: "tool-result" }, (part) =>
            Response.makePart("tool-result", {
              id: part.toolCallId,
              name: part.toolName,
              result: part.result,
              encodedResult: part.result,
              providerExecuted: part.providerExecuted,
            })
          ),
          Match.exhaustive
        );
      });
    }),
    streamText: Effect.fnUntraced(function* (_options) {
      return yield* Effect.fail(
        new AiError.UnknownError({
          module: "AppleLanguageModel",
          method: "streamText",
          description: "Streaming is not supported",
        })
      );
    }),
  });
});

const layer = Layer.effect(LanguageModel.LanguageModel, make);

export const AppleFoundation = Model.make("AppleFoundation", layer);

export const runTestPrompt = Effect.gen(function* () {
  const response = yield* LanguageModel.generateText({
    prompt: [{ role: "user", content: "Hello, world!" }],
  });

  yield* Console.log("AI response:", response);
});

Effect.runPromise(runTestPrompt.pipe(Effect.provide(AppleFoundation)));
