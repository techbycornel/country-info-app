import "@/global.css";
import { Stack } from "expo-router";
import { Provider } from "react-redux"
import store from "@/redux/store"
import ThemeProvider from "@/components/ThemeContext"

export default function RootLayout() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="detail" />
        </Stack>
      </ThemeProvider>
    </Provider>
  );
}
