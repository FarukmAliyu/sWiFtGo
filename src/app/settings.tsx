import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
  Switch,
  Alert,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [deliveryUpdates, setDeliveryUpdates] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      "Log out",
      "Are you sure you want to log out?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Log out",
          style: "destructive",
          onPress: () => router.replace("/"),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        bounces={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Pressable
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.pressed,
            ]}
            onPress={() => router.back()}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color="#111111"
            />
          </Pressable>

          <Text style={styles.headerTitle}>Settings</Text>

          <View style={styles.spacer} />
        </View>

        {/* ACCOUNT */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ACCOUNT</Text>

          <View style={styles.card}>
            <Pressable
              style={({ pressed }) => [
                styles.row,
                pressed && styles.rowPressed,
              ]}
              onPress={() => router.push("/profile")}
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name="person-outline"
                  size={21}
                  color="#111111"
                />
              </View>

              <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>Profile</Text>

                <Text style={styles.rowSubtitle}>
                  Manage your personal information
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color="#999999"
              />
            </Pressable>

            <View style={styles.divider} />

            <Pressable
              style={({ pressed }) => [
                styles.row,
                pressed && styles.rowPressed,
              ]}
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name="call-outline"
                  size={21}
                  color="#111111"
                />
              </View>

              <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>
                  Phone number
                </Text>

                <Text style={styles.rowSubtitle}>
                  Manage your delivery contact number
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color="#999999"
              />
            </Pressable>
          </View>
        </View>

        {/* DELIVERY */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>DELIVERY</Text>

          <View style={styles.card}>
            <Pressable
              style={({ pressed }) => [
                styles.row,
                pressed && styles.rowPressed,
              ]}
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name="location-outline"
                  size={21}
                  color="#111111"
                />
              </View>

              <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>
                  Saved addresses
                </Text>

                <Text style={styles.rowSubtitle}>
                  Manage frequently used addresses
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color="#999999"
              />
            </Pressable>

            <View style={styles.divider} />

            <Pressable
              style={({ pressed }) => [
                styles.row,
                pressed && styles.rowPressed,
              ]}
              onPress={() => router.push("/payment-method")}
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name="card-outline"
                  size={21}
                  color="#111111"
                />
              </View>

              <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>
                  Payment method
                </Text>

                <Text style={styles.rowSubtitle}>
                  Manage your preferred payment method
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color="#999999"
              />
            </Pressable>
          </View>
        </View>

        {/* NOTIFICATIONS */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>
            NOTIFICATIONS
          </Text>

          <View style={styles.card}>
            <View style={styles.row}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name="notifications-outline"
                  size={21}
                  color="#111111"
                />
              </View>

              <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>
                  Notifications
                </Text>

                <Text style={styles.rowSubtitle}>
                  Receive important SwiftGo updates
                </Text>
              </View>

              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{
                  false: "#D9DADD",
                  true: "#111111",
                }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#D9DADD"
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
              <View style={styles.iconContainer}>
                <Ionicons
                  name="cube-outline"
                  size={21}
                  color="#111111"
                />
              </View>

              <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>
                  Delivery updates
                </Text>

                <Text style={styles.rowSubtitle}>
                  Get updates about your packages
                </Text>
              </View>

              <Switch
                value={deliveryUpdates}
                onValueChange={setDeliveryUpdates}
                trackColor={{
                  false: "#D9DADD",
                  true: "#111111",
                }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#D9DADD"
              />
            </View>
          </View>
        </View>

        {/* SUPPORT */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SUPPORT</Text>

          <View style={styles.card}>
            <Pressable
              style={({ pressed }) => [
                styles.row,
                pressed && styles.rowPressed,
              ]}
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name="help-circle-outline"
                  size={21}
                  color="#111111"
                />
              </View>

              <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>
                  Help & Support
                </Text>

                <Text style={styles.rowSubtitle}>
                  Get help with your deliveries
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color="#999999"
              />
            </Pressable>

            <View style={styles.divider} />

            <Pressable
              style={({ pressed }) => [
                styles.row,
                pressed && styles.rowPressed,
              ]}
            >
              <View style={styles.iconContainer}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={21}
                  color="#111111"
                />
              </View>

              <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>
                  Privacy & Security
                </Text>

                <Text style={styles.rowSubtitle}>
                  Manage your privacy and security
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color="#999999"
              />
            </Pressable>
          </View>
        </View>

        {/* LOGOUT */}
        <Pressable
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.logoutPressed,
          ]}
          onPress={handleLogout}
        >
          <Ionicons
            name="log-out-outline"
            size={21}
            color="#D32F2F"
          />

          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>

        <Text style={styles.version}>
          SwiftGo Delivery • Version 1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F9",
  },

  content: {
    paddingBottom: Platform.OS === "ios" ? 45 : 35,
  },

  header: {
    height: 70,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#EEEEEE",
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
  },

  pressed: {
    opacity: 0.65,
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#111111",
    letterSpacing: -0.3,
  },

  spacer: {
    width: 44,
  },

  section: {
    marginTop: 22,
  },

  sectionLabel: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: "#888888",
    marginHorizontal: 20,
    marginBottom: 9,
  },

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    borderRadius: 20,
    paddingHorizontal: 16,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.03,
    shadowRadius: 8,

    elevation: 1,
  },

  row: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
  },

  rowPressed: {
    opacity: 0.6,
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  rowContent: {
    flex: 1,
    paddingRight: 8,
  },

  rowTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111111",
    letterSpacing: -0.1,
  },

  rowSubtitle: {
    fontSize: 11,
    color: "#888888",
    marginTop: 4,
    lineHeight: 16,
  },

  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#EEEEEE",
    marginLeft: 54,
  },

  logoutButton: {
    height: 56,
    marginHorizontal: 20,
    marginTop: 28,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0D7D7",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
  },

  logoutPressed: {
    backgroundColor: "#FFF7F7",
  },

  logoutText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#D32F2F",
  },

  version: {
    textAlign: "center",
    fontSize: 11,
    color: "#AAAAAA",
    marginTop: 18,
  },
});