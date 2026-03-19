import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function FilterBar({ currentFilter, setFilter, isDark }) {
  const filters = ['All', 'Active', 'Completed'];
  return (
    <View style={styles.container}>
      {filters.map(f => (
        <TouchableOpacity key={f} onPress={() => setFilter(f)} 
          style={[styles.btn, currentFilter === f && styles.activeBtn]}>
          <Text style={[isDark ? styles.darkText : styles.lightText, currentFilter === f && styles.activeText]}>{f}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'center', marginVertical: 10 },
  btn: { paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20 },
  activeBtn: { backgroundColor: '#007AFF' },
  activeText: { color: 'white', fontWeight: 'bold' },
  lightText: { color: '#333' },
  darkText: { color: '#ccc' }
});