import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  
  // Este es el script que "limpia" la interfaz de Instagram
  const hideDistractions = `
    (function() {
      const cleanIG = () => {
        // Lista de elementos a ocultar: Reels, Explorar y sus iconos
        const selectors = [
          'a[href*="/reels/"]', 
          'a[href*="/explore/"]',
          'svg[aria-label="Reels"]',
          'svg[aria-label="Explorar"]',
          'svg[aria-label="Reels"]',
          'div[role="menuitem"] a[href*="/reels/"]'
        ];
        
        selectors.forEach(selector => {
          document.querySelectorAll(selector).forEach(el => {
            // Buscamos el contenedor para borrar el botón completo
            const container = el.closest('div') || el;
            container.style.display = 'none';
          });
        });

        // Ocultar también secciones de video que digan "Reels" en el texto
        const spans = document.querySelectorAll('span');
        spans.forEach(span => {
          if (span.innerText === 'Reels') {
            const section = span.closest('div');
            if (section) section.style.display = 'none';
          }
        });
      };

      // Se ejecuta cada 1 segundo para limpiar contenido nuevo al scrollear
      setInterval(cleanIG, 1000);
    })();
    true; 
  `;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <WebView 
        source={{ uri: 'https://www.instagram.com' }}
        injectedJavaScript={hideDistractions}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});