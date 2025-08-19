import axios from "axios";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Image, TouchableOpacity, View } from "react-native";

export interface Cat {
  id: string;
  url: string;
  width: number;
  height: number;
}

export default function HomeScreen() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Função para buscar imagens de gatos na API
  async function fetchCats() {
    setLoading(true);
    try {
      const response = await axios.get<Cat[]>("https://api.thecatapi.com/v1/images/search?limit=20");
      setCats(response.data);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os gatos. Tente novamente.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCats();
  }, []);

  return (
    <View style={{ flex: 1, padding: 10 }}>
      {/* Loading */}
      {loading && <ActivityIndicator size="large" style={{ marginVertical: 20 }} />}

      {/* Lista de gatos */}
      <FlatList
        data={cats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ marginBottom: 15, alignItems: "center" }}
            onPress={() => router.push({ pathname: "/detail", params: { cat: JSON.stringify(item) } })}
          >
            <Image source={{ uri: item.url }} style={{ width: 200, height: 200, borderRadius: 10 }} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}