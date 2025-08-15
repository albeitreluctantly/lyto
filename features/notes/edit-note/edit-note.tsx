import { useState } from "react";
import { AppTextInput } from "../../../core/components/text-input";

export default function NoteEditor() {
  const [text, setText] = useState("Hello, *world*!");

  return (
    <AppTextInput
      value={text}
      onChangeText={setText}
      multiline
      style={{ flex: 1 }}
    />
  );
}
