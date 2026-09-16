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

export default function DeliveryCompleteScreen() {
  const handleDone = () => {
    router.replace("/home");
  };

  const handleViewHistory = () => {
    router.push("/history");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* SUCCESS ICON */}
        <View style={styles.successSection}>
          <View style={styles.successCircle}>
            <Ionicons
              name="checkmark"
              size={55}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.title}>
            Delivery Complete!
          </Text>

          <Text style={styles.subtitle}>
            Your package has been successfully delivered.
          </Text>
        </View>

        {/* DELIVERY CARD */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardLabel}>
                DELIVERY STATUS
              </Text>

              <Text style={styles.status}>
                Delivered
              </Text>
            </View>

            <View style={styles.statusIcon}>
              <Ionicons
                name="cube"
                size={24}
                color="#111111"
              />
            </View>
          </View>

          <View style={styles.divider} />

          {/* PICKUP */}
          <View style={styles.locationRow}>
            <View style={styles.iconColumn}>
              <View style={styles.pickupDot} />
              <View style={styles.verticalLine} />
            </View>

            <View style={styles.locationInfo}>
              <Text style={styles.locationLabel}>
                PICKED UP FROM
              </Text>

              <Text style={styles.locationText}>
                Kaduna Central
              </Text>
            </View>
          </View>

          {/* DESTINATION */}
          <View style={styles.locationRow}>
            <View style={styles.iconColumn}>
              <View style={styles.destinationDot}>
                <Ionicons
                  name="checkmark"
                  size={12}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <View style={styles.locationInfo}>
              <Text style={styles.locationLabel}>
                DELIVERED TO
              </Text>

              <Text style={styles.locationText}>
                Ahmadu Bello University
              </Text>
            </View>
          </View>
        </View>

        {/* RECIPIENT */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Recipient
          </Text>

          <View style={styles.recipientRow}>
            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={22}
                color="#111111"
              />
            </View>

            <View style={styles.recipientInfo}>
              <Text style={styles.recipientName}>
                Recipient
              </Text>

              <Text style={styles.recipientText}>
                Package received successfully
              </Text>
            </View>

            <Ionicons
              name="checkmark-circle"
              size={24}
              color="#111111"
            />
          </View>
        </View>

        {/* DELIVERY DETAILS */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Delivery details
          </Text>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Ionicons
                name="cube-outline"
                size={20}
                color="#111111"
              />
            </View>

            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>
                Package
              </Text>

              <Text style={styles.detailValue}>
                Small parcel
              </Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Ionicons
                name="cash-outline"
                size={20}
                color="#111111"
              />
            </View>

            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>
                Delivery fee
              </Text>

              <Text style={styles.detailValue}>
                ₦1,400
              </Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Ionicons
                name="card-outline"
                size={20}
                color="#111111"
              />
            </View>

            <View style={styles.detailInfo}>
              <Text style={styles.detailLabel}>
                Payment
              </Text>

              <Text style={styles.detailValue}>
                Cash
              </Text>
            </View>
          </View>
        </View>

        {/* REFERENCE */}
        <View style={styles.referenceCard}>
          <Text style={styles.referenceLabel}>
            DELIVERY REFERENCE
          </Text>

          <Text style={styles.referenceNumber}>
            SG-10245
          </Text>

          <Text style={styles.referenceHint}>
            Keep this reference for your records.
          </Text>
        </View>

        {/* BUTTONS */}
        <Pressable
          style={styles.primaryButton}
          onPress={handleDone}
        >
          <Text style={styles.primaryText}>
            Back to Home
          </Text>

          <Ionicons
            name="home-outline"
            size={21}
            color="#FFFFFF"
          />
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={handleViewHistory}
        >
          <Ionicons
            name="time-outline"
            size={20}
            color="#111111"
          />

          <Text style={styles.secondaryText}>
            View Delivery History
          </Text>
        </Pressable>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Ionicons
            name="shield-checkmark-outline"
            size={17}
            color="#111111"
          />

          <Text style={styles.footerText}>
            Thanks for choosing SwiftGo.
          </Text>
        </View>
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
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 40,
  },

  /* SUCCESS */

  successSection: {
    alignItems: "center",
    marginBottom: 25,
  },

  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",

    elevation: 8,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 15,

    shadowOffset: {
      width: 0,
      height: 7,
    },
  },

  title: {
    fontSize: 29,
    fontWeight: "900",
    color: "#111111",
    marginTop: 20,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: "#777777",
    textAlign: "center",
    marginTop: 7,
    paddingHorizontal: 25,
  },

  /* CARD */

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,

    elevation: 3,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,

    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardLabel: {
    fontSize: 10,
    color: "#999999",
    fontWeight: "800",
    letterSpacing: 1,
  },

  status: {
    fontSize: 20,
    color: "#111111",
    fontWeight: "900",
    marginTop: 4,
  },

  statusIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
  },

  divider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 18,
  },

  /* LOCATIONS */

  locationRow: {
    flexDirection: "row",
    minHeight: 65,
  },

  iconColumn: {
    width: 28,
    alignItems: "center",
  },

  pickupDot: {
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: "#111111",
    marginTop: 4,
  },

  destinationDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
  },

  verticalLine: {
    width: 1,
    height: 42,
    backgroundColor: "#D5D5D5",
    marginTop: 3,
  },

  locationInfo: {
    flex: 1,
    marginLeft: 10,
  },

  locationLabel: {
    fontSize: 10,
    color: "#999999",
    fontWeight: "800",
  },

  locationText: {
    fontSize: 15,
    color: "#111111",
    fontWeight: "700",
    marginTop: 4,
  },

  /* SECTION */

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#111111",
    marginBottom: 16,
  },

  /* RECIPIENT */

  recipientRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
  },

  recipientInfo: {
    flex: 1,
    marginLeft: 12,
  },

  recipientName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111111",
  },

  recipientText: {
    fontSize: 12,
    color: "#777777",
    marginTop: 4,
  },

  /* DETAILS */

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  detailRowLast: {
    marginBottom: 0,
  },

  detailIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
  },

  detailInfo: {
    marginLeft: 12,
  },

  detailLabel: {
    fontSize: 10,
    color: "#999999",
  },

  detailValue: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111111",
    marginTop: 3,
  },

  /* REFERENCE */

  referenceCard: {
    backgroundColor: "#111111",
    borderRadius: 22,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
  },

  referenceLabel: {
    color: "#999999",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  referenceNumber: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "900",
    letterSpacing: 2,
    marginTop: 7,
  },

  referenceHint: {
    color: "#AAAAAA",
    fontSize: 11,
    marginTop: 6,
  },

  /* BUTTONS */

  primaryButton: {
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

  primaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  secondaryButton: {
    height: 56,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1E1E1",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    marginTop: 12,
  },

  secondaryText: {
    color: "#111111",
    fontSize: 14,
    fontWeight: "800",
  },

  /* FOOTER */

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    gap: 7,
  },

  footerText: {
    color: "#999999",
    fontSize: 11,
    fontWeight: "600",
  },
});

