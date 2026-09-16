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

export default function ConfirmDeliveryScreen() {
  // Temporary data.
  // We'll connect this to the Create Delivery form later.
  const delivery = {
    pickup: "Kaduna Central",
    destination: "Ahmadu Bello University",
    sender: "Faruk Aliyu",
    senderPhone: "0800 000 0000",
    recipient: "Mohammed Ibrahim",
    recipientPhone: "0811 111 1111",
    package: "Documents",
    instructions: "Please handle with care.",
    distance: "5.8 km",
    estimatedTime: "20 min",
    deliveryFee: "₦1,200",
  };

  const handleConfirmDelivery = () => {
    router.push("/delivery-tracking");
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

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>
              Confirm delivery
            </Text>

            <Text style={styles.headerSubtitle}>
              Review your delivery details
            </Text>
          </View>

          <View style={styles.headerSpacer} />
        </View>

        {/* PROGRESS */}
        <View style={styles.progressContainer}>
          <View style={styles.progressActive} />
          <View style={styles.progressActive} />
          <View style={styles.progressInactive} />
        </View>

        {/* ROUTE */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Delivery route
          </Text>

          <View style={styles.routeRow}>
            <View style={styles.routeColumn}>
              <View style={styles.pickupDot} />
              <View style={styles.routeLine} />
              <View style={styles.destinationDot}>
                <Ionicons
                  name="location"
                  size={11}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <View style={styles.locations}>
              <View style={styles.locationBlock}>
                <Text style={styles.locationLabel}>
                  PICKUP
                </Text>

                <Text style={styles.locationText}>
                  {delivery.pickup}
                </Text>
              </View>

              <View style={styles.destinationBlock}>
                <Text style={styles.locationLabel}>
                  DELIVERY
                </Text>

                <Text style={styles.locationText}>
                  {delivery.destination}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* PACKAGE */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}>
              <Ionicons
                name="cube-outline"
                size={22}
                color="#111111"
              />
            </View>

            <View>
              <Text style={styles.cardTitle}>
                Package
              </Text>

              <Text style={styles.cardSubtitle}>
                What you're sending
              </Text>
            </View>
          </View>

          <View style={styles.packageBox}>
            <Text style={styles.packageName}>
              {delivery.package}
            </Text>

            <Text style={styles.packageInstruction}>
              {delivery.instructions}
            </Text>
          </View>
        </View>

        {/* PEOPLE */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            People
          </Text>

          {/* SENDER */}
          <View style={styles.personRow}>
            <View style={styles.personIcon}>
              <Ionicons
                name="arrow-up-outline"
                size={20}
                color="#111111"
              />
            </View>

            <View style={styles.personInfo}>
              <Text style={styles.personLabel}>
                SENDER
              </Text>

              <Text style={styles.personName}>
                {delivery.sender}
              </Text>

              <Text style={styles.personPhone}>
                {delivery.senderPhone}
              </Text>
            </View>
          </View>

          <View style={styles.personDivider} />

          {/* RECIPIENT */}
          <View style={styles.personRow}>
            <View style={styles.personIcon}>
              <Ionicons
                name="arrow-down-outline"
                size={20}
                color="#111111"
              />
            </View>

            <View style={styles.personInfo}>
              <Text style={styles.personLabel}>
                RECIPIENT
              </Text>

              <Text style={styles.personName}>
                {delivery.recipient}
              </Text>

              <Text style={styles.personPhone}>
                {delivery.recipientPhone}
              </Text>
            </View>
          </View>
        </View>

        {/* E-BIKE */}
        <View style={styles.deliveryType}>
          <View style={styles.deliveryTypeLeft}>
            <View style={styles.deliveryIcon}>
              <Ionicons
                name="bicycle-outline"
                size={25}
                color="#111111"
              />
            </View>

            <View>
              <Text style={styles.deliveryTitle}>
                E-Bike Delivery
              </Text>

              <Text style={styles.deliverySubtitle}>
                Fast & eco-friendly delivery
              </Text>
            </View>
          </View>

          <Ionicons
            name="checkmark-circle"
            size={23}
            color="#111111"
          />
        </View>

        {/* TRIP INFO */}
        <View style={styles.tripInfo}>
          <View style={styles.tripItem}>
            <Ionicons
              name="navigate-outline"
              size={19}
              color="#111111"
            />

            <View>
              <Text style={styles.tripLabel}>
                Distance
              </Text>

              <Text style={styles.tripValue}>
                {delivery.distance}
              </Text>
            </View>
          </View>

          <View style={styles.tripDivider} />

          <View style={styles.tripItem}>
            <Ionicons
              name="time-outline"
              size={19}
              color="#111111"
            />

            <View>
              <Text style={styles.tripLabel}>
                Estimated
              </Text>

              <Text style={styles.tripValue}>
                {delivery.estimatedTime}
              </Text>
            </View>
          </View>
        </View>

        {/* PAYMENT */}
        <View style={styles.paymentCard}>
          <View style={styles.paymentLeft}>
            <View style={styles.paymentIcon}>
              <Ionicons
                name="cash-outline"
                size={21}
                color="#111111"
              />
            </View>

            <View>
              <Text style={styles.paymentLabel}>
                PAYMENT
              </Text>

              <Text style={styles.paymentMethod}>
                Cash on delivery
              </Text>
            </View>
          </View>

          <Pressable>
            <Text style={styles.changeText}>
              Change
            </Text>
          </Pressable>
        </View>

        {/* PRICE */}
        <View style={styles.priceRow}>
          <View>
            <Text style={styles.priceLabel}>
              Delivery fee
            </Text>

            <Text style={styles.priceNote}>
              Estimated delivery cost
            </Text>
          </View>

          <Text style={styles.price}>
            {delivery.deliveryFee}
          </Text>
        </View>

        {/* CONFIRM */}
        <Pressable
          style={styles.confirmButton}
          onPress={handleConfirmDelivery}
        >
          <Text style={styles.confirmText}>
            Confirm Delivery
          </Text>

          <Ionicons
            name="arrow-forward"
            size={21}
            color="#FFFFFF"
          />
        </Pressable>

        {/* CANCEL */}
        <Pressable
          style={styles.cancelButton}
          onPress={() => router.replace("/home")}
        >
          <Text style={styles.cancelText}>
            Cancel delivery
          </Text>
        </Pressable>

        {/* SAFETY */}
        <View style={styles.safety}>
          <Ionicons
            name="shield-checkmark-outline"
            size={17}
            color="#777777"
          />

          <Text style={styles.safetyText}>
            Your package is handled securely by SwiftGo.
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
    borderRadius: 23,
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

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#111111",
    marginBottom: 18,
  },

  /* ROUTE */

  routeRow: {
    flexDirection: "row",
  },

  routeColumn: {
    width: 28,
    alignItems: "center",
  },

  pickupDot: {
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: "#111111",
  },

  routeLine: {
    width: 1,
    height: 52,
    backgroundColor: "#D5D5D5",
  },

  destinationDot: {
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
  },

  locations: {
    flex: 1,
    marginLeft: 12,
  },

  locationBlock: {
    marginBottom: 28,
  },

  destinationBlock: {
    marginTop: 1,
  },

  locationLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#999999",
    letterSpacing: 0.5,
  },

  locationText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111111",
    marginTop: 4,
  },

  /* CARD HEADER */

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 17,
  },

  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111111",
  },

  cardSubtitle: {
    fontSize: 11,
    color: "#888888",
    marginTop: 3,
  },

  packageBox: {
    backgroundColor: "#F5F6F8",
    borderRadius: 15,
    padding: 14,
  },

  packageName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111111",
  },

  packageInstruction: {
    fontSize: 12,
    color: "#777777",
    marginTop: 5,
  },

  /* PEOPLE */

  personRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  personIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
  },

  personInfo: {
    marginLeft: 12,
  },

  personLabel: {
    fontSize: 9,
    fontWeight: "800",
    color: "#999999",
  },

  personName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111111",
    marginTop: 2,
  },

  personPhone: {
    fontSize: 11,
    color: "#777777",
    marginTop: 2,
  },

  personDivider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 15,
  },

  /* DELIVERY TYPE */

  deliveryType: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 17,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  deliveryTypeLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  deliveryIcon: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  deliveryTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111111",
  },

  deliverySubtitle: {
    fontSize: 11,
    color: "#777777",
    marginTop: 4,
  },

  /* TRIP */

  tripInfo: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  tripItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  tripDivider: {
    width: 1,
    height: 35,
    backgroundColor: "#E5E5E5",
    marginHorizontal: 8,
  },

  tripLabel: {
    fontSize: 10,
    color: "#999999",
  },

  tripValue: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111111",
    marginTop: 3,
  },

  /* PAYMENT */

  paymentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 17,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  paymentLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  paymentIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  paymentLabel: {
    fontSize: 9,
    color: "#999999",
    fontWeight: "800",
  },

  paymentMethod: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111111",
    marginTop: 3,
  },

  changeText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111111",
  },

  /* PRICE */

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  priceLabel: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111111",
  },

  priceNote: {
    fontSize: 11,
    color: "#999999",
    marginTop: 3,
  },

  price: {
    fontSize: 25,
    fontWeight: "900",
    color: "#111111",
  },

  /* BUTTON */

  confirmButton: {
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

  confirmText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  cancelButton: {
    alignItems: "center",
    marginTop: 15,
  },

  cancelText: {
    color: "#777777",
    fontSize: 14,
    fontWeight: "700",
  },

  /* SAFETY */

  safety: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    marginTop: 20,
  },

  safetyText: {
    fontSize: 11,
    color: "#888888",
  },
});
