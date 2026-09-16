import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const { height } = Dimensions.get("window");

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logoIcon}>
              <Ionicons
                name="cube-outline"
                size={23}
                color="#FFFFFF"
              />
            </View>

            <View>
              <Text style={styles.logo}>SwiftGo</Text>
              <Text style={styles.brandSubtitle}>
                PARCEL DELIVERY
              </Text>
            </View>
          </View>

          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>ONLINE</Text>
          </View>
        </View>

        {/* HERO CARD */}
        <View style={styles.heroCard}>
          {/* Decorative circles */}
          <View style={styles.circleOne} />
          <View style={styles.circleTwo} />
          <View style={styles.circleThree} />

          {/* Top label */}
          <View style={styles.heroLabel}>
            <Ionicons
              name="flash"
              size={14}
              color="#111111"
            />

            <Text style={styles.heroLabelText}>
              DELIVERY MADE SIMPLE
            </Text>
          </View>

          {/* Package illustration */}
          <View style={styles.packageArea}>
            <View style={styles.packageGlow}>
              <View style={styles.packageBox}>
                <View style={styles.packageTape} />

                <Ionicons
                  name="cube-outline"
                  size={70}
                  color="#111111"
                />
              </View>
            </View>

            {/* Pickup */}
            <View style={styles.pickupBubble}>
              <Ionicons
                name="navigate"
                size={19}
                color="#111111"
              />
            </View>

            {/* Destination */}
            <View style={styles.destinationBubble}>
              <Ionicons
                name="location"
                size={19}
                color="#FFFFFF"
              />
            </View>

            {/* Route line */}
            <View style={styles.routeLine}>
              <View style={styles.routeDot} />
              <View style={styles.routeDash} />
              <View style={styles.routeDash} />
              <View style={styles.routeDash} />
              <View style={styles.routeDotDark} />
            </View>
          </View>

          {/* Hero text */}
          <Text style={styles.heroTitle}>
            Send it.
          </Text>

          <Text style={styles.heroTitleAccent}>
            We'll move it.
          </Text>

          <Text style={styles.heroDescription}>
            Send parcels, documents and packages across
            your city quickly, safely and reliably.
          </Text>
        </View>

        {/* FEATURES */}
        <View style={styles.featureSection}>
          <Text style={styles.sectionLabel}>
            EVERYTHING YOU NEED
          </Text>

          <View style={styles.features}>
            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons
                  name="cube-outline"
                  size={22}
                  color="#111111"
                />
              </View>

              <Text style={styles.featureTitle}>
                Send
              </Text>

              <Text style={styles.featureDescription}>
                Create a delivery in seconds.
              </Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons
                  name="location-outline"
                  size={22}
                  color="#111111"
                />
              </View>

              <Text style={styles.featureTitle}>
                Track
              </Text>

              <Text style={styles.featureDescription}>
                Know where your package is.
              </Text>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={22}
                  color="#111111"
                />
              </View>

              <Text style={styles.featureTitle}>
                Secure
              </Text>

              <Text style={styles.featureDescription}>
                Reliable delivery from pickup to drop-off.
              </Text>
            </View>
          </View>
        </View>

        {/* CTA SECTION */}
        <View style={styles.buttons}>
          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.push("/login")}
          >
            <View style={styles.buttonIcon}>
              <Ionicons
                name="arrow-forward"
                size={19}
                color="#111111"
              />
            </View>

            <Text style={styles.primaryText}>
              Log In
            </Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.secondaryPressed,
            ]}
            onPress={() => router.push("/signup")}
          >
            <Text style={styles.secondaryText}>
              Create an Account
            </Text>
          </Pressable>

          <View style={styles.bottomTrust}>
            <Ionicons
              name="shield-checkmark"
              size={14}
              color="#999999"
            />

            <Text style={styles.footerText}>
              Safe. Simple. SwiftGo.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F8",
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 25,
  },

  /* HEADER */

  header: {
    height: 72,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  logo: {
    fontSize: 22,
    fontWeight: "900",
    color: "#111111",
    letterSpacing: -0.5,
  },

  brandSubtitle: {
    fontSize: 8,
    fontWeight: "800",
    color: "#999999",
    letterSpacing: 1.5,
    marginTop: 2,
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E8E8E8",
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#111111",
    marginRight: 6,
  },

  statusText: {
    fontSize: 8,
    fontWeight: "900",
    color: "#777777",
    letterSpacing: 1,
  },

  /* HERO */

  heroCard: {
    minHeight: height > 850 ? 410 : 380,
    borderRadius: 32,
    backgroundColor: "#111111",
    padding: 24,
    overflow: "hidden",
    position: "relative",
    marginTop: 8,
  },

  circleOne: {
    position: "absolute",
    width: 270,
    height: 270,
    borderRadius: 135,
    backgroundColor: "#1B1B1B",
    top: -90,
    right: -80,
  },

  circleTwo: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: "#242424",
    bottom: -90,
    left: -70,
  },

  circleThree: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#202020",
    top: 170,
    right: -35,
  },

  heroLabel: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },

  heroLabelText: {
    fontSize: 9,
    fontWeight: "900",
    color: "#111111",
    letterSpacing: 1,
    marginLeft: 5,
  },

  /* PACKAGE */

  packageArea: {
    height: 165,
    marginTop: 8,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },

  packageGlow: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,

    shadowColor: "#FFFFFF",
    shadowOpacity: 0.15,
    shadowRadius: 20,

    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  packageBox: {
    width: 100,
    height: 100,
    borderRadius: 24,
    backgroundColor: "#F3F3F3",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  packageTape: {
    position: "absolute",
    width: 16,
    height: 100,
    backgroundColor: "#DCDCDC",
    opacity: 0.8,
  },

  pickupBubble: {
    position: "absolute",
    left: 12,
    top: 30,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },

  destinationBubble: {
    position: "absolute",
    right: 12,
    bottom: 25,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#111111",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },

  routeLine: {
    position: "absolute",
    width: 125,
    height: 35,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    left: 52,
    top: 75,
    transform: [{ rotate: "-18deg" }],
  },

  routeDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#FFFFFF",
  },

  routeDotDark: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#FFFFFF",
  },

  routeDash: {
    width: 13,
    height: 2,
    backgroundColor: "#777777",
  },

  /* HERO TEXT */

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 34,
    lineHeight: 37,
    fontWeight: "900",
    letterSpacing: -1,
  },

  heroTitleAccent: {
    color: "#AFAFAF",
    fontSize: 34,
    lineHeight: 37,
    fontWeight: "900",
    letterSpacing: -1,
  },

  heroDescription: {
    color: "#A5A5A5",
    fontSize: 13,
    lineHeight: 19,
    marginTop: 10,
    maxWidth: 320,
  },

  /* FEATURES */

  featureSection: {
    marginTop: 24,
  },

  sectionLabel: {
    fontSize: 9,
    fontWeight: "900",
    color: "#999999",
    letterSpacing: 1.7,
    marginBottom: 11,
  },

  features: {
    flexDirection: "row",
    gap: 9,
  },

  featureCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 13,
    minHeight: 125,
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },

  featureIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#F3F4F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  featureTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#111111",
  },

  featureDescription: {
    fontSize: 10,
    lineHeight: 14,
    color: "#888888",
    marginTop: 4,
  },

  /* BUTTONS */

  buttons: {
    marginTop: 20,
  },

  primaryButton: {
    height: 59,
    borderRadius: 18,
    backgroundColor: "#111111",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",

    elevation: 6,

    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 10,

    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  buttonIcon: {
    position: "absolute",
    right: 17,
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  primaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },

  secondaryButton: {
    height: 57,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1E1E1",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  secondaryText: {
    color: "#111111",
    fontSize: 15,
    fontWeight: "800",
  },

  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },

  secondaryPressed: {
    backgroundColor: "#F2F2F2",
  },

  /* FOOTER */

  bottomTrust: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 13,
    gap: 5,
  },

  footerText: {
    color: "#999999",
    fontSize: 10,
    fontWeight: "600",
  },
});

