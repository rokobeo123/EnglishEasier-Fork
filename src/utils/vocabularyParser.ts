export interface ParsedVocabularyItem {
  english: string;
  vietnamese: string;
}

export interface ParsedVocabularyResult {
  items: ParsedVocabularyItem[];
  invalidLineCount: number;
}

export function parseVocabularyInput(input: string): ParsedVocabularyResult {
  const lines = input.split(/\r?\n/);
  const items: ParsedVocabularyItem[] = [];
  let invalidLineCount = 0;

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      return;
    }

    const separatorIndex = line.indexOf(':');
    if (separatorIndex <= 0 || separatorIndex === line.length - 1) {
      invalidLineCount += 1;
      return;
    }

    const english = line.slice(0, separatorIndex).trim();
    const vietnamese = line.slice(separatorIndex + 1).trim();

    if (!english || !vietnamese) {
      invalidLineCount += 1;
      return;
    }

    items.push({ english, vietnamese });
  });

  return { items, invalidLineCount };
}
