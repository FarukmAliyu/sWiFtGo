import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const handleCreateDelivery = () => {
    router.push("/create-delivery");
  };

  const handleTrackDelivery = () => {
    router.push("/history");
  };

  const handleProfile = () => {
    router.push("/profile");
  };

  const handleSettings = () => {
    router.push("/settings");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              Good day 👋
            </Text>

            <Text style={styles.title}>
              Send something today?
            </Text>
          </View>

          <View style={styles.headerActions}>
            <Pressable
              style={styles.iconButton}
              onPress={handleSettings}
            >
              <Ionicons
                name="settings-outline"
                size={21}
                color="#111111"
              />
            </Pressable>

            <Pressable
              style={styles.profileButton}
              onPress={handleProfile}
            >
              <Ionicons
                name="person-outline"
                size={21}
                color="#FFFFFF"
              />
            </Pressable>
          </View>
        </View>

        {/* HERO CARD */}
        <View style={styles.heroCard}>
          <View style={styles.heroText}>
            <Text style={styles.heroEyebrow}>
              E-BIKE DELIVERY
            </Text>

            <Text style={styles.heroTitle}>
              Deliver packages{"\n"}
              quickly & safely.
            </Text>

            <Text style={styles.heroSubtitle}>
              Send documents, parcels and packages
              anywhere around your city.
            </Text>

            <Pressable
              style={styles.sendButton}
              onPress={handleCreateDelivery}
            >
              <Text style={styles.sendButtonText}>
                Send a Package
              </Text>

              <Ionicons
                name="arrow-forward"
                size={20}
                color="#FFFFFF"
              />
            </Pressable>
          </View>

          {/* PACKAGE ILLUSTRATION */}
          <View style={styles.packageIllustration}>
            <View style={styles.packageCircle}>
              <Ionicons
                name="cube"
                size={55}
                color="#111111"
              />
            </View>

            <View style={styles.bikeBadge}>
              <Ionicons
                name="bicycle"
                size={22}
                color="#FFFFFF"
              />
            </View>
          </View>
        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Quick actions
          </Text>
        </View>

        <View style={styles.quickActions}>
          <Pressable
            style={styles.quickCard}
            onPress={handleCreateDelivery}
          >
            <View style={styles.quickIcon}>
              <Ionicons
                name="cube-outline"
                size={25}
                color="#111111"
              />
            </View>

            <Text style={styles.quickTitle}>
              Send Package
            </Text>

            <Text style={styles.quickSubtitle}>
              Create a new delivery
            </Text>
          </Pressable>

          <Pressable
            style={styles.quickCard}
            onPress={handleTrackDelivery}
          >
            <View style={styles.quickIcon}>
              <Ionicons
                name="location-outline"
                size={25}
                color="#111111"
              />
            </View>

            <Text style={styles.quickTitle}>
              Track Package
            </Text>

            <Text style={styles.quickSubtitle}>
              Check your deliveries
            </Text>
          </Pressable>
        </View>

        {/* ACTIVE DELIVERY */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Active delivery
          </Text>

          <Pressable onPress={handleTrackDelivery}>
            <Text style={styles.seeAll}>
              View all
            </Text>
          </Pressable>
        </View>

        <View style={styles.deliveryCard}>
          <View style={styles.deliveryTop}>
            <View style={styles.deliveryIcon}>
              <Ionicons
                name="cube"
                size={24}
                color="#111111"
              />
            </View>

            <View style={styles.deliveryInfo}>
              <Text style={styles.deliveryTitle}>
                No active deliveries
              </Text>

              <Text style={styles.deliverySubtitle}>
                Your ongoing deliveries will appear here.
              </Text>
            </View>
          </View>

          <View style={styles.deliveryDivider} />

          <View style={styles.deliveryBottom}>
            <View style={styles.statusDot} />

            <Text style={styles.statusText}>
              Ready for your next delivery
            </Text>
          </View>
        </View>

        {/* HOW IT WORKS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            How SwiftGo works
          </Text>
        </View>

        <View style={styles.stepsCard}>
          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>
                1
              </Text>
            </View>

            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                Create your delivery
              </Text>

              <Text style={styles.stepText}>
                Enter the pickup and recipient details.
              </Text>
            </View>
          </View>

          <View style={styles.stepLine} />

          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>
                2
              </Text>
            </View>

            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                We pick it up
              </Text>

              <Text style={styles.stepText}>
                An e-bike courier collects your package.
              </Text>
            </View>
          </View>

          <View style={styles.stepLine} />

          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>
                3
              </Text>
            </View>

            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                Delivered safely
              </Text>

              <Text style={styles.stepText}>
                Your package arrives at its destination.
              </Text>
            </View>
          </View>
        </View>

        {/* SAFETY */}
        <View style={styles.safetyCard}>
          <View style={styles.safetyIcon}>
            <Ionicons
              name="shield-checkmark"
              size={23}
              color="#111111"
            />
          </View>

          <View style={styles.safetyContent}>
            <Text style={styles.safetyTitle}>
              Your package is in safe hands
            </Text>

            <Text style={styles.safetyText}>
              SwiftGo is built for fast, reliable and
              secure local deliveries.
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>
          SwiftGo Delivery • Fast. Simple. Reliable.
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
    padding: 20,
    paddingBottom: 40,
  },

  /* HEADER */

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 22,
  },

  greeting: {
    fontSize: 13,
    color: "#888888",
    fontWeight: "600",
  },

  title: {
    fontSize: 23,
    fontWeight: "900",
    color: "#111111",
    marginTop: 4,
  },

  headerActions: {
    flexDirection: "row",
    gap: 9,
  },

  iconButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ECECEC",
  },

  profileButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
  },

  /* HERO */

  heroCard: {
    minHeight: 265,
    borderRadius: 28,
    backgroundColor: "#111111",
    padding: 22,
    overflow: "hidden",
    flexDirection: "row",
  },

  heroText: {
    flex: 1,
    zIndex: 2,
  },

  heroEyebrow: {
    color: "#999999",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 27,
    lineHeight: 32,
    fontWeight: "900",
    marginTop: 10,
  },

  heroSubtitle: {
    color: "#B7B7B7",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 10,
    paddingRight: 5,
  },

  sendButton: {
    height: 48,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    marginTop: 18,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    alignSelf: "flex-start",
  },

  sendButtonText: {
    color: "#111111",
    fontSize: 13,
    fontWeight: "900",
  },

  packageIllustration: {
    width: 105,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  packageCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  bikeBadge: {
    position: "absolute",
    bottom: 48,
    right: -2,
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#333333",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  /* SECTION */

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#111111",
  },

  seeAll: {
    fontSize: 12,
    fontWeight: "800",
    color: "#555555",
  },

  /* QUICK ACTIONS */

  quickActions: {
    flexDirection: "row",
    gap: 12,
  },

  quickCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    minHeight: 135,
  },

  quickIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
  },

  quickTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#111111",
    marginTop: 13,
  },

  quickSubtitle: {
    fontSize: 11,
    color: "#888888",
    marginTop: 4,
    lineHeight: 16,
  },

  /* DELIVERY */
  deliveryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
  },

  deliveryTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  deliveryIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
  },

  deliveryInfo: {
    flex: 1,
    marginLeft: 13,
  },

  deliveryTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#111111",
  },

  deliverySubtitle: {
    fontSize: 11,
    color: "#888888",
    marginTop: 4,
    lineHeight: 16,
  },

  deliveryDivider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 15,
  },

  deliveryBottom: {
    flexDirection: "row",
    alignItems: "center",
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#111111",
    marginRight: 8,
  },

  statusText: {
    fontSize: 11,
    color: "#777777",
    fontWeight: "700",
  },

  /* STEPS */

  stepsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
  },

  step: {
    flexDirection: "row",
    alignItems: "center",
  },

  stepNumber: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
  },

  stepNumberText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },

  stepContent: {
    flex: 1,
    marginLeft: 12,
  },

  stepTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: "#111111",
  },

  stepText: {
    fontSize: 11,
    color: "#888888",
    marginTop: 3,
  },

  stepLine: {
    height: 20,
    width: 1,
    backgroundColor: "#DDDDDD",
    marginLeft: 17,
    marginVertical: 4,
  },

  /* SAFETY */

  safetyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 17,
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  safetyIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
  },

  safetyContent: {
    flex: 1,
    marginLeft: 12,
  },

  safetyTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: "#111111",
  },

  safetyText: {
    fontSize: 11,
    lineHeight: 16,
    color: "#888888",
    marginTop: 3,
  },

  footer: {
    textAlign: "center",
    fontSize: 10,
    color: "#AAAAAA",
    marginTop: 22,
  },
});

