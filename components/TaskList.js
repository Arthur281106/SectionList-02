import React from 'react';
import { SectionList, Text, View, Alert, StyleSheet, TouchableOpacity } from 'react-native';

export default function TaskList({ tasks, onDeleteTask }) {
  const sections = Object.keys(tasks)
    .sort()
    .map(date => ({
      title: date,
      data: tasks[date]
    }));

  const handlePress = (task, date) => {
    Alert.alert(
      "Excluir tarefa",
      `Deseja excluir "${task}"?`,
      [
        { text: "Não", style: "cancel" },
        { text: "Sim", onPress: () => onDeleteTask(task, date) }
      ]
    );
  };

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item, index) => item + index}
      renderItem={({ item, section }) => (
        <TouchableOpacity onPress={() => handlePress(item, section.title)}>
          <View style={styles.item}>
            <Text>{item}</Text>
          </View>
        </TouchableOpacity>
      )}
      renderSectionHeader={({ section: { title } }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    backgroundColor: '#ddd',
    padding: 8
  },
  sectionTitle: {
    fontWeight: 'bold'
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  }
});
