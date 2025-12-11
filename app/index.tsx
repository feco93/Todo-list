import { AntDesign } from "@expo/vector-icons";
import BottomSheetModal, { BottomSheetView } from '@gorhom/bottom-sheet';
import { useRef, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
}

interface TodoList {
  id: string;
  name: string;
  items: TodoItem[];
}

export default function Index() {
  const insets = useSafeAreaInsets();
  const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newListName, setNewListName] = useState("");
  const inputRef = useRef<TextInput>(null);
  const modalRef = useRef<BottomSheetModal | null>(null);
  const [todoLists, setTodoLists] = useState<TodoList[]>([
    {
      id: "1",
      name: "Shopping",
      items: [
        { id: "1-1", title: "Milk", completed: true },
        { id: "1-2", title: "Bread", completed: true },
        { id: "1-3", title: "Eggs", completed: false },
        { id: "1-4", title: "Cheese", completed: false },
        { id: "1-5", title: "Butter", completed: true },
        { id: "1-6", title: "Yogurt", completed: false },
        { id: "1-7", title: "Juice", completed: false },
        { id: "1-8", title: "Coffee", completed: false },
        { id: "1-9", title: "Tea", completed: false },
        { id: "1-10", title: "Honey", completed: false },
      ],
    },
    {
      id: "2",
      name: "Work",
      items: [
        { id: "2-1", title: "Email clients", completed: true },
        { id: "2-2", title: "Review PR", completed: true },
        { id: "2-3", title: "Meeting at 2pm", completed: false },
        { id: "2-4", title: "Update docs", completed: false },
      ],
    },
    {
      id: "3",
      name: "Home",
      items: [
        { id: "3-1", title: "Clean kitchen", completed: true },
        { id: "3-2", title: "Laundry", completed: false },
      ],
    },
  ]);

  const handleAddTodoList = () => {
    setIsCreating(true);
    setNewListName("");
    // Focus the input after state update
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const handleSaveNewList = () => {
    if (newListName.trim()) {
      const newList: TodoList = {
        id: Date.now().toString(),
        name: newListName.trim(),
        items: [],
      };
      setTodoLists((prev) => [...prev, newList]);
      setIsCreating(false);
      setNewListName("");
    } else {
      // If name is empty, do not create and just reset
      setIsCreating(false);
      setNewListName("");
    }
  };

  const handleOpenMenu = (listId: string) => {
    setSelectedListId(listId);
    modalRef.current?.expand();
  };

  const handleRename = () => {
    // Implementation will be added later
    console.log("Rename list:", selectedListId);
    modalRef.current?.collapse();
  };

  const handleDelete = () => {
    if (selectedListId) {
      setTodoLists((prev) =>
        prev.filter((list) => list.id !== selectedListId)
      );
    }
    modalRef.current?.collapse();
  };

  const renderTodoListItem = ({ item }: { item: TodoList }) => {
    const completedCount = item.items.filter((i) => i.completed).length;
    const totalCount = item.items.length;

    return (
      <View
        style={{
          marginHorizontal: 16,
          marginVertical: 8,
          borderRadius: 12,
          backgroundColor: "#fff",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 3,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 16,
            paddingVertical: 14,
          }}
        >
          <Text style={{ fontSize: 22, fontWeight: "400", color: "#000000" }}>
            {item.name} {completedCount}/{totalCount}
          </Text>
          <Pressable
            onPress={() => handleOpenMenu(item.id)}
            style={{ padding: 8 }}
          >
            <AntDesign name="ellipsis" size={24} color="#666" />
          </Pressable>
        </View>
      </View>
    );
  };

  const renderNewListCard = () => {
    return (
      <View
        style={{
          marginHorizontal: 16,
          marginVertical: 8,
          borderRadius: 12,
          backgroundColor: "#fff",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 3,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 14,
          }}
        >
          <TextInput
            ref={inputRef}
            placeholder="Enter list name..."
            value={newListName}
            onChangeText={setNewListName}
            onSubmitEditing={handleSaveNewList}
            onBlur={handleSaveNewList}
            returnKeyType="done"
            placeholderTextColor="#999"
            style={{
              fontSize: 16,
              color: "#333",
              padding: 0,
            }}
          />
        </View>
      </View>
    );
  };

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
        <FlatList
          data={todoLists}
          renderItem={renderTodoListItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: 12 }}
          ListFooterComponent={
            isCreating ? (
              <View style={{ marginBottom: 16 }}>
                {renderNewListCard()}
              </View>
            ) : null
          }
          ListEmptyComponent={
            !isCreating ? (
              <View style={{ alignItems: "center", marginTop: 40 }}>
                <Text style={{ fontSize: 16, color: "#999" }}>
                  No todo lists yet
                </Text>
              </View>
            ) : null
          }
        />

        {/* Context Menu Modal */}
        <BottomSheetModal
          ref={modalRef}
          enableDynamicSizing={true}
          enablePanDownToClose={true}
          index={-1}
        >
          <BottomSheetView style={{ paddingTop: 12, paddingBottom: 12 }}>
            <Pressable
              onPress={handleRename}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 16,
                paddingVertical: 14,
              }}
            >
              <AntDesign
                name="edit"
                size={20}
                color="#007AFF"
                style={{ marginRight: 12 }}
              />
              <Text style={{ fontSize: 16, color: "#007AFF" }}>Rename</Text>
            </Pressable>

            <Pressable
              onPress={handleDelete}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 16,
                paddingVertical: 14,
              }}
            >
              <AntDesign
                name="delete"
                size={20}
                color="#FF3B30"
                style={{ marginRight: 12 }}
              />
              <Text style={{ fontSize: 16, color: "#FF3B30" }}>Delete</Text>
            </Pressable>
          </BottomSheetView>
        </BottomSheetModal>

        {/* Floating Action Button */}
        <Pressable
          onPress={handleAddTodoList}
          style={{
            position: "absolute",
            bottom: 16 + insets.bottom,
            right: 16,
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: "#007AFF",
            justifyContent: "center",
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          <AntDesign name="plus" size={28} color="#fff" />
        </Pressable>
    </GestureHandlerRootView >
  );
}
