import { useState } from "react";
import { TextInput } from "react-native";

export default function NoteEditor() {
  const [text, setText] = useState("Hello, *world*!");

  return (
    <TextInput
      value={text}
      onChangeText={setText}
      multiline
      style={{ flex: 1, backgroundColor: "white" }}
    />
  );
}
