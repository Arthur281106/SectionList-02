import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import Header from './components/Header';
import Footer from './components/Footer';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

export default function App() {
  const [tasks, setTasks] = useState({});

  const addTask = (task, date) => {
    setTasks(prev => {
      const updated = { ...prev };
      if (!updated[date]) updated[date] = [];
      updated[date].push(task);
      return updated;
    });
  };

  const deleteTask = (task, date) => {
    setTasks(prev => {
      const updated = { ...prev };
      updated[date] = updated[date].filter(t => t !== task);
      if (updated[date].length === 0) delete updated[date];
      return updated;
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <TaskInput onAddTask={addTask} />
      <TaskList tasks={tasks} onDeleteTask={deleteTask} />
      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
