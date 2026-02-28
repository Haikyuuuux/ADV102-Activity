import React, { useState } from "react";
import { View, TextInput, StyleSheet, Button } from "react-native";

interface SearchBarProps {
  onAddProduct: (productName: string) => void;
}

export default function SearchBar({ onAddProduct }: SearchBarProps) {
  const [search, setSearch] = useState("");

  const handleAdd = () => {
    if (search.trim() !== "") {
      onAddProduct(search.trim());
      setSearch(""); // clear input
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Add a product..."
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />
      <Button title="Add" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    marginRight: 10,
  },
});