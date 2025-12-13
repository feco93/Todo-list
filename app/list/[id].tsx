import { AntDesign, Fontisto } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTodos } from '../context/TodoContext';

export default function ListDetail() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { getList, toggleItem } = useTodos();
    const list = getList(String(id));
    const [showCompleted, setShowCompleted] = useState(false);

    const nonCompleted = useMemo(() => list?.items.filter((i) => !i.completed) ?? [], [list]);
    const completed = useMemo(() => list?.items.filter((i) => i.completed) ?? [], [list]);

    if (!list) {
        return (
            <View style={styles.container}>
                <Text>List not found</Text>
                <Pressable onPress={() => router.back()} style={styles.backBtn}>
                    <Text style={styles.backText}>Back</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: list.name }} />

            <FlatList
                data={nonCompleted}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Pressable onPress={() => toggleItem(list.id, item.id)} style={styles.checkbox}>
                            <Fontisto name={'checkbox-passive'} size={22} color="#007AFF" />
                        </Pressable>
                        <Text style={styles.itemText}>{item.title}</Text>
                    </View>
                )}
                ListFooterComponent={() => (
                    <View style={{ paddingBottom: 24 }}>
                        <Pressable style={styles.completedHeader} onPress={() => setShowCompleted((s) => !s)}>
                            <Text style={styles.completedTitle}>Completed ({completed.length})</Text>
                            <AntDesign name={showCompleted ? 'up' : 'down'} size={16} color="#666" />
                        </Pressable>
                        {showCompleted && (
                            <View style={{ marginTop: 8 }}>
                                {completed.map((it) => (
                                    <View key={it.id} style={styles.row}>
                                        <Pressable onPress={() => toggleItem(list.id, it.id)} style={styles.checkbox}>
                                            {<Fontisto name={'checkbox-active' as any} size={22} color="#007AFF" />}
                                        </Pressable>
                                        <Text style={[styles.itemText, styles.completedText]}>{it.title}</Text>
                                    </View>
                                ))}
                            </View>
                        )}
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', paddingHorizontal: 16, paddingTop: 16 },
    sectionTitle: { fontSize: 18, fontWeight: '600', marginVertical: 12 },
    row: { flexDirection: 'row',  paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
    checkbox: { width: 36, alignItems: 'center', justifyContent: 'center' },
    itemText: { fontSize: 18, color: '#111' },
    completedText: { color: '#999', textDecorationLine: 'line-through' },
    completedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
    completedTitle: { fontSize: 16, color: '#444', fontWeight: '600' },
    backBtn: { marginTop: 16, padding: 12, backgroundColor: '#eee', borderRadius: 8 },
    backText: { color: '#333' },
});
