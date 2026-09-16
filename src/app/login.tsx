import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* TOP BAR */}
          <View style={styles.topBar}>
            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons
                name="arrow-back"
                size={21}
                color="#111111"
              />
            </Pressable>

            <View style={styles.secureBadge}>
              <Ionicons
                name="shield-checkmark"
                size={14}
                color="#111111"
              />
              <Text style={styles.secureText}>Secure</Text>
            </View>
          </View>

          {/* BRAND / HERO */}
          <View style={styles.hero}>
            <View style={styles.iconOuter}>
              <View style={styles.iconInner}>
                <Ionicons
                  name="cube-outline"
                  size={42}
                  color="#FFFFFF"
                />
              </View>

              <View style={styles.statusDot}>
                <Ionicons
                  name="checkmark"
                  size={12}
                  color="#111111"
                />
              </View>
            </View>

            <Text style={styles.brand}>SwiftGo</Text>

            <Text style={styles.heroTitle}>
              Your deliveries,
              {"\n"}
              <Text style={styles.heroAccent}>
                always moving.
              </Text>
            </Text>

            <Text style={styles.heroSubtitle}>
              Sign in to send packages, track deliveries,
              and manage everything in one place.
            </Text>
          </View>

          {/* LOGIN CARD */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Welcome back
            </Text>

            <Text style={styles.cardSubtitle}>
              Enter your details to continue.
            </Text>

            {/* EMAIL */}
            <View style={styles.field}>
              <Text style={styles.label}>
                Email or phone
              </Text>

              <View style={styles.inputBox}>
                <View style={styles.inputIcon}>
                  <Ionicons
                    name="person-outline"
                    size={19}
                    color="#111111"
                  />
                </View>

                <TextInput
                  style={styles.input}
                  placeholder="you@example.com"
                  placeholderTextColor="#A5A5A5"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* PASSWORD */}
            <View style={styles.field}>
              <View style={styles.passwordHeader}>
                <Text style={styles.label}>
                  Password
                </Text>

                <Pressable>
                  <Text style={styles.forgot}>
                    Forgot password?
                  </Text>
                </Pressable>
              </View>

              <View style={styles.inputBox}>
                <View style={styles.inputIcon}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={19}
                    color="#111111"
                  />
                </View>

                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor="#A5A5A5"
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />

                <Pressable
                  style={styles.eyeButton}
                  onPress={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  <Ionicons
                    name={
                      showPassword
                        ? "eye-off-outline"
                        : "eye-outline"
                    }
                    size={20}
                    color="#777777"
                  />
                </Pressable>
              </View>
            </View>

            {/* LOGIN */}
            <Pressable
              style={styles.loginButton}
              onPress={() => router.replace("/home")}
            >
              <View style={styles.loginButtonContent}>
                <Text style={styles.loginButtonText}>
                  Continue to SwiftGo
                </Text>

                <View style={styles.arrowCircle}>
                  <Ionicons
                    name="arrow-forward"
                    size={17}
                    color="#111111"
                  />
                </View>
              </View>
            </Pressable>

            {/* DIVIDER */}
            <View style={styles.dividerRow}>
              <View style={styles.line} />
              <Text style={styles.or}>OR</Text>
              <View style={styles.line} />
            </View>

            {/* GOOGLE */}
            <Pressable style={styles.googleButton}>
              <View style={styles.googleLogo}>
                <Text style={styles.googleG}>G</Text>
              </View>

              <Text style={styles.googleText}>
                Continue with Google
              </Text>
            </Pressable>

            {/* CREATE ACCOUNT */}
            <View style={styles.signupRow}>
              <Text style={styles.signupText}>
                Don't have a SwiftGo account?
              </Text>

              <Pressable
                onPress={() => router.push("/signup")}
              >
                <Text style={styles.signupLink}>
                  Create one
                </Text>
              </Pressable>
            </View>
          </View>

          {/* BOTTOM TRUST */}
          <View style={styles.trustSection}>
            <View style={styles.trustItem}>
              <Ionicons
                name="cube-outline"
                size={17}
                color="#777777"
              />
              <Text style={styles.trustText}>
                Easy parcel delivery
              </Text>
            </View>

            <View style={styles.trustItem}>
              <Ionicons
                name="location-outline"
                size={17}
                color="#777777"
              />
              <Text style={styles.trustText}>
                Track your package
              </Text>
            </View>
          </View>

          <Text style={styles.footer}>
            SwiftGo • Delivering what matters
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6F8",
  },

  keyboard: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },

  /* TOP BAR */

  topBar: {
    height: 65,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8E8E8",
  },

  secureBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 5,
    borderWidth: 1,
    borderColor: "#E8E8E8",
  },

  secureText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#333333",
  },

  /* HERO */

  hero: {
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 30,
  },

  iconOuter: {
    width: 92,
    height: 92,
    borderRadius: 30,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",

    elevation: 10,

    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 15,

    shadowOffset: {
      width: 0,
      height: 8,
    },
  },

  iconInner: {
    width: 70,
    height: 70,
    borderRadius: 23,
    backgroundColor: "#242424",
    justifyContent: "center",
    alignItems: "center",
  },

  statusDot: {
    position: "absolute",
    right: -5,
    bottom: -5,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#F5F6F8",
  },

  brand: {
    fontSize: 20,
    fontWeight: "900",
    color: "#111111",
    marginTop: 16,
  },

  heroTitle: {
    fontSize: 31,
    lineHeight: 36,
    fontWeight: "900",
    color: "#111111",
    textAlign: "center",
    marginTop: 12,
  },

  heroAccent: {
    color: "#666666",
  },

  heroSubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: "#858585",
    textAlign: "center",
    marginTop: 11,
    maxWidth: 340,
  },

  /* CARD */

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 23,

    borderWidth: 1,
    borderColor: "#EBECEE",

    elevation: 7,

    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 18,

    shadowOffset: {
      width: 0,
      height: 7,
    },
  },

  cardTitle: {
    fontSize: 23,
    fontWeight: "900",
    color: "#111111",
  },

  cardSubtitle: {
    fontSize: 13,
    color: "#888888",
    marginTop: 5,
    marginBottom: 25,
  },

  /* FIELDS */

  field: {
    marginBottom: 19,
  },

  passwordHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  label: {
    fontSize: 13,
    fontWeight: "800",
    color: "#333333",
    marginBottom: 10,
  },

  forgot: {
    fontSize: 12,
    fontWeight: "800",
    color: "#111111",
  },

  inputBox: {
    height: 60,
    borderRadius: 17,
    backgroundColor: "#F7F8FA",
    borderWidth: 1,
    borderColor: "#E7E8EA",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },

  inputIcon: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: "#EDEEEF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#111111",
  },

  eyeButton: {
    padding: 7,
  },

  /* LOGIN BUTTON */

  loginButton: {
    height: 62,
    borderRadius: 18,
    backgroundColor: "#111111",
    marginTop: 5,
    paddingHorizontal: 8,

    elevation: 5,

    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 9,

    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  loginButtonContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },

  arrowCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  /* DIVIDER */

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 23,
    gap: 12,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#E6E6E6",
  },

  or: {
    fontSize: 11,
    fontWeight: "800",
    color: "#AAAAAA",
  },

  /* GOOGLE */

  googleButton: {
    height: 57,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#E1E1E1",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 11,
  },

  googleLogo: {
    width: 27,
    height: 27,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  googleG: {
    fontSize: 19,
    fontWeight: "900",
    color: "#4285F4",
  },

  googleText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#222222",
  },

  /* SIGNUP */

  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: 23,
  },

  signupText: {
    fontSize: 13,
    color: "#858585",
  },

  signupLink: {
    fontSize: 13,
    fontWeight: "900",
    color: "#111111",
    marginLeft: 5,
  },

  /* TRUST */

  trustSection: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginTop: 23,
  },

  trustItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  trustText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#888888",
  },

  footer: {
    textAlign: "center",
    fontSize: 10,
    color: "#B0B0B0",
    marginTop: 18,
  },
});

