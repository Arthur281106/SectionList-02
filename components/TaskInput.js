import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function TaskInput({ onAddTask }) {
  const [task, setTask] = useState('');
  const [date, setDate] = useState('');

  const handleAdd = () => {
    if (task && date) {
      onAddTask(task, date);
      setTask('');
      setDate('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Digite a tarefa"
        value={task}
        onChangeText={setTask}
        style={styles.input}
      />
      <TextInput
        placeholder="Data (ex: 10/05/2026)"
        value={date}
        onChangeText={setDate}
        style={styles.input}
      />
      <Button title="Adicionar" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 8,
    padding: 8,
    borderRadius: 5
  }
});
