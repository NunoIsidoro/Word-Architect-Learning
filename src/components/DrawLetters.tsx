import { Canvas, Circle, Path } from "@shopify/react-native-skia";
import * as Haptics from "expo-haptics";
import React, { useEffect, useMemo } from "react";
import { StyleSheet, Text, View, useWindowDimensions } from "react-native";

import { DEFAULT_COLORS, DEFAULT_LETTERS } from "./drawLetters/constants";
import { buildLetterNodes } from "./drawLetters/geometry";
import type { DrawLettersProps } from "./drawLetters/types";
import { useLetterDrawing } from "./drawLetters/useLetterDrawing";

export default function DrawLetters(props: DrawLettersProps) {
  const {
    letters: lettersProp,
    backgroundColor,
    borderColor,
    textColor,
    lineColor,
    onWordChange,
    onWordEnd,
  } = props;

  const letters = useMemo(
    () => (lettersProp && lettersProp.length > 0 ? lettersProp : DEFAULT_LETTERS),
    [lettersProp],
  );

  const { height: screenH, width: screenW } = useWindowDimensions();
  const W = screenW;
  const canvasH = screenH * 0.4;

  const cx = W / 2;
  const cy = canvasH / 2;

  const ringRadius = Math.min(W, canvasH) * 0.35;
  const rotationOffset = -Math.PI / 2;
  const letterRadius = ringRadius * 0.8;

  const fontSize = Math.max(14, ringRadius * 0.12);
  const hitRadius = Math.max(18, fontSize * 0.95);

  const nodes = useMemo(
    () => buildLetterNodes(letters, cx, cy, letterRadius, rotationOffset),
    [cx, cy, letterRadius, letters, rotationOffset],
  );

  const { skiaPath, onTouchEnd, onTouchMove, onTouchStart, word } =
    useLetterDrawing({
      nodes,
      hitRadius,
      onNodeAdded: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      },
    });

  const normalizedWord = word.toLowerCase();
  const isCorrectWord = normalizedWord === "chameleon";
  useEffect(() => {
    onWordChange?.(word);
  }, [onWordChange, word]);

  const handleTouchEnd = () => {
    onTouchEnd();
    onWordEnd?.(word);
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: backgroundColor || DEFAULT_COLORS.background },
      ]}
    >
      <Text
        style={[
          styles.currentWord,
          { color: textColor || DEFAULT_COLORS.text },
        ]}
      >
        {word || "Desenha uma palavra"}
      </Text>
      {word.length > 0 && (
        <Text
          style={[
            styles.validation,
            { color: isCorrectWord ? "#2e7d32" : "#b71c1c" },
          ]}
        >
          {isCorrectWord ? "Correto!" : "Tenta formar CHAMELEON"}
        </Text>
      )}
      <View style={[styles.stage, { width: W, height: canvasH }]}>
        <Canvas
          style={StyleSheet.absoluteFill}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <Circle
            cx={cx}
            cy={cy}
            r={ringRadius}
            color={borderColor || DEFAULT_COLORS.border}
            style="stroke"
            strokeWidth={6}
          />

          {skiaPath && (
            <Path
              path={skiaPath}
              color={lineColor || DEFAULT_COLORS.line}
              style="stroke"
              strokeWidth={5}
              strokeJoin="round"
              strokeCap="round"
            />
          )}
        </Canvas>

        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          {nodes.map((node) => (
            <Text
              key={node.i}
              style={[
                styles.letter,
                {
                  left: node.x,
                  top: node.y,
                  fontSize: 24,
                  color: textColor || DEFAULT_COLORS.text,
                  transform: [
                    { translateX: -(fontSize * 0.35) },
                    { translateY: -(fontSize * 0.55) },
                  ],
                },
              ]}
            >
              {word.includes(node.ch) ? (
                <Text style={styles.letterSelected}>{node.ch}</Text>
              ) : (
                node.ch
              )}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    backgroundColor: "#ffffff",
  },
  currentWord: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 16,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  letterSelected: {
    fontSize: 28 * 1.2,
    fontWeight: "800",
    marginBottom: 16,
    letterSpacing: 1,
    textTransform: "uppercase",
    color: "#2e7d32",
  },
  validation: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },
  stage: {
    position: "relative",
  },
  letter: {
    position: "absolute",
    fontWeight: "800",
  },
});
