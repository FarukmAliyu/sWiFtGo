import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function DeliveryDetailsScreen() {
  const { id } = useLocalSearchParams();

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

          <Text style={styles.headerTitle}>
            Delivery Details
          </Text>

          <View style={styles.spacer} />
        </View>

        {/* STATUS CARD */}
        <View style={styles.statusCard}>
          <View style={styles.successIcon}>
            <Ionicons
              name="checkmark"
              size={28}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.statusTitle}>
            Delivery completed
          </Text>

          <Text style={styles.statusSubtitle}>
            Your package was successfully delivered
          </Text>

          <View style={styles.statusBadge}>
            <Text style={styles.statusBadgeText}>
              DELIVERED
            </Text>
          </View>
        </View>

        {/* DELIVERY ID */}
        <View style={styles.idCard}>
          <View>
            <Text style={styles.idLabel}>
              DELIVERY ID
            </Text>

            <Text style={styles.idValue}>
              {id || "SWG-10245"}
            </Text>
          </View>

          <View style={styles.idIcon}>
            <Ionicons
              name="receipt-outline"
              size={21}
              color="#111111"
            />
          </View>
        </View>

        {/* ROUTE */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>
            DELIVERY ROUTE
          </Text>

          <View style={styles.card}>
            <View style={styles.routeContainer}>
              <View style={styles.routeIcons}>
                <View style={styles.pickupDot} />

                <View style={styles.routeLine} />

                <Ionicons
                  name="location"
                  size={18}
                  color="#111111"
                />
              </View>

              <View style={styles.routeContent}>
                <View style={styles.locationBlock}>
                  <Text style={styles.locationLabel}>
                    PICKUP
                  </Text>

                  <Text style={styles.locationTitle}>
                    Kaduna Central
                  </Text>

                  <Text style={styles.locationSubtext}>
                    Kaduna, Nigeria
                  </Text>
                </View>

                <View style={styles.locationBlock}>
                  <Text style={styles.locationLabel}>
                    DROP-OFF
                  </Text>

                  <Text style={styles.locationTitle}>
                    Barnawa
                  </Text>

                  <Text style={styles.locationSubtext}>
                    Kaduna, Nigeria
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* PACKAGE */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>
            PACKAGE INFORMATION
          </Text>

          <View style={styles.card}>
            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="cube-outline"
                  size={20}
                  color="#111111"
                />
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>
                  PACKAGE TYPE
                </Text>

                <Text style={styles.infoValue}>
                  Document
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="person-outline"
                  size={20}
                  color="#111111"
                />
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>
                  RECIPIENT
                </Text>

                <Text style={styles.infoValue}>
                  Recipient
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="call-outline"
                  size={20}
                  color="#111111"
                />
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>
                  CONTACT NUMBER
                </Text>

                <Text style={styles.infoValue}>
                  +234 800 000 0000
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* DELIVERY TIMELINE */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>
            DELIVERY TIMELINE
          </Text>

          <View style={styles.card}>
            <View style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View style={styles.timelineDotActive}>
                  <Ionicons
                    name="checkmark"
                    size={11}
                    color="#FFFFFF"
                  />
                </View>

                <View style={styles.timelineLine} />
              </View>

              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>
                  Delivery completed
                </Text>

                <Text style={styles.timelineSubtitle}>
                  Package delivered successfully
                </Text>

                <Text style={styles.timelineTime}>
                  Aug 28, 2026 • 4:32 PM
                </Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View style={styles.timelineDotActive}>
                  <Ionicons
                    name="checkmark"
                    size={11}
                    color="#FFFFFF"
                  />
                </View>

                <View style={styles.timelineLine} />
              </View>

              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>
                  Out for delivery
                </Text>

                <Text style={styles.timelineSubtitle}>
                  Courier was on the way to the destination
                </Text>

                <Text style={styles.timelineTime}>
                  Aug 28, 2026 • 3:45 PM
                </Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View style={styles.timelineDotActive}>
                  <Ionicons
                    name="checkmark"
                    size={11}
                    color="#FFFFFF"
                  />
                </View>
              </View>

              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>
                  Delivery created
                </Text>

                <Text style={styles.timelineSubtitle}>
                  Delivery request was successfully created
                </Text>

                <Text style={styles.timelineTime}>
                  Aug 28, 2026 • 2:58 PM
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* PAYMENT */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>
            PAYMENT SUMMARY
          </Text>

          <View style={styles.card}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>
                Delivery fee
              </Text>

              <Text style={styles.priceValue}>
                ₦2,500
              </Text>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>
                Payment method
              </Text>

              <Text style={styles.priceValue}>
                Cash
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>
                Total
              </Text>

              <Text style={styles.totalValue}>
                ₦2,500
              </Text>
            </View>
          </View>
        </View>

        {/* SUPPORT BUTTON */}
        <Pressable
          style={({ pressed }) => [
            styles.supportButton,
            pressed && styles.supportPressed,
          ]}
        >
          <Ionicons
            name="help-circle-outline"
            size={20}
            color="#111111"
          />

          <Text style={styles.supportText}>
            Need help with this delivery?
          </Text>

          <Ionicons
            name="chevron-forward"
            size={18}
            color="#999999"
          />
        </Pressable>

        <Text style={styles.footer}>
          SwiftGo Delivery • Thank you for using SwiftGo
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
    paddingBottom: 45,
  },

  /* HEADER */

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

  /* STATUS */

  statusCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#111111",
    borderRadius: 22,
    paddingVertical: 25,
    alignItems: "center",
  },

  successIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#16803C",
    justifyContent: "center",
    alignItems: "center",
  },

  statusTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 13,
  },

  statusSubtitle: {
    fontSize: 11,
    color: "#BDBDBD",
    marginTop: 5,
  },

  statusBadge: {
    marginTop: 13,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
  },

  statusBadgeText: {
    fontSize: 9,
    fontWeight: "900",
    color: "#111111",
    letterSpacing: 0.6,
  },

  /* DELIVERY ID */

  idCard: {
    marginHorizontal: 20,
    marginTop: 12,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  idLabel: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#AAAAAA",
  },

  idValue: {
    fontSize: 14,
    fontWeight: "900",
    color: "#111111",
    marginTop: 4,
  },

  idIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
  },

  /* SECTIONS */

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
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },

  /* ROUTE */

  routeContainer: {
    flexDirection: "row",
  },

  routeIcons: {
    width: 24,
    alignItems: "center",
    paddingTop: 5,
  },

  pickupDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#111111",
  },

  routeLine: {
    width: 1,
    height: 49,
    backgroundColor: "#D8D8D8",
  },

  routeContent: {
    flex: 1,
    marginLeft: 12,
    gap: 25,
  },

  locationBlock: {
    minHeight: 45,
  },

  locationLabel: {
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#AAAAAA",
  },

  locationTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111111",
    marginTop: 4,
  },

  locationSubtext: {
    fontSize: 10,
    color: "#999999",
    marginTop: 2,
  },

  /* INFO */

  infoRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
  },

  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  infoContent: {
    flex: 1,
  },

  infoLabel: {
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.9,
    color: "#AAAAAA",
  },

  infoValue: {
    fontSize: 13,
    fontWeight: "700",
    color: "#222222",
    marginTop: 4,
  },

  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#EEEEEE",
    marginLeft: 52,
  },

  /* TIMELINE */

  timelineItem: {
    flexDirection: "row",
    minHeight: 86,
  },

  timelineLeft: {
    width: 26,
    alignItems: "center",
  },

  timelineDotActive: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#16803C",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },

  timelineLine: {
    width: 1,
    flex: 1,
    backgroundColor: "#D9D9D9",
    marginVertical: -1,
  },

  timelineContent: {
    flex: 1,
    marginLeft: 11,
    paddingBottom: 15,
  },

  timelineTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111111",
  },

  timelineSubtitle: {
    fontSize: 10,
    color: "#888888",
    marginTop: 3,
    lineHeight: 15,
  },

  timelineTime: {
    fontSize: 9,
    color: "#AAAAAA",
    marginTop: 5,
    fontWeight: "600",
  },

  /* PAYMENT */

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 9,
  },

  priceLabel: {
    fontSize: 12,
    color: "#777777",
  },

  priceValue: {
    fontSize: 12,
    fontWeight: "700",
    color: "#222222",
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 14,
  },

  totalLabel: {
    fontSize: 14,
    fontWeight: "900",
    color: "#111111",
  },

  totalValue: {
    fontSize: 18,
    fontWeight: "900",
    color: "#111111",
  },

  /* SUPPORT */

  supportButton: {
    marginHorizontal: 20,
    marginTop: 22,
    minHeight: 56,
    paddingHorizontal: 16,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
  },

  supportText: {
    flex: 1,
    marginLeft: 11,
    fontSize: 12,
    fontWeight: "700",
    color: "#222222",
  },

  supportPressed: {
    opacity: 0.65,
  },

  footer: {
    textAlign: "center",
    fontSize: 10,
    color: "#AAAAAA",
    marginTop: 20,
  },
});

