import { Image, StyleSheet, Text, View } from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://i.pravatar.cc/300",
        }}
        style={styles.avatar}
      />

      <Text style={styles.name}>John Doe</Text>
      <Text style={styles.email}>john.doe@example.com</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Member Since:</Text>
        <Text style={styles.value}>January 2024</Text>

        <Text style={styles.label}>Account Type:</Text>
        <Text style={styles.value}>Basic User</Text>

        <Text style={styles.label}>App Version:</Text>
        <Text style={styles.value}>1.0.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    alignItems: "center",
    paddingTop: 80,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#F8FAFC",
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: "#94A3B8",
    marginBottom: 24,
  },
  section: {
    width: "80%",
    backgroundColor: "#1E293B",
    padding: 20,
    borderRadius: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#E2E8F0",
    marginTop: 12,
  },
  value: {
    fontSize: 15,
    color: "#94A3B8",
  },
});
