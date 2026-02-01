import * as SplashScreen from 'expo-splash-screen';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

SplashScreen.preventAutoHideAsync();

export default function Page() {
  const [isReady, setIsReady] = useState(false);

  const hideDistractions = `
    (function() {
      const clean = () => {
        const toDelete = ['a[href*="/reels/"]', 'a[href*="/explore/"]', 'a[href*="threads.net"]'];
        toDelete.forEach(s => document.querySelectorAll(s).forEach(el => el.remove()));
        
        // Ponemos el "+" en blanco
        document.querySelectorAll('svg[aria-label*="Añadir"]').forEach(i => {
          i.style.color = 'white'; i.style.fill = 'white';
        });
      };
      // Forzamos que la web no se vea hasta que estemos listos
      document.body.style.backgroundColor = 'white';
      setInterval(clean, 500);
    })();
    true;
  `;

  return (
    <SafeAreaView style={styles.container}>
      <WebView 
        source={{ uri: 'https://www.instagram.com' }}
        injectedJavaScript={hideDistractions}
        // Mientras isReady es false, la WebView tiene opacidad 0 (invisible)
        style={{ flex: 1, opacity: isReady ? 1 : 0 }}
        onLoadEnd={() => {
          // Esperamos 2 segundos para que tu logo tape todo el proceso
          setTimeout(async () => {
            setIsReady(true);
            await SplashScreen.hideAsync();
          }, 2000);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
});