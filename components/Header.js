import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>TO DO LIST</Text>
      <Text style={styles.emoji}>📝</Text>
      <Text style={styles.subtitle}>Lista de Tarefas</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 20,
    backgroundColor: '#4a90e2'
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#fff'
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#eee'
  },

  emoji: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#eee'
  }
});
