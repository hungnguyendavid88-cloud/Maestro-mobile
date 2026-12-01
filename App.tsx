import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

interface Todo {
  id: number;
  title: string;
  done: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<readonly Todo[]>([]);
  const [draft, setDraft] = useState('');

  const addTodo = () => {
    const title = draft.trim();
    if (!title) return;
    setTodos((prev) => [...prev, { id: Date.now(), title, done: false }]);
    setDraft('');
  };

  const toggleTodo = (id: number) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Todos</Text>
      <View style={styles.row}>
        <TextInput
          testID="todo-input"
          style={styles.input}
          placeholder="What needs doing?"
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={addTodo}
        />
        <Pressable testID="add-button" style={styles.button} onPress={addTodo}>
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
      </View>
      {todos.length === 0 && <Text testID="empty-state">No todos yet</Text>}
      <FlatList
        data={todos}
        keyExtractor={(t) => String(t.id)}
        renderItem={({ item }) => (
          <Pressable testID={`todo-${item.title}`} onPress={() => toggleTodo(item.id)}>
            <Text style={[styles.item, item.done && styles.done]}>
              {item.done ? '✓ ' : '○ '}
              {item.title}
            </Text>
          </Pressable>
        )}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, paddingTop: 64 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 16 },
  row: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
  button: { backgroundColor: '#2563eb', borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
  item: { fontSize: 18, paddingVertical: 8 },
  done: { textDecorationLine: 'line-through', color: '#888' },
});
