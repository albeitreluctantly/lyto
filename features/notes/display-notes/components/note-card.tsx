import { SwipeableActions } from "@core/components/swipeable-actions";
import { AppText } from "@core/components/text/text";
import { AppView } from "@core/components/view";
import { DateTime } from "effect";
import { Pressable } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { type Note } from "../../note";
import Animated, {
  FadeInDown,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated";

interface NoteCardProps {
  note: Note;
  onPress?: (note: Note) => void | undefined;
  onDelete?: (noteId: Note["id"]) => void | undefined;
}

export const NoteCard = ({ note, onPress, onDelete }: NoteCardProps) => {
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

  const rightActions = [
    {
      name: "Delete",
      icon: "trash" as const,
      color: "red",
      action: () => onDelete?.(note.id),
    },
    {
      name: "Edit",
      icon: "pencil" as const,
      color: "blue",
      action: () => {
        console.log("Edit");
      },
    },
    {
      name: "Share",
      icon: "arrow.up.right.square" as const,
      color: "green",
      action: () => {
        console.log("Share");
      },
    },
  ].reverse();

  return (
    <AnimatedPressable exiting={FadeOut} onPress={() => onPress?.(note)}>
      <SwipeableActions
        item={note}
        rightActions={rightActions}
        rightThreshold={85}
        overshootRight
        friction={1.5}
        overshootFriction={1}
      >
        <AppView elevated style={styles.card}>
          <AppText variant="heading3" numberOfLines={1} style={styles.title}>
            {title}
          </AppText>
          <AppText numberOfLines={2} style={styles.content}>
            {content}
          </AppText>
          <AppText>{formatDate(date)}</AppText>
        </AppView>
      </SwipeableActions>
    </AnimatedPressable>
  );
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
  },
  title: {
    marginBottom: 8,
  },
  content: {
    marginBottom: 12,
  },
});
