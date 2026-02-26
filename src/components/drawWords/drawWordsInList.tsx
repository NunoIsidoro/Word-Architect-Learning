import DrawLetters from "@/src/components/DrawLetters";
import React, { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BASE_WORD = "chameleon";
const CHAMELEON_LETTERS = BASE_WORD.toUpperCase().split("");

const CANDIDATE_WORDS = [
  "chameleon",
  "enamel",
  "clean",
  "clone",
  "ocean",
  "alone",
  "lemon",
  "melon",
  "moan",
  "echo",
  "ache",
  "each",
  "cone",
  "once",
  "name",
  "mean",
  "meal",
  "male",
  "lane",
];

function buildCharCountMap(word: string) {
  const map: Record<string, number> = {};
  for (const ch of word.toLowerCase()) {
    map[ch] = (map[ch] || 0) + 1;
  }
  return map;
}

function canBuildWord(word: string, source: string) {
  const sourceMap = buildCharCountMap(source);
  const wordMap = buildCharCountMap(word);

  for (const ch of Object.keys(wordMap)) {
    if ((sourceMap[ch] || 0) < wordMap[ch]) return false;
  }
  return true;
}

export default function DrawWordsInList() {
  const [currentWord, setCurrentWord] = useState("");
  const [foundWords, setFoundWords] = useState<string[]>([]);

  const possibleWords = useMemo(() => {
    return CANDIDATE_WORDS.filter((word) => canBuildWord(word, BASE_WORD)).sort(
      (a, b) => b.length - a.length || a.localeCompare(b),
    );
  }, []);

  const handleWordEnd = (word: string) => {
    const normalized = word.toLowerCase();
    if (!normalized) return;
    if (!possibleWords.includes(normalized)) return;

    setFoundWords((prev) => {
      if (prev.includes(normalized)) return prev;
      return [...prev, normalized];
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <DrawLetters
          letters={CHAMELEON_LETTERS}
          onWordChange={setCurrentWord}
          onWordEnd={handleWordEnd}
        />

        <View style={styles.listSection}>
          <Text style={styles.title}>Palavras possiveis ({foundWords.length}/{possibleWords.length})</Text>
          <Text style={styles.currentWord}>Atual: {(currentWord || "-").toUpperCase()}</Text>

          <FlatList
            data={possibleWords}
            keyExtractor={(item) => item}
            renderItem={({ item }) => {
              const found = foundWords.includes(item);
              return (
                <Text style={[styles.wordItem, found && styles.wordFound]}>
                  {found ? "✓ " : "○ "}
                  {item.toUpperCase()}
                </Text>
              );
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f3f5f7",
  },
  container: {
    flex: 1,
  },
  listSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
    borderTopWidth: 1,
    borderTopColor: "#d6dce3",
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0f172a",
  },
  currentWord: {
    marginTop: 6,
    marginBottom: 10,
    fontSize: 14,
    color: "#334155",
    fontWeight: "600",
  },
  wordItem: {
    paddingVertical: 6,
    fontSize: 16,
    color: "#334155",
    fontWeight: "600",
  },
  wordFound: {
    color: "#2e7d32",
    fontWeight: "800",
  },
});
