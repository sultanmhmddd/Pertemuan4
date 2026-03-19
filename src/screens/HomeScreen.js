import React, { useContext } from 'react';
import { 
  SafeAreaView, 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  StatusBar, 
  Platform 
} from 'react-native';
import { TodoContext } from '../context/TodoContext';
import { useTodos } from '../hooks/UseTodos';
import { useFilter } from '../hooks/UseFilter';
import AddTodoFrom from '../components/AddTodoFrom';
import FilterBar from '../components/FilterBar';
import TodoList from '../components/TodoList';

export default function HomeScreen() {
  const { isDarkMode, toggleTheme } = useContext(TodoContext);
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  const { filter, setFilter, filteredTodos } = useFilter(todos);

  return (
    <View style={[styles.mainContainer, isDarkMode ? styles.darkBg : styles.lightBg]}>
      <StatusBar 
        barStyle={isDarkMode ? "light-content" : "dark-content"} 
        backgroundColor="transparent" 
        translucent 
      />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={[styles.title, isDarkMode ? styles.whiteText : styles.blackText]}>
            My Todo App
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <AddTodoFrom onAdd={addTodo} isDark={isDarkMode} />
          <FilterBar currentFilter={filter} setFilter={setFilter} isDark={isDarkMode} />
          <TodoList data={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} isDark={isDarkMode} />
        </View>

        <TouchableOpacity 
          onPress={toggleTheme} 
          style={[styles.themeBtnFloating, isDarkMode ? styles.darkBtn : styles.lightBtn]}
        >
          <Text style={{ fontSize: 24 }}>{isDarkMode ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    marginTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 0,
  },
  header: { 
    paddingHorizontal: 20,
    paddingBottom: 10,
    alignItems: 'flex-start', 
  },

  themeBtnFloating: { 
    position: 'absolute',
    bottom: 30,
    left: 20,   
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  lightBtn: { backgroundColor: '#FFF' },
  darkBtn: { backgroundColor: '#333' },
  lightBg: { backgroundColor: '#F8F9FA' },
  darkBg: { backgroundColor: '#121212' },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold',
  },
  whiteText: { color: '#fff' },
  blackText: { color: '#000' }
});