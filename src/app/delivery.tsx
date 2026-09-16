import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function CreateDeliveryScreen() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [packageDescription, setPackageDescription] = useState("");
  const [instructions, setInstructions] = useState("");

  const handleContinue = () => {
    if (
      !senderName.trim() ||
      !senderPhone.trim() ||
      !recipientName.trim() ||
      !recipientPhone.trim() ||
      !packageDescription.trim()
    ) {
      Alert.alert(
        "Missing information",
        "Please complete all required fields before continuing."
      );
      return;
    }

    router.push("/confirm-delivery");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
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

            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>
                Create delivery
              </Text>

              <Text style={styles.headerSubtitle}>
                Tell us about your package
              </Text>
            </View>

            <View style={styles.headerSpacer} />
          </View>

          {/* PROGRESS */}
          <View style={styles.progressContainer}>
            <View style={styles.progressActive} />
            <View style={styles.progressInactive} />
            <View style={styles.progressInactive} />
          </View>

          {/* SENDER */}
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="person-outline"
                  size={20}
                  color="#111111"
                />
              </View>

              <View>
                <Text style={styles.sectionTitle}>
                  Sender details
                </Text>

                <Text style={styles.sectionSubtitle}>
                  Who is sending the package?
                </Text>
              </View>
            </View>

            <Text style={styles.label}>
              Full name
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter sender's name"
              placeholderTextColor="#999999"
              value={senderName}
              onChangeText={setSenderName}
            />

            <Text style={styles.label}>
              Phone number
            </Text>

            <TextInput
              style={styles.input}
              placeholder="0800 000 0000"
              placeholderTextColor="#999999"
              value={senderPhone}
              onChangeText={setSenderPhone}
              keyboardType="phone-pad"
            />
          </View>

          {/* RECIPIENT */}
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="person-add-outline"
                  size={20}
                  color="#111111"
                />
              </View>

              <View>
                <Text style={styles.sectionTitle}>
                  Recipient details
                </Text>

                <Text style={styles.sectionSubtitle}>
                  Who should receive it?
                </Text>
              </View>
            </View>

            <Text style={styles.label}>
              Full name
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter recipient's name"
              placeholderTextColor="#999999"
              value={recipientName}
              onChangeText={setRecipientName}
            />

            <Text style={styles.label}>
              Phone number
            </Text>

            <TextInput
              style={styles.input}
              placeholder="0800 000 0000"
              placeholderTextColor="#999999"
              value={recipientPhone}
              onChangeText={setRecipientPhone}
              keyboardType="phone-pad"
            />
          </View>

          {/* PACKAGE */}
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="cube-outline"
                  size={20}
                  color="#111111"
                />
              </View>

              <View>
                <Text style={styles.sectionTitle}>
                  Package details
                </Text>

                <Text style={styles.sectionSubtitle}>
                  What are you sending?
                </Text>
              </View>
            </View>

            <Text style={styles.label}>
              Package description
            </Text>

            <TextInput
              style={styles.input}
              placeholder="e.g. Clothes, documents, food..."
              placeholderTextColor="#999999"
              value={packageDescription}
              onChangeText={setPackageDescription}
            />

            <Text style={styles.label}>
              Delivery instructions
              <Text style={styles.optional}>
                {" "}
                (optional)
              </Text>
            </Text>

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Any special instructions for the courier?"
              placeholderTextColor="#999999"
              value={instructions}
              onChangeText={setInstructions}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* INFO */}
          <View style={styles.infoBox}>
            <Ionicons
              name="information-circle-outline"
              size={20}
              color="#111111"
            />

            <Text style={styles.infoText}>
              Your courier will use these details to contact
              the sender and recipient during delivery.
            </Text>
          </View>

          {/* CONTINUE */}
          <Pressable
            style={styles.button}
            onPress={handleContinue}
          >
            <Text style={styles.buttonText}>
              Review Delivery
            </Text>

            <Ionicons
              name="arrow-forward"
              size={21}
              color="#FFFFFF"
            />
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F9",
  },

  keyboard: {
    flex: 1,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  /* HEADER */

  header: {
    height: 65,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  headerText: {
    flex: 1,
    marginLeft: 14,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111111",
  },

  headerSubtitle: {
    fontSize: 12,
    color: "#888888",
    marginTop: 3,
  },

  headerSpacer: {
    width: 44,
  },

  /* PROGRESS */

  progressContainer: {
    flexDirection: "row",
    gap: 6,
    marginTop: 12,
    marginBottom: 18,
  },

  progressActive: {
    flex: 1,
    height: 4,
    borderRadius: 4,
    backgroundColor: "#111111",
  },

  progressInactive: {
    flex: 1,
    height: 4,
    borderRadius: 4,
    backgroundColor: "#DDDDDD",
  },

  /* CARD */

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 15,

    elevation: 3,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,

    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  sectionIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111111",
  },

  sectionSubtitle: {
    fontSize: 11,
    color: "#888888",
    marginTop: 3,
  },

  /* INPUTS */

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#333333",
    marginBottom: 8,
  },

  optional: {
    color: "#999999",
    fontWeight: "500",
  },

  input: {
    height: 54,
    backgroundColor: "#F5F6F8",
    borderWidth: 1,
    borderColor: "#E8E9EB",
    borderRadius: 15,
    paddingHorizontal: 15,
    fontSize: 14,
    color: "#111111",
    marginBottom: 16,
  },

  textArea: {
    height: 95,
    paddingTop: 15,
  },

  /* INFO */

  infoBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 15,
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 18,
  },

  infoText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 17,
    color: "#777777",
    marginLeft: 9,
  },

  /* BUTTON */

  button: {
    height: 58,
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

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});