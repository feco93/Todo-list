import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack screenOptions={{
    title: 'Todo Lists',    
    headerStyle: {
      backgroundColor: '#007AFF',
    },
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontWeight: 'bold',
    },
  }} />;
}
