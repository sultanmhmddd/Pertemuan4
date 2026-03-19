import { FlatList, View, Text } from 'react-native';
import TodoItem from './TodoItem';

export default function TodoList({ data, onToggle, onDelete, isDark }) {
  if (data.length === 0) {
    return (
      <View style={{ alignItems: 'center', marginTop: 50 }}>
        <Text style={{ color: isDark ? '#888' : '#999' }}>Tidak ada tugas.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TodoItem 
          item={item} 
          onToggle={onToggle} 
          onDelete={onDelete} 
          isDark={isDark} 
        />
      )}
      contentContainerStyle={{ paddingBottom: 20 }}
    />
  );
}