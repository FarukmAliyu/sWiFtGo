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

const deliveries = [
  {
    id: "SWG-10245",
    date: "Aug 28, 2026",
    time: "4:32 PM",
    pickup: "Kaduna Central",
    destination: "Barnawa",
    type: "Document",
    amount: "₦2,500",
    status: "Delivered",
    statusColor: "#16803C",
    statusBg: "#EAF7EF",
    icon: "document-text-outline" as const,
  },
  {
    id: "SWG-10244",
    date: "Aug 27, 2026",
    time: "11:15 AM",
    pickup: "Kawo",
    destination: "Malali",
    type: "Package",
    amount: "₦3,800",
    status: "Delivered",
    statusColor: "#16803C",
    statusBg: "#EAF7EF",
    icon: "cube-outline" as const,
  },
  {
    id: "SWG-10243",
    date: "Aug 25, 2026",
    time: "2:48 PM",
    pickup: "Sabon Tasha",
    destination: "Kaduna North",
    type: "Small package",
    amount: "₦2,200",
    status: "Delivered",
    statusColor: "#16803C",
    statusBg: "#EAF7EF",
    icon: "cube-outline" as const,
  },
  {
    id: "SWG-10242",
    date: "Aug 23, 2026",
    time: "9:20 AM",
    pickup: "Ungwan Rimi",
    destination: "Barnawa",
    type: "Envelope",
    amount: "₦1,800",
    status: "Cancelled",
    statusColor: "#D32F2F",
    statusBg: "#FFF0F0",
    icon: "mail-outline" as const,
  },
  {
    id: "SWG-10241",
    date: "Aug 21, 2026",
    time: "5:05 PM",
    pickup: "Kaduna South",
    destination: "Kawo",
    type: "Package",
    amount: "₦3,200",
    status: "Delivered",
    statusColor: "#16803C",
    statusBg: "#EAF7EF",
    icon: "cube-outline" as const,
  },
];

