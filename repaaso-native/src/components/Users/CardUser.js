import { StyleSheet, Text, View } from "react-native";
import Buttons from "../Button";

const CardUser = ({ user, deleteUser, irEditar }) => {
  return (
    <View style={styles.card}>
      <View style={styles.userHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {user.nombre ? user.nombre.charAt(0).toUpperCase() : '👤'}
          </Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.cardTitle}>{user.nombre}</Text>
          <View style={styles.detailsContainer}>
            <Text style={styles.cardText}>🎂 {user.edad} años</Text>
            <Text style={styles.cardText}>📧 {user.correo}</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.buttonsContainer}>
        <Buttons text="Eliminar" action={() => deleteUser(user.id)} />
        <Buttons text="Editar Perfil" action={() => irEditar(user)} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  listContainer: {
    paddingBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1E293B",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#64748B",
    textAlign: "center",
    marginBottom: 20,
  },
  counterText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#3B82F6",
    textAlign: "center",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    shadowColor: "#1E293B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  userHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#8B5CF6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  userInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 8,
  },
  detailsContainer: {
    gap: 4,
  },
  cardText: {
    fontSize: 14,
    color: "#64748B",
    fontWeight: "500",
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
});

export default CardUser;