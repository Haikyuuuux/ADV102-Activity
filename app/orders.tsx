import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from "react-native";

export default function Orders() {
  const params = useLocalSearchParams<{ product?: string }>();
  const router = useRouter();
  const [orders, setOrders] = useState<string[]>([]);

  useEffect(() => {
    if (params.product) {
      // Logic check: Prevents duplicate entries if the screen re-renders
      setOrders((prev) => {
        if (prev.includes(params.product!)) return prev;
        return [params.product!, ...prev];
      });
    }
  }, [params.product]);

  const renderOrderCard = ({ item }: { item: string }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderIconBox}>
        <Text style={styles.packageIcon}>📦</Text>
      </View>
      <View style={styles.orderMeta}>
        <Text style={styles.productName}>{item}</Text>
        <Text style={styles.statusText}>Processing • Today</Text>
      </View>
      <View style={styles.priceTag}>
        <Text style={styles.priceText}>Paid</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        {/* Custom Header Navigation */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backArrow}>←</Text>
          </Pressable>
          <Text style={styles.title}>My Orders</Text>
          <View style={{ width: 40 }} /> {/* Layout Spacer */}
        </View>

        {orders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyCircle}>
              <Text style={styles.emptyEmoji}>🛒</Text>
            </View>
            <Text style={styles.emptyTitle}>No orders found</Text>
            <Text style={styles.emptySubtitle}>
              Looks like you haven't ordered anything yet. Go back and find something cool!
            </Text>
            <Pressable 
              style={styles.browseButton} 
              onPress={() => router.replace("/")}
            >
              <Text style={styles.browseButtonText}>Browse Products</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={orders}
            contentContainerStyle={styles.listContent}
            keyExtractor={(item, index) => `${item}-${index}`}
            renderItem={renderOrderCard}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F5F5F7",
    justifyContent: "center",
    alignItems: "center",
  },
  backArrow: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1D1D1F",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1D1D1F",
    letterSpacing: -0.5,
  },
  listContent: {
    paddingTop: 10,
    paddingBottom: 30,
  },
  orderCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    // Human touch: Using a very soft "Neumorphic" shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  orderIconBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: "#F5F5F7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  packageIcon: {
    fontSize: 24,
  },
  orderMeta: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1D1D1F",
    marginBottom: 4,
  },
  statusText: {
    fontSize: 13,
    color: "#8E8E93",
  },
  priceTag: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  priceText: {
    color: "#4CAF50",
    fontSize: 12,
    fontWeight: "700",
  },
  // Empty State Styles
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#F5F5F7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  emptyEmoji: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1D1D1F",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 30,
  },
  browseButton: {
    backgroundColor: "#1D1D1F",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
  },
  browseButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});