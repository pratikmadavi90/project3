import { Stack } from "expo-router";
import { CartProvider } from "../context/CartContext";

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
<Stack.Screen name="login" />
<Stack.Screen name="otp" />
<Stack.Screen name="(tabs)" />
<Stack.Screen name="product-detail" />
      </Stack>
    </CartProvider>
  );
}