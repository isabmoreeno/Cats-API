import { useLocalSearchParams } from "expo-router";
import { Image, Text, View } from "react-native";
import { Cat } from "./index";

export default function DetailScreen() {
  // Recupera os parâmetros enviados pela rota
  const { cat } = useLocalSearchParams();
  const parsedCat: Cat = JSON.parse(cat as string);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
      {/* Imagem do gato */}
      <Image
        source={{ uri: parsedCat.url }}
        style={{ width: 300, height: 300, borderRadius: 15, marginBottom: 20 }}
      />

      {/* Informações */}
      <Text>ID: {parsedCat.id}</Text>
      <Text>Width: {parsedCat.width}px</Text>
      <Text>Height: {parsedCat.height}px</Text>
    </View>
  );
}