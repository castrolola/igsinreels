import { Stack } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Stack
      screenOptions={{
        // Oculta la barra de título (header)
        headerShown: false, 
      }}>
      {/* Al usar Stack en lugar de Tabs, la barra inferior (tabBar) 
         desaparece automáticamente. Solo se mostrará el archivo index.
      */}
      <Stack.Screen name="index" />
    </Stack>
  );
}