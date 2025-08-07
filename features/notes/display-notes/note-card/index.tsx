import { Pressable, StyleSheet } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { Note } from "@/features/notes/note";
import { useThemeColor } from "@/hooks/useThemeColor";

interface NoteCardProps {
  note: Note;
  onPress?: (note: Note) => void | undefined;
}

export const NoteCard = ({ note, onPress }: NoteCardProps) => {
  const borderColor = useThemeColor({}, "icon");

  // Format date to display
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Pressable onPress={() => onPress?.(note)}>
      <ThemedView style={[styles.card, { borderColor }]}>
        <ThemedText type="title" numberOfLines={1} style={styles.title}>
          {note.title}
        </ThemedText>
        <ThemedText numberOfLines={2} style={styles.content}>
          {note.content}
        </ThemedText>
        <ThemedText style={styles.date}>
          {formatDate(note.updatedAt)}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
  },
  title: {
    marginBottom: 8,
  },
  content: {
    marginBottom: 12,
  },
  date: {
    fontSize: 12,
    color: Colors.light.icon,
  },
});
