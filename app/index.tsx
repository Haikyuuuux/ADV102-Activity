import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);


  const [products, setProducts] = useState([
    { id: "1", name: "Wireless Headphones" },
    { id: "2", name: "Smart Watch" },
    { id: "3", name: "Gaming Mouse" },
  ]);

  const addProduct = (name: string) => {
    const newProduct = { id: Date.now().toString(), name };
    setProducts((prev) => [newProduct, ...prev]);
  };


  const closeModal = () => {
    setModalVisible(false);
    Alert.alert("Modal Closed", "You have closed the modal.");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Home Screen</Text>

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
          }}
          style={styles.image}
        />

        <SearchBar onAddProduct={addProduct} />

        <Text style={styles.sectionTitle}>Featured Products</Text>

        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.7}
              onPress={() =>
            Alert.alert(
               "Order Product",
                `Do you want to order ${item.name}?`,
      [
               { text: "Cancel", style: "cancel" },
        {
             text: "Yes",
               onPress: () => {
            router.push(`/orders?product=${encodeURIComponent(item.name)}`);
          },
        },
      ]
    )
  }
>
  <Text style={styles.cardText}>{item.name}</Text>
</TouchableOpacity>
          )}
        />

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/orders")}
        >
          <Text style={styles.primaryButtonText}>Go to Orders</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.secondaryButtonText}>Show Modal</Text>
        </TouchableOpacity>

        <Modal visible={modalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>This is a modal</Text>

              <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F4F6F8",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#222",
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#444",
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
  },
  cardText: {
    fontSize: 16,
    color: "#333",
  },
  primaryButton: {
    backgroundColor: "#3B82F6",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  primaryButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#3B82F6",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  secondaryButtonText: {
    color: "#3B82F6",
    fontWeight: "600",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 15,
    width: "80%",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 20,
    fontWeight: "600",
  },
  closeButton: {
    backgroundColor: "#EF4444",
    padding: 10,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  closeButtonText: {
    color: "white",
    fontWeight: "600",
  },
});