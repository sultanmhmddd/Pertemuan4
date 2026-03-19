import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TodoItem({ item, onToggle, onDelete, isDark }) {
  return (
    <View style={[styles.item, isDark ? styles.darkItem : styles.lightItem]}>
      <TouchableOpacity onPress={() => onToggle(item.id)} style={{ flex: 1 }}>
        <Text style={[
          isDark ? styles.darkText : styles.lightText,
          item.completed && styles.completedText
        ]}>
          {item.completed ? '✅ ' : '⭕ '} {item.text}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => onDelete(item.id)}>
        <Text style={{ color: '#FF3B30', fontWeight: 'bold' }}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', padding: 15, marginHorizontal: 20, marginVertical: 5, borderRadius: 10, alignItems: 'center' },
  lightItem: { backgroundColor: '#fff', elevation: 2 },
  darkItem: { backgroundColor: '#1E1E1E' },
  lightText: { color: '#333', fontSize: 16 },
  darkText: { color: '#EEE', fontSize: 16 },
  completedText: { textDecorationLine: 'line-through', color: '#888' }
});