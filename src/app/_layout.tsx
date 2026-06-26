import { Stack } from 'expo-router';
import '../global.css';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ title: 'Đăng nhập', headerShown: false }} />
      <Stack.Screen name="register" options={{ title: 'Đăng ký', headerShown: false }} />
      <Stack.Screen name="search" options={{ title: 'Tìm chuyến xe' }} />
      <Stack.Screen name="trip/[id]" options={{ title: 'Chi tiết chuyến' }} />
      <Stack.Screen name="checkout" options={{ title: 'Thanh toán' }} />
      <Stack.Screen name="orders/[id]" options={{ title: 'Chi tiết vé', headerShown: false }} />
    </Stack>
  );
}
