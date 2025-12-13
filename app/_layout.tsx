import { Stack } from "expo-router";
import { TodoProvider } from './context/TodoContext';

export default function RootLayout() {
  return (
    <TodoProvider>
      <Stack
        screenOptions={{
          title: 'Todo Lists',
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 24,
          },
        }}
      />
    </TodoProvider>
  );
}
