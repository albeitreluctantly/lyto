import { AppText } from "@core/components/text/text";
import { DateTime } from "effect";
import { Pressable, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { type Note } from "../../note";

interface NoteCardProps {
  note: Note;
  onPress?: (note: Note) => void | undefined;
}

export const NoteCard = ({ note, onPress }: NoteCardProps) => {
  // Format date to display using Effect DateTime API
  const formatDate = (date: DateTime.Utc) => {
    // Use Effect's DateTime.format with Intl.DateTimeFormat options
    return DateTime.format(date, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const title = !note.isDraft ? note.title : "New Note";
  const content = !note.isDraft ? note.content : "";
  const date = !note.isDraft ? note.updatedAt : note.createdAt;

  return (
    <Pressable onPress={() => onPress?.(note)}>
      <View style={styles.card}>
        <AppText variant="heading3" numberOfLines={1} style={styles.title}>
          {title}
        </AppText>
        <AppText numberOfLines={2} style={styles.content}>
          {content}
        </AppText>
        <AppText>{formatDate(date)}</AppText>
      </View>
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
});
