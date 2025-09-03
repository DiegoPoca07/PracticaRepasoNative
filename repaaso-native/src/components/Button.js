import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

const Buttons = ({ text, action, variant = "primary" }) => {
  const getButtonStyle = () => {
    switch (variant) {
      case "danger":
        return [styles.boton, styles.botonDanger];
      case "secondary":
        return [styles.boton, styles.botonSecondary];
      default:
        return [styles.boton, styles.botonPrimary];
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case "secondary":
        return [styles.texto, styles.textoSecondary];
      default:
        return styles.texto;
    }
  };

  return (
    <TouchableOpacity 
      onPress={action} 
      style={getButtonStyle()}
      activeOpacity={0.8}
    >
      <Text style={getTextStyle()}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  boton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginHorizontal: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  botonPrimary: {
    backgroundColor: "#3B82F6",
    shadowColor: "#3B82F6",
  },
  botonDanger: {
    backgroundColor: "#EF4444",
    shadowColor: "#EF4444",
  },
  botonSecondary: {
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#1E293B",
  },
  texto: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  textoSecondary: {
    color: "#64748B",
  },
});

export default Buttons;