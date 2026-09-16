import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function PaymentMethodScreen() {
  const [selectedMethod, setSelectedMethod] = useState("cash");

  const handleSave = () => {
    Alert.alert(
      "Payment method updated",
      "Your preferred payment method has been saved.",
      [
        {
          text: "Done",
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}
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

          <Text style={styles.headerTitle}>
            Payment Method
          </Text>

          <View style={styles.spacer} />
        </View>

        {/* INTRO */}
        <View style={styles.intro}>
          <Text style={styles.title}>
            How would you like to pay?
          </Text>

          <Text style={styles.subtitle}>
            Choose your preferred payment method for SwiftGo
            deliveries.
          </Text>
        </View>

        {/* PAYMENT OPTIONS */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Available payment methods
          </Text>

          {/* CASH */}
          <Pressable
            style={[
              styles.paymentOption,
              selectedMethod === "cash" &&
                styles.selectedOption,
            ]}
            onPress={() => setSelectedMethod("cash")}
          >
            <View style={styles.optionIcon}>
              <Ionicons
                name="cash-outline"
                size={25}
                color="#111111"
              />
            </View>

            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>
                Cash
              </Text>

              <Text style={styles.optionSubtitle}>
                Pay the delivery fee with cash.
              </Text>
            </View>

            <View
              style={[
                styles.radio,
                selectedMethod === "cash" &&
                  styles.radioSelected,
              ]}
            >
              {selectedMethod === "cash" && (
                <View style={styles.radioInner} />
              )}
            </View>
          </Pressable>

          {/* CARD */}
          <Pressable
            style={[
              styles.paymentOption,
              selectedMethod === "card" &&
                styles.selectedOption,
            ]}
            onPress={() => setSelectedMethod("card")}
          >
            <View style={styles.optionIcon}>
              <Ionicons
                name="card-outline"
                size={25}
                color="#111111"
              />
            </View>

            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>
                Debit / Credit Card
              </Text>

              <Text style={styles.optionSubtitle}>
                Pay securely with your bank card.
              </Text>
            </View>

            <View
              style={[
                styles.radio,
                selectedMethod === "card" &&
                  styles.radioSelected,
              ]}
            >
              {selectedMethod === "card" && (
                <View style={styles.radioInner} />
              )}
            </View>
          </Pressable>

          {/* WALLET */}
          <Pressable
            style={[
              styles.paymentOption,
              selectedMethod === "wallet" &&
                styles.selectedOption,
            ]}
            onPress={() => setSelectedMethod("wallet")}
          >
            <View style={styles.optionIcon}>
              <Ionicons
                name="wallet-outline"
                size={25}
                color="#111111"
              />
            </View>

            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>
                SwiftGo Wallet
              </Text>

              <Text style={styles.optionSubtitle}>
                Pay using your SwiftGo wallet balance.
              </Text>
            </View>

            <View
              style={[
                styles.radio,
                selectedMethod === "wallet" &&
                  styles.radioSelected,
              ]}
            >
              {selectedMethod === "wallet" && (
                <View style={styles.radioInner} />
              )}
            </View>
          </Pressable>
        </View>

        {/* SECURITY */}
        <View style={styles.securityCard}>
          <View style={styles.securityIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={22}
              color="#111111"
            />
          </View>

          <View style={styles.securityInfo}>
            <Text style={styles.securityTitle}>
              Secure payments
            </Text>

            <Text style={styles.securityText}>
              Your payment information is protected and
              securely handled.
            </Text>
          </View>
        </View>

        {/* SAVE */}
        <Pressable
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.saveText}>
            Save Payment Method
          </Text>

          <Ionicons
            name="checkmark"
            size={21}
            color="#FFFFFF"
          />
        </Pressable>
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
    paddingBottom: 40,
  },

  /* HEADER */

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

  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111111",
  },

  spacer: {
    width: 44,
  },

  /* INTRO */

  intro: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 5,
  },

  title: {
    fontSize: 27,
    fontWeight: "900",
    color: "#111111",
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: "#777777",
    marginTop: 8,
  },

  /* CARD */

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 22,
    padding: 20,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#111111",
    marginBottom: 15,
  },

  /* PAYMENT OPTION */

  paymentOption: {
    minHeight: 78,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#E8E8E8",
    backgroundColor: "#F8F8F9",
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    marginBottom: 12,
  },

  selectedOption: {
    borderColor: "#111111",
    backgroundColor: "#F0F0F1",
  },

  optionIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  optionInfo: {
    flex: 1,
    marginLeft: 12,
  },

  optionTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111111",
  },

  optionSubtitle: {
    fontSize: 11,
    color: "#777777",
    marginTop: 4,
    paddingRight: 5,
  },

  /* RADIO */

  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#CCCCCC",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },

  radioSelected: {
    borderColor: "#111111",
  },

  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#111111",
  },

  /* SECURITY */

  securityCard: {
    marginHorizontal: 20,
    marginTop: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
  },

  securityIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
  },

  securityInfo: {
    flex: 1,
    marginLeft: 12,
  },

  securityTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111111",
  },

  securityText: {
    fontSize: 11,
    color: "#777777",
    lineHeight: 17,
    marginTop: 3,
  },

  /* SAVE */

  saveButton: {
    height: 58,
    marginHorizontal: 20,
    marginTop: 22,
    borderRadius: 17,
    backgroundColor: "#111111",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,

    elevation: 5,

    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 8,

    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  saveText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
});

