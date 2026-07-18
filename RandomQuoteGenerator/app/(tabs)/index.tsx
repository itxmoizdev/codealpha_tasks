import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text } from 'react-native';

import QuoteButton from '@/components/QuoteButton';
import QuoteCard from '@/components/QuoteCard';
import { quotes } from '@/data/quotes';

function getRandomIndex(excludeIndex: number, length: number): number {
  let index: number;
  do {
    index = Math.floor(Math.random() * length);
  } while (index === excludeIndex);
  return index;
}

export default function HomeScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(Math.floor(Math.random() * quotes.length));
  }, []);

  const handleNewQuote = () => {
    setCurrentIndex((prev) => getRandomIndex(prev, quotes.length));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.heading}>Daily Quotes</Text>
      <QuoteCard quote={quotes[currentIndex]} />
      <QuoteButton onPress={handleNewQuote} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1a1a2e',
    marginBottom: 32,
    letterSpacing: 0.5,
  },
});
