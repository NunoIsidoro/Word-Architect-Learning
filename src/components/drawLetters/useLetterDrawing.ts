import { Skia } from "@shopify/react-native-skia";
import { useMemo, useState } from "react";
import type { GestureResponderEvent } from "react-native";

import { findClosestNode } from "./geometry";
import type { LetterNode, Pointer } from "./types";

type UseLetterDrawingArgs = {
  nodes: LetterNode[];
  hitRadius: number;
  onNodeAdded?: () => void;
};

export function useLetterDrawing({
  nodes,
  hitRadius,
  onNodeAdded,
}: UseLetterDrawingArgs) {
  const [pathIdx, setPathIdx] = useState<number[]>([]);
  const [pointer, setPointer] = useState<Pointer | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const tryAddNode = (x: number, y: number) => {
    const closest = findClosestNode(nodes, x, y, hitRadius);
    if (!closest) return;

    setPathIdx((prev) => {
      const last = prev[prev.length - 1];
      if (last === closest.i || prev.includes(closest.i)) return prev;
      onNodeAdded?.();
      return [...prev, closest.i];
    });
  };

  const skiaPath = useMemo(() => {
    if (pathIdx.length === 0) return null;

    const path = Skia.Path.Make();
    const first = nodes[pathIdx[0]];
    path.moveTo(first.x, first.y);

    for (let k = 1; k < pathIdx.length; k++) {
      const node = nodes[pathIdx[k]];
      path.lineTo(node.x, node.y);
    }

    if (isDrawing && pointer) {
      path.lineTo(pointer.x, pointer.y);
    }

    return path;
  }, [isDrawing, nodes, pathIdx, pointer]);

  const onTouchStart = (event: GestureResponderEvent) => {
    const { locationX, locationY } = event.nativeEvent;
    setIsDrawing(true);
    setPointer({ x: locationX, y: locationY });
    setPathIdx([]);
    tryAddNode(locationX, locationY);
  };

  const onTouchMove = (event: GestureResponderEvent) => {
    const { locationX, locationY } = event.nativeEvent;
    setPointer({ x: locationX, y: locationY });
    tryAddNode(locationX, locationY);
  };

  const onTouchEnd = () => {
    setIsDrawing(false);
    setPointer(null);
  };

  return {
    skiaPath,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    word: pathIdx.map((i) => nodes[i].ch).join(""),
  };
}
