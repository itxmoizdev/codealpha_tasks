import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Quote } from '@/data/quotes';

type Props = {
  quote: Quote;
};

export default function QuoteCard({ quote }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.quoteText}>"{quote.text}"</Text>
      <Text style={styles.authorText}>— {quote.author}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 28,
    marginHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    alignItems: 'center',
  },
  quoteText: {
    fontSize: 18,
    fontStyle: 'italic',
    color: '#1a1a2e',
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 16,
  },
  authorText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6c63ff',
    textAlign: 'center',
  },
});