export default function HistoryScreen() {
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

          <Text style={styles.headerTitle}>Delivery History</Text>

          <View style={styles.spacer} />
        </View>

        {/* SUMMARY */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Ionicons
              name="cube-outline"
              size={24}
              color="#111111"
            />
          </View>

          <View style={styles.summaryContent}>
            <Text style={styles.summaryLabel}>
              TOTAL DELIVERIES
            </Text>

            <Text style={styles.summaryValue}>12</Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryContent}>
            <Text style={styles.summaryLabel}>
              COMPLETED
            </Text>

            <Text style={styles.summaryValue}>10</Text>
          </View>
        </View>

        {/* HISTORY */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent deliveries</Text>

          <Text style={styles.sectionCount}>
            {deliveries.length} deliveries
          </Text>
        </View>

        <View style={styles.historyList}>
          {deliveries.map((delivery, index) => (
            <Pressable
              key={delivery.id}
              style={({ pressed }) => [
                styles.deliveryCard,
                pressed && styles.cardPressed,
              ]}
              onPress={() =>
                router.push({
                  pathname: "/delivery-details",
                  params: {
                    id: delivery.id,
                  },
                })
              }
            >
              {/* TOP */}
              <View style={styles.deliveryTop}>
                <View style={styles.packageIcon}>
                  <Ionicons
                    name={delivery.icon}
                    size={21}
                    color="#111111"
                  />
                </View>

                <View style={styles.deliveryInfo}>
                  <Text style={styles.deliveryType}>
                    {delivery.type}
                  </Text>

                  <Text style={styles.deliveryId}>
                    {delivery.id}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor: delivery.statusBg,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color: delivery.statusColor,
                      },
                    ]}
                  >
                    {delivery.status}
                  </Text>
                </View>
              </View>

              {/* ROUTE */}
              <View style={styles.routeContainer}>
                <View style={styles.routeIcons}>
                  <View style={styles.routeDot} />

                  <View style={styles.routeLine} />

                  <Ionicons
                    name="location"
                    size={17}
                    color="#111111"
                  />
                </View>

                <View style={styles.routeInfo}>
                  <View style={styles.routeRow}>
                    <Text style={styles.routeLabel}>
                      PICKUP
                    </Text>

                    <Text style={styles.routeText}>
                      {delivery.pickup}
                    </Text>
                  </View>

                  <View style={styles.routeRow}>
                    <Text style={styles.routeLabel}>
                      DROP-OFF
                    </Text>

                    <Text style={styles.routeText}>
                      {delivery.destination}
                    </Text>
                  </View>
                </View>
              </View>

              {/* BOTTOM */}
              <View style={styles.cardFooter}>
                <View>
                  <Text style={styles.date}>
                    {delivery.date}
                  </Text>

                  <Text style={styles.time}>
                    {delivery.time}
                  </Text>
                </View>

                <View style={styles.amountContainer}>
                  <Text style={styles.amountLabel}>
                    TOTAL
                  </Text>

                  <Text style={styles.amount}>
                    {delivery.amount}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color="#AAAAAA"
                />
              </View>
            </Pressable>
          ))}
        </View>

        {/* EMPTY / END MESSAGE */}
        <View style={styles.endMessage}>
          <View style={styles.endLine} />

          <Text style={styles.endText}>
            You're all caught up
          </Text>

          <View style={styles.endLine} />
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
    paddingBottom: 45,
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

  /* SUMMARY */

  summaryCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    minHeight: 92,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.03,
    shadowRadius: 8,

    elevation: 1,
  },

  summaryIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  summaryContent: {
    flex: 1,
  },

  summaryLabel: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: "#999999",
    marginBottom: 4,
  },

  summaryValue: {
    fontSize: 22,
    fontWeight: "900",
    color: "#111111",
  },

  summaryDivider: {
    width: 1,
    height: 42,
    backgroundColor: "#EEEEEE",
    marginHorizontal: 18,
  },

  /* SECTION */

  sectionHeader: {
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111111",
  },

  sectionCount: {
    fontSize: 11,
    color: "#999999",
    fontWeight: "600",
  },

  /* DELIVERY CARD */

  historyList: {
    gap: 12,
  },

  deliveryCard: {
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

  cardPressed: {
    opacity: 0.65,
  },

  deliveryTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  packageIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  deliveryInfo: {
    flex: 1,
  },

  deliveryType: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111111",
  },

  deliveryId: {
    fontSize: 10,
    color: "#999999",
    marginTop: 4,
    fontWeight: "600",
  },

  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 9,
  },

  statusText: {
    fontSize: 9,
    fontWeight: "800",
  },

  /* ROUTE */

  routeContainer: {
    flexDirection: "row",
    marginTop: 17,
    paddingBottom: 15,
  },

  routeIcons: {
    width: 22,
    alignItems: "center",
    paddingTop: 4,
  },

  routeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#111111",
  },

  routeLine: {
    width: 1,
    height: 22,
    backgroundColor: "#D9D9D9",
  },

  routeInfo: {
    flex: 1,
    marginLeft: 10,
    gap: 13,
  },

  routeRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  routeLabel: {
    width: 57,
    fontSize: 8,
    fontWeight: "800",
    color: "#AAAAAA",
    letterSpacing: 0.7,
  },

  routeText: {
    flex: 1,
    fontSize: 12,
    fontWeight: "700",
    color: "#333333",
  },

  /* FOOTER */

  cardFooter: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#EEEEEE",
    paddingTop: 13,
    flexDirection: "row",
    alignItems: "center",
  },

  date: {
    fontSize: 11,
    fontWeight: "700",
    color: "#555555",
  },

  time: {
    fontSize: 10,
    color: "#AAAAAA",
    marginTop: 3,
  },

  amountContainer: {
    marginLeft: "auto",
    marginRight: 12,
    alignItems: "flex-end",
  },

  amountLabel: {
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.8,
    color: "#AAAAAA",
  },

  amount: {
    fontSize: 14,
    fontWeight: "900",
    color: "#111111",
    marginTop: 2,
  },

  /* END */

  endMessage: {
    marginHorizontal: 20,
    marginTop: 28,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  endLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E1E2E4",
  },

  endText: {
    fontSize: 10,
    color: "#AAAAAA",
    fontWeight: "600",
  },
});
