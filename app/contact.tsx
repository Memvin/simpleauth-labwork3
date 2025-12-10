import { StyleSheet, Text, View } from "react-native";

export default function Contact() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>

      <Text style={styles.label}>Email:</Text>
      <Text style={styles.value}>support@simpleauth.com</Text>

      <Text style={styles.label}>Phone:</Text>
      <Text style={styles.value}>+61 400 000 000</Text>

      <Text style={styles.label}>Website:</Text>
      <Text style={styles.value}>www.simpleauth.app</Text>

      <Text style={styles.footer}>
        Thank you for using SimpleAuth!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#F8FAFC",
    textAlign: "center",
    marginBottom: 24,
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    color: "#E2E8F0",
    marginTop: 12,
  },
  value: {
    fontSize: 16,
    color: "#94A3B8",
    marginBottom: 8,
  },
  footer: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginTop: 32,
  },
});
