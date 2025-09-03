import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import useFetchUser from "../hooks/useFetchUser";

const AddUser = ({ navigation }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const {
    nombre,
    edad,
    correo,
    setNombre,
    setEdad,
    setCorreo,
    handleGuardar,
    cleanState,
  } = useFetchUser();

  const route = useRoute();

  useEffect(() => {
    const userFromParams = route.params?.user;

    if (userFromParams) {
      console.log("Usuario recibido:", userFromParams);
      setNombre(userFromParams.nombre || "");
      setEdad(String(userFromParams.edad || ""));
      setCorreo(userFromParams.correo || "");
      setEditingUser(userFromParams);
      setIsEditing(true);
    } else {
      console.log(" No se recibió el usuario desde la navegación");
      setEditingUser(null);
      setIsEditing(false);
    }
  }, [route.params]);

  const irShowUser = () => {
    navigation.navigate("ShowUser");
  };

  const cleanForm = () => {
    cleanState();
    setEditingUser(null);
    setIsEditing(false);
    irShowUser();
  };

  const handleSaveform = () => {
    handleGuardar(editingUser);
    setIsEditing(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        {isEditing ? "Actualizar Perfil" : "Crear Nuevo Usuario"}
      </Text>
      <Text style={styles.subtitle}>
        {isEditing
          ? "Modifica los datos del perfil seleccionado"
          : "Completa el formulario para crear un nuevo perfil"}
      </Text>

      <View style={styles.formCard}>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Nombre completo</Text>
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu nombre completo"
            value={nombre}
            onChangeText={setNombre}
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Edad</Text>
          <TextInput
            style={styles.input}
            placeholder="Ingresa tu edad"
            value={edad}
            onChangeText={setEdad}
            keyboardType="numeric"
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Correo electrónico</Text>
          <TextInput
            style={styles.input}
            placeholder="ejemplo@correo.com"
            value={correo}
            onChangeText={setCorreo}
            keyboardType="email-address"
            placeholderTextColor="#94A3B8"
          />
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={handleSaveform}>
          <Text style={styles.primaryButtonText}>
            {isEditing ? "Actualizar Usuario" : "Crear Usuario"}
          </Text>
        </TouchableOpacity>

        {isEditing && (
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={cleanForm}
          >
            <Text style={styles.secondaryButtonText}>Cancelar Edición</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1E293B",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },
  formCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    elevation: 8,
    shadowColor: "#1E293B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    padding: 16,
    backgroundColor: "#F8FAFC",
    color: "#1E293B",
    fontSize: 16,
    fontWeight: "500",
  },
  primaryButton: {
    backgroundColor: "#3B82F6",
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 20,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: "#F1F5F9",
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 12,
    borderWidth: 2,
    borderColor: "#E2E8F0",
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#64748B",
    fontWeight: "600",
    fontSize: 16,
  },
});

export default AddUser;