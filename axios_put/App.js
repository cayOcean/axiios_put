import React, { useState, useEffect } from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import axios from "axios";

export default function App() {
  const [users, setUsers] = useState([]);
  const API = "http://TROCAR_PELO_IP_LOCAL:3000/users"; // ajuste o endpoint

  // Buscar usuários
  const fetchUsers = async () => {
    try {
      const response = await axios.get(API);
      setUsers(response.data);
    } catch (error) {
      console.error("GET erro:", error.message);
    }
  };

  // Atualizar usuário
  const updateUser = async (id) => {
    try {
      const response = await axios.put(`${API}/${id}`, {
        name: "Nome Atualizado",
        email: "email@atualizado.com",
      });
      console.log("Usuário atualizado:", response.data);
      fetchUsers(); // recarregar lista
    } catch (error) {
      console.error("PUT erro:", error.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PUT - Atualizar Usuários</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            <Text>
              {item.name} - {item.email}
            </Text>
            <Button
              title="Atualizar"
              onPress={() => updateUser(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  userCard: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#f2f2f2",
    borderRadius: 8,
  },
});
