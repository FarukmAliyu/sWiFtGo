import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color="#111111"
          />
        </Pressable>

        <Text style={styles.title}>Profile</Text>

        <View style={styles.spacer} />
      </View>

      <View style={styles.content}>
        <View style={styles.avatar}>
          <Ionicons
            name="person"
            size={40}
            color="#FFFFFF"
          />
        </View>

        <Text style={styles.name}>SwiftGo Customer</Text>

        <Text style={styles.subtitle}>
          Manage your delivery account
        </Text>

        <Pressable style={styles.option}>
          <Ionicons
            name="person-outline"
            size={22}
            color="#111111"
          />

          <Text style={styles.optionText}>
            Personal information
          </Text>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#999999"
          />
        </Pressable>

        <Pressable
          style={styles.option}
          onPress={() => router.push("/history")}
        >
          <Ionicons
            name="cube-outline"
            size={22}
            color="#111111"
          />

          <Text style={styles.optionText}>
            Delivery history
          </Text>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#999999"
          />
        </Pressable>

        <Pressable
          style={styles.option}
          onPress={() => router.push("/settings")}
        >
          <Ionicons
            name="settings-outline"
            size={22}
            color="#111111"
          />

          <Text style={styles.optionText}>
            Settings
          </Text>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#999999"
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F9",
  },

  header: {
    height: 70,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111111",
  },

  spacer: {
    width: 44,
  },

  content: {
    padding: 20,
    alignItems: "center",
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },

  name: {
    fontSize: 21,
    fontWeight: "800",
    color: "#111111",
    marginTop: 15,
  },

  subtitle: {
    fontSize: 13,
    color: "#888888",
    marginTop: 5,
    marginBottom: 25,
  },

  option: {
    width: "100%",
    height: 60,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  optionText: {
    flex: 1,
    marginLeft: 13,
    fontSize: 14,
    fontWeight: "700",
    color: "#111111",
  },
});