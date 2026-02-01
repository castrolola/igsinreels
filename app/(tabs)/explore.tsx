import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      // 1. Cambiamos los colores a transparente o al color de fondo de tu app
      headerBackgroundColor={{ light: 'transparent', dark: 'transparent' }}
      headerImage={
        // 2. Dejamos esto vacío o con un View pequeño para que no aparezca el icono gris
        <ThemedView style={{ flex: 1, backgroundColor: 'transparent' }} />
      }>
      
      {/* El resto del contenido sigue igual */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>
          Explore
        </ThemedText>
      </ThemedView>
      {/* ... resto del código */}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  // Espaciador para que el título no quede pegado arriba de todo
  headerSpacer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
});