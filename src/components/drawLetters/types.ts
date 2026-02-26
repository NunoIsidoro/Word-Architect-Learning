export type DrawLettersProps = {
  letters?: string[];
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  lineColor?: string;
  onWordChange?: (word: string) => void;
  onWordEnd?: (word: string) => void;
};

export type LetterNode = {
  ch: string;
  x: number;
  y: number;
  i: number;
};

export type Pointer = {
  x: number;
  y: number;
};
