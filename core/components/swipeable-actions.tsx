import { Array } from "effect";
import * as Haptics from "expo-haptics";
import { SymbolView } from "expo-symbols";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Alert, Pressable, View } from "react-native";
import Swipeable, {
  type SwipeableMethods,
  type SwipeableProps,
} from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from "react-native-reanimated";
import { scheduleOnRN, scheduleOnUI } from "react-native-worklets";
import { StyleSheet } from "react-native-unistyles";
import { type SFSymbol } from "sf-symbols-typescript";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

export type SwipeAction<TItem> = {
  name: string;
  icon: SFSymbol;
  color: string;
  action: (item: TItem) => void;
};

const ActionItemWidth = 55;
const ActionItemGap = 8;

export type SwipeableActionsProps<TItem> = {
  item: TItem;
  children: ReactNode;
  rightActions?: SwipeAction<TItem>[];
} & Omit<SwipeableProps, "renderRightActions" | "renderLeftActions">;

export function SwipeableActions<TItem>({
  children,
  item,
  rightActions = [],
  ...swipeableProps
}: SwipeableActionsProps<TItem>) {
  const containerRef = useRef<View>(null);
  const actionsRef = useRef<View>(null);

  const totalWidth = useSharedValue(0);

  const actionsWidth = useSharedValue(0);

  const primaryActionActivated = useSharedValue(false);

  useLayoutEffect(() => {
    containerRef.current?.measure((x, y, width) => {
      if (!width) return;
      totalWidth.value = width;
    });

    actionsRef.current?.measure((x, y, width) => {
      if (!width) return;
      actionsWidth.value = width;
    });
  }, [totalWidth, actionsWidth]);

  const executePrimaryAction = () => {
    rightActions[rightActions.length - 1]?.action(item);
  };

  const onTranslationChange = (value: number) => {
    "worklet";
    // console.log("value", value, -totalWidth.value);
    if (value < -totalWidth.value) {
      primaryActionActivated.value = true;
      // scheduleOnRN(executePrimaryAction);
    }
  };

  const panGesture = Gesture.Pan().onFinalize((event) => {
    if (event.translationX < -totalWidth.value * 0.65) {
      scheduleOnRN(executePrimaryAction);
    }
  });

  if (rightActions.length === 0) {
    return <>{children}</>;
  }

  return (
    <View ref={containerRef}>
      <GestureDetector gesture={panGesture}>
        <Swipeable
          simultaneousWithExternalGesture={panGesture}
          {...swipeableProps}
          renderRightActions={(progress, translation, swipeableMethods) => (
            <>
              <TranslationListener
                translation={translation}
                onTranslationChange={onTranslationChange}
              />
              <View ref={actionsRef} style={styles.rightActions}>
                {Array.map(rightActions, (action, index) => (
                  <RightAction
                    key={action.name}
                    action={action}
                    totalWidth={totalWidth}
                    actionsWidth={actionsWidth}
                    index={rightActions.length - index - 1}
                    item={item}
                    progress={progress}
                    translation={translation}
                    totalActions={rightActions.length}
                    swipeable={swipeableMethods}
                    primaryActionActivated={primaryActionActivated}
                  />
                ))}
              </View>
            </>
          )}
        >
          {children}
        </Swipeable>
      </GestureDetector>
    </View>
  );
}

const TranslationListener = ({
  translation,
  onTranslationChange,
}: {
  translation: SharedValue<number>;
  onTranslationChange?: (value: number) => void;
}) => {
  useAnimatedReaction(
    () => translation.value,
    (value) => {
      onTranslationChange?.(value);
    }
  );
  return null;
};

const styles = StyleSheet.create({
  rightActions: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 16,
    gap: ActionItemGap,
  },
  expanded: {
    flex: 1,
    justifyContent: "flex-end",
  },
});

type RightActionProps<TItem> = {
  action: SwipeAction<TItem>;
  item: TItem;
  progress: SharedValue<number>;
  translation: SharedValue<number>;
  totalActions: number;
  totalWidth: SharedValue<number>;
  actionsWidth: SharedValue<number>;
  swipeable: SwipeableMethods;
  index: number;
  primaryActionActivated: SharedValue<boolean>;
};

const RightAction = <TItem,>({
  action,
  item,
  progress,
  translation,
  totalActions,
  totalWidth,
  actionsWidth,
  swipeable,
  index,
  primaryActionActivated,
}: RightActionProps<TItem>) => {
  return (
    <AnimatedPressable
      style={[
        {
          width: ActionItemWidth,
          height: 40,
          borderRadius: 999,
          backgroundColor: action.color,
          alignItems: "center",
          justifyContent: "center",
        },
        useAnimatedStyle(() => {
          const startThreshold = index === 0 ? 0 : (1 / totalActions) * index;
          const endThreshold = (1 / totalActions) * (index + 1);

          return {
            opacity:
              index === 0
                ? interpolate(
                    progress.value,
                    [startThreshold, endThreshold],
                    [0, 1],
                    Extrapolation.CLAMP
                  )
                : interpolate(
                    progress.value,
                    [startThreshold, endThreshold, 1, 1.5],
                    [0, 1, 1, 0.5],
                    Extrapolation.CLAMP
                  ),

            width:
              index === 0
                ? interpolate(
                    progress.value,
                    [
                      startThreshold,
                      endThreshold,
                      1,
                      totalWidth.value / actionsWidth.value,
                    ],
                    [
                      ActionItemWidth,
                      ActionItemWidth,
                      ActionItemWidth,
                      actionsWidth.value *
                        (totalWidth.value / actionsWidth.value) -
                        actionsWidth.value / 2,
                    ],
                    Extrapolation.CLAMP
                  )
                : ActionItemWidth,
            transform: [
              {
                scale: interpolate(
                  progress.value,
                  [startThreshold, endThreshold],
                  [0, 1],
                  Extrapolation.CLAMP
                ),
              },
            ],
          };
        }),
      ]}
    >
      <SymbolView name={action.icon} size={20} tintColor="white" />
    </AnimatedPressable>
  );
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
