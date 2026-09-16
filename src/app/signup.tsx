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

export default function SignupScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = () => {
    // Firebase authentication will be added later
    router.replace("/home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* HERO */}
          <View style={styles.hero}>
            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons
                name="arrow-back"
                size={22}
                color="#FFFFFF"
              />
            </Pressable>

            <View style={styles.logoContainer}>
              <View style={styles.logoCircle}>
                <Ionicons
                  name="cube-outline"
                  size={38}
                  color="#111111"
                />
              </View>
            </View>

            <Text style={styles.welcomeText}>
              Welcome to SwiftGo 📦
            </Text>

            <Text style={styles.heroSubtitle}>
              Create your account and start sending packages.
            </Text>
          </View>

          {/* FORM */}
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>
              Create your account
            </Text>

            <Text style={styles.formSubtitle}>
              Enter your details to get started with SwiftGo
              deliveries.
            </Text>

            {/* FULL NAME */}
            <Text style={styles.label}>Full name</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="person-outline"
                size={21}
                color="#8A8A8A"
                style={styles.inputIcon}
              />

              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor="#A0A0A0"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />
            </View>

            {/* EMAIL */}
            <Text style={[styles.label, styles.spacingTop]}>
              Email address
            </Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="mail-outline"
                size={21}
                color="#8A8A8A"
                style={styles.inputIcon}
              />

              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#A0A0A0"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* PHONE */}
            <Text style={[styles.label, styles.spacingTop]}>
              Phone number
            </Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="call-outline"
                size={21}
                color="#8A8A8A"
                style={styles.inputIcon}
              />

              <TextInput
                style={styles.input}
                placeholder="Enter your phone number"
                placeholderTextColor="#A0A0A0"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            {/* PASSWORD */}
            <Text style={[styles.label, styles.spacingTop]}>
              Password
            </Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="lock-closed-outline"
                size={21}
                color="#8A8A8A"
                style={styles.inputIcon}
              />

              <TextInput
                style={styles.input}
                placeholder="Create a password"
                placeholderTextColor="#A0A0A0"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />

              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                hitSlop={10}
              >
                <Ionicons
                  name={
                    showPassword
                      ? "eye-outline"
                      : "eye-off-outline"
                  }
                  size={21}
                  color="#8A8A8A"
                />
              </Pressable>
            </View>

            {/* INFO */}
            <View style={styles.infoBox}>
              <Ionicons
                name="shield-checkmark-outline"
                size={20}
                color="#111111"
              />

              <Text style={styles.infoText}>
                Your information is kept secure and will be used
                to manage your deliveries.
              </Text>
            </View>

            {/* CREATE ACCOUNT */}
            <Pressable
              style={styles.button}
              onPress={handleSignup}
            >
              <Text style={styles.buttonText}>
                Create Account
              </Text>

              <Ionicons
                name="arrow-forward"
                size={21}
                color="#FFFFFF"
              />
            </Pressable>

            {/* DIVIDER */}
            <View style={styles.dividerContainer}>
              <View style={styles.divider} />

              <Text style={styles.orText}>OR</Text>

              <View style={styles.divider} />
            </View>

            {/* GOOGLE */}
            <Pressable style={styles.socialButton}>
              <Ionicons
                name="logo-google"
                size={21}
                color="#111111"
              />

              <Text style={styles.socialText}>
                Sign up with Google
              </Text>
            </Pressable>

            {/* LOGIN */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>
                Already have an account?
              </Text>

              <Pressable
                onPress={() => router.replace("/login")}
              >
                <Text style={styles.loginBold}>
                  {" "}Log in
                </Text>
              </Pressable>
            </View>
          </View>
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

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },

  /* HERO */

  hero: {
    height: 290,
    backgroundColor: "#111111",
    paddingHorizontal: 24,
    paddingTop: 20,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },

  backButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "#252525",
    justifyContent: "center",
    alignItems: "center",
  },

  logoContainer: {
    alignItems: "center",
    marginTop: -25,
  },

  logoCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",

    elevation: 8,

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,

    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  welcomeText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    marginTop: 18,
    textAlign: "center",
  },

  heroSubtitle: {
    color: "#A9A9A9",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginTop: 8,
    paddingHorizontal: 15,
  },

  /* FORM */

  formContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: -35,
    borderRadius: 28,
    padding: 24,

    elevation: 10,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 20,

    shadowOffset: {
      width: 0,
      height: 8,
    },
  },

  formTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#151515",
  },

  formSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: "#888888",
    marginTop: 7,
    marginBottom: 25,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333333",
    marginBottom: 10,
  },

  spacingTop: {
    marginTop: 20,
  },

  inputContainer: {
    height: 58,
    backgroundColor: "#F5F6F8",
    borderRadius: 16,

    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 16,

    borderWidth: 1,
    borderColor: "#ECECEC",
  },

  inputIcon: {
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#111111",
  },

  /* INFO */

  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F6F8",
    borderRadius: 15,
    padding: 13,
    marginTop: 20,
  },

  infoText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
    color: "#777777",
    marginLeft: 10,
  },

  /* BUTTON */

  button: {
    height: 58,
    borderRadius: 17,
    backgroundColor: "#111111",
    marginTop: 22,

    justifyContent: "center",
    alignItems: "center",

    flexDirection: "row",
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

  /* DIVIDER */

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 25,
    gap: 12,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E5E5",
  },

  orText: {
    color: "#A0A0A0",
    fontSize: 12,
    fontWeight: "700",
  },

  /* GOOGLE */

  socialButton: {
    height: 56,
    borderWidth: 1,
    borderColor: "#E3E3E3",
    borderRadius: 16,

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    gap: 12,
  },

  socialText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#222222",
  },

  /* LOGIN */

  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
    paddingBottom: 10,
  },

  loginText: {
    color: "#777777",
    fontSize: 14,
  },

  loginBold: {
    color: "#111111",
    fontSize: 14,
    fontWeight: "800",
  },
});
