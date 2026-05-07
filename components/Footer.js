import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.text}>Arthur Linsingen</Text>
      <Text style={styles.text}>07/05/2026</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    padding: 15,
    backgroundColor: '#f2f2f2',
    alignItems: 'center'
  },
  logo: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  text: {
    fontSize: 14,
    color: '#555'
  }
});
