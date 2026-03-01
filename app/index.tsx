import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable, // Better than TouchableOpacity for modern feel
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);

  const [products, setProducts] = useState([
    { id: "1", name: "Wireless Headphones", price: "$99" },
    { id: "2", name: "Smart Watch", price: "$149" },
    { id: "3", name: "Gaming Mouse", price: "$59" },
  ]);

  const addProduct = (name: string) => {
    const newProduct = { id: Date.now().toString(), name, price: "$0" };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleOrder = (productName: string) => {
    Alert.alert(
      "Confirm Order",
      `Would you like to add ${productName} to your cart?`,
      [
        { text: "Not now", style: "cancel" },
        { 
          text: "Order Now", 
          onPress: () => router.push(`/orders?product=${encodeURIComponent(productName)}`) 
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={require("../assets/images/GettyImages-1351969920-50bc56a6de284580ae75c31cd182bf9f.jpg")}
        style={styles.backgroundImage}
      >
        <View style={styles.darkOverlay}>
          <ScrollView 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Header Section */}
            <View style={styles.header}>
              <Text style={styles.welcomeText}>Good Morning,</Text>
              <Text style={styles.title}>Discovery</Text>
            </View>

            <View style={styles.heroCard}>
              <Image
                source={require("../assets/images/OIP.webp")}
                style={styles.heroImage}
              />
              <View style={styles.heroBadge}>
                <Text style={styles.badgeText}>New Arrival</Text>
              </View>
            </View>

            <SearchBar onAddProduct={addProduct} />

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Featured Products</Text>
              <Pressable>
                <Text style={styles.seeAllText}>See All</Text>
              </Pressable>
            </View>

            <FlatList
              data={products}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <Pressable
                  style={({ pressed }) => [
                    styles.productCard,
                    pressed && { transform: [{ scale: 0.98 }] }
                  ]}
                  onPress={() => handleOrder(item.name)}
                >
                  <View style={styles.productInfo}>
                    <Text style={styles.productName}>{item.name}</Text>
                    <Text style={styles.productPrice}>{item.price || '$0.00'}</Text>
                  </View>
                  <View style={styles.addButtonIcon}>
                    <Text style={styles.plusSign}>+</Text>
                  </View>
                </Pressable>
              )}
            />

            <View style={styles.buttonContainer}>
              <Pressable
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.buttonPressed
                ]}
                onPress={() => router.push("/orders")}
              >
                <Text style={styles.primaryButtonText}>View My Orders</Text>
              </Pressable>

              <Pressable
                style={styles.secondaryButton}
                onPress={() => setModalVisible(true)}
              >
                <Text style={styles.secondaryButtonText}>Quick Settings</Text>
              </Pressable>
            </View>

            <Modal visible={modalVisible} transparent animationType="slide">
              <View style={styles.modalOverlay}>
                <View style={styles.modalBox}>
                  <View style={styles.modalHandle} />
                  <Text style={styles.modalTitle}>Menu Options</Text>
                  <Text style={styles.modalBody}>Customize your viewing experience here.</Text>
                  
                  <Pressable
                    style={styles.closeButton}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.closeButtonText}>Dismiss</Text>
                  </Pressable>
                </View>
              </View>
            </Modal>
          </ScrollView>
        </View>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  darkOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)", // Darkened for text legibility
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  welcomeText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "white",
    marginTop: 4,
  },
  heroCard: {
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 24,
    backgroundColor: "#222",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  heroImage: {
    width: "100%",
    height: 200,
    opacity: 0.9,
  },
  heroBadge: {
    position: "absolute",
    top: 16,
    left: 16,
    backgroundColor: "#3B82F6",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 32,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "white",
  },
  seeAllText: {
    color: "#3B82F6",
    fontWeight: "600",
  },
  productCard: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.12)",
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
  productPrice: {
    fontSize: 14,
    color: "rgba(255,255,255,0.6)",
    marginTop: 4,
  },
  addButtonIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  plusSign: {
    color: "white",
    fontSize: 20,
    fontWeight: "300",
  },
  buttonContainer: {
    marginTop: 24,
  },
  primaryButton: {
    backgroundColor: "white",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  primaryButtonText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 16,
  },
  secondaryButton: {
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 8,
  },
  secondaryButtonText: {
    color: "rgba(255,255,255,0.6)",
    fontWeight: "600",
    fontSize: 15,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end", // Bottom sheet style
  },
  modalBox: {
    backgroundColor: "#1A1A1A",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 30,
    alignItems: "center",
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 2,
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "white",
    marginBottom: 10,
  },
  modalBody: {
    color: "rgba(255,255,255,0.6)",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },
  closeButton: {
    backgroundColor: "#333",
    paddingVertical: 14,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  closeButtonText: {
    color: "white",
    fontWeight: "600",
  },
});