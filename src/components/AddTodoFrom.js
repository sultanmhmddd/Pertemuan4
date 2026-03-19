import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function AddTodoFrom({ onAdd, isDark }) {
  const [text, setText] = useState('');
  return (
    <View style={styles.container}>
      <TextInput 
        style={[styles.input, isDark ? styles.darkInput : styles.lightInput]} 
        value={text} 
        onChangeText={setText} 
        placeholder="Apa yang ingin dikerjakan?"
        placeholderTextColor={isDark ? "#888" : "#999"}
      />
      <TouchableOpacity style={styles.addBtn} onPress={() => { onAdd(text); setText(''); }}>
        <Text style={styles.addText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 20 },
  input: { flex: 1, height: 45, borderRadius: 10, paddingHorizontal: 15, borderWidth: 1 },
  lightInput: { backgroundColor: '#fff', borderColor: '#ddd' },
  darkInput: { backgroundColor: '#333', borderColor: '#555', color: '#fff' },
  addBtn: { backgroundColor: '#007AFF', marginLeft: 10, width: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  addText: { color: 'white', fontSize: 24 }
});