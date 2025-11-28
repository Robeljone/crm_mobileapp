import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from 'expo-image';
import { useRouter } from "expo-router";
import { Button, StyleSheet, View } from "react-native";
export default function HomeScreen() {
  const router = useRouter();
  const handleLogout = async () => {
    await AsyncStorage.removeItem("auth_token");
    router.replace("/Login"); // go back to login screen
  };
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/logo_img.jpg')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Profile</ThemedText>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Button title="Sign Out" onPress={handleLogout} />
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 250,
    width: 360,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
