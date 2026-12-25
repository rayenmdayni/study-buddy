import { StyleSheet, Text, View } from 'react-native';

import { Message } from '@/lib/ai';

type Flashcard = {
  question: string;
  answer: string;
};

function parseFlashcards(content: string): Flashcard[] | null {
  try {
    const cleaned = content
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '');
    const parsed = JSON.parse(cleaned);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    const valid = parsed.every(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.question === 'string' &&
        typeof item.answer === 'string',
    );
    return valid ? (parsed as Flashcard[]) : null;
  } catch {
    return null;
  }
}

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  const cards = !isUser ? parseFlashcards(message.content) : null;

  if (cards) {
    return (
      <View style={styles.cardsContainer}>
        {cards.map((card, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.cardLabel}>Q{index + 1}</Text>
            <Text style={styles.cardQuestion}>{card.question}</Text>
            <Text style={styles.cardAnswer}>{card.answer}</Text>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View style={[styles.bubble, isUser ? styles.user : styles.assistant]}>
      <Text style={isUser ? styles.userText : styles.assistantText}>{message.content}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '85%',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  user: {
    alignSelf: 'flex-end',
    backgroundColor: '#4f46e5',
  },
  assistant: {
    alignSelf: 'flex-start',
    backgroundColor: '#eef2ff',
    borderWidth: 1,
    borderColor: '#c7d2fe',
  },
  userText: {
    color: '#ffffff',
    fontSize: 16,
  },
  assistantText: {
    color: '#1e1b4b',
    fontSize: 16,
  },
  cardsContainer: {
    alignSelf: 'stretch',
    gap: 8,
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#c7d2fe',
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4f46e5',
  },
  cardQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  cardAnswer: {
    fontSize: 15,
    color: '#374151',
  },
});
