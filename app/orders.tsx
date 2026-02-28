import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";


export default function Orders() {
  const params = useLocalSearchParams<{ product?: string }>();
  const [orders, setOrders] = useState<string[]>([]);

  // Add product from params when screen loads
  useEffect(() => {
    if (params.product) {
      setOrders((prev) => [...prev, params.product!]);
    }
  }, [params.product]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Orders Screen</Text>
      {orders.length === 0 ? (
        <Text style={styles.empty}>No orders yet.</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item, index) => `${item}-${index}`}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardText}>{item}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F4F6F8" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  empty: { fontSize: 16, color: "#888" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  cardText: { fontSize: 16, color: "#333" },
});