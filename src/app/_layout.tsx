import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: {
          backgroundColor: "#F6F7F9",
          
        },
      }}
    >
      {/* WELCOME */}
      <Stack.Screen
        name="index"
        options={{
          animation: "fade",
        }}
      />

      {/* AUTHENTICATION */}
      <Stack.Screen
        name="login"
        options={{
          animation: "slide_from_right",
        }}
      />

      <Stack.Screen
        name="signup"
        options={{
          animation: "slide_from_right",
        }}
      />

      {/* MAIN DELIVERY HOME */}
      <Stack.Screen
        name="home"
        options={{
          animation: "fade",
        }}
      />

      {/* CREATE DELIVERY */}
      <Stack.Screen
        name="create-delivery"
        options={{
          animation: "slide_from_right",
        }}
      />

      {/* CONFIRM DELIVERY */}
      <Stack.Screen
        name="confirm-delivery"
        options={{
          animation: "slide_from_bottom",
        }}
      />

      {/* DELIVERY / BOOKING STATUS */}
      <Stack.Screen
        name="booking"
        options={{
          animation: "slide_from_bottom",
        }}
      />

      {/* DELIVERY COMPLETED */}
      <Stack.Screen
        name="trip-complete"
        options={{
          animation: "slide_from_right",
        }}
      />

      {/* USER */}
      <Stack.Screen
        name="profile"
        options={{
          animation: "slide_from_right",
        }}
      />

      <Stack.Screen
        name="history"
        options={{
          animation: "slide_from_right",
        }}
      />

      <Stack.Screen
        name="settings"
        options={{
          animation: "slide_from_right",
        }}
      />
    </Stack>
  );
}
<Stack.Screen
  name="delivery-complete"
  options={{
    animation: "slide_from_right",
  }} 
/>

