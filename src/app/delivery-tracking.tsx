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

export default function DeliveryTrackingScreen() {
  const delivery = {
    trackingId: "SG-284719",
    pickup: "Kaduna Central",
    destination: "Ahmadu Bello University",
    courierName: "Searching for courier...",
    courierRating: "4.9",
    eta: "20 min",
    fee: "₦1,200",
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
            onPress={() => router.replace("/home")}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color="#111111"
            />
          </Pressable>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>
              Track delivery
            </Text>

            <Text style={styles.trackingId}>
              #{delivery.trackingId}
            </Text>
          </View>

          <Pressable style={styles.helpButton}>
            <Ionicons
              name="help-circle-outline"
              size={23}
              color="#111111"
            />
          </Pressable>
        </View>

        {/* MAP */}
        <View style={styles.map}>
          <View style={styles.roadHorizontal} />
          <View style={styles.roadDiagonalOne} />
          <View style={styles.roadDiagonalTwo} />

          {/* ROUTE */}
          <View style={styles.routeLine} />

          {/* PICKUP */}
          <View style={styles.pickupMarker}>
            <Ionicons
              name="navigate"
              size={18}
              color="#FFFFFF"
            />
          </View>

          {/* DESTINATION */}
          <View style={styles.destinationMarker}>
            <Ionicons
              name="location"
              size={19}
              color="#FFFFFF"
            />
          </View>

          {/* COURIER */}
          <View style={styles.courierMarker}>
            <Ionicons
              name="bicycle"
              size={18}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.mapLabelPickup}>
            <Text style={styles.mapLabelText}>
              Pickup
            </Text>
          </View>

          <View style={styles.mapLabelDestination}>
            <Text style={styles.mapLabelText}>
              Delivery
            </Text>
          </View>
        </View>

        {/* STATUS */}
        <View style={styles.statusCard}>
          <View style={styles.statusIcon}>
            <Ionicons
              name="search"
              size={23}
              color="#111111"
            />
          </View>

          <View style={styles.statusContent}>
            <Text style={styles.statusTitle}>
              Finding a courier
            </Text>

            <Text style={styles.statusSubtitle}>
              We're looking for the nearest available
              e-bike courier.
            </Text>
          </View>

          <View style={styles.loadingDot} />
        </View>

        {/* ETA */}
        <View style={styles.etaCard}>
          <View>
            <Text style={styles.etaLabel}>
              ESTIMATED DELIVERY
            </Text>

            <Text style={styles.etaValue}>
              {delivery.eta}
            </Text>

            <Text style={styles.etaSubtext}>
              Your package should arrive within this time.
            </Text>
          </View>

          <View style={styles.etaIcon}>
            <Ionicons
              name="time-outline"
              size={27}
              color="#111111"
            />
          </View>
        </View>

        {/* ROUTE DETAILS */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Delivery route
          </Text>

          <View style={styles.locationRow}>
            <View style={styles.locationColumn}>
              <View style={styles.pickupDot} />
              <View style={styles.verticalLine} />
              <View style={styles.destinationDot}>
                <Ionicons
                  name="location"
                  size={10}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <View style={styles.locationContent}>
              <View style={styles.locationBlock}>
                <Text style={styles.locationLabel}>
                  PICKUP
                </Text>

                <Text style={styles.locationText}>
                  {delivery.pickup}
                </Text>
              </View>

              <View>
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

        {/* COURIER */}
        <View style={styles.card}>
          <View style={styles.courierHeader}>
            <Text style={styles.sectionTitle}>
              Your courier
            </Text>

            <View style={styles.verified}>
              <Ionicons
                name="shield-checkmark"
                size={14}
                color="#111111"
              />

              <Text style={styles.verifiedText}>
                Verified
              </Text>
            </View>
          </View>

          <View style={styles.courierRow}>
            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={29}
                color="#777777"
              />
            </View>

            <View style={styles.courierInfo}>
              <Text style={styles.courierName}>
                {delivery.courierName}
              </Text>

              <View style={styles.ratingRow}>
                <Ionicons
                  name="star"
                  size={13}
                  color="#111111"
                />

                <Text style={styles.rating}>
                  {delivery.courierRating}
                </Text>

                <Text style={styles.ratingText}>
                  rating
                </Text>
              </View>
            </View>

            <View style={styles.courierVehicle}>
              <Ionicons
                name="bicycle-outline"
                size={25}
                color="#111111"
              />

              <Text style={styles.vehicleText}>
                E-Bike
              </Text>
            </View>
          </View>

          <View style={styles.contactRow}>
            <Pressable style={styles.contactButton}>
              <Ionicons
                name="call-outline"
                size={19}
                color="#111111"
              />

              <Text style={styles.contactText}>
                Call
              </Text>
            </Pressable>

            <Pressable style={styles.contactButton}>
              <Ionicons
                name="chatbubble-outline"
                size={18}
                color="#111111"
              />

              <Text style={styles.contactText}>
                Message
              </Text>
            </Pressable>
          </View>
        </View>

        {/* PACKAGE */}
        <View style={styles.packageCard}>
          <View style={styles.packageIcon}>
            <Ionicons
              name="cube-outline"
              size={23}
              color="#111111"
            />
          </View>

          <View style={styles.packageContent}>
            <Text style={styles.packageTitle}>
              Package secured
            </Text>

            <Text style={styles.packageText}>
              Your package will remain protected throughout
              the delivery.
            </Text>
          </View>

          <Ionicons
            name="checkmark-circle"
            size={23}
            color="#111111"
          />
        </View>

        {/* FEE */}
        <View style={styles.feeRow}>
          <View>
            <Text style={styles.feeLabel}>
              Delivery fee
            </Text>

            <Text style={styles.feeSubtext}>
              Cash on delivery
            </Text>
          </View>

          <Text style={styles.fee}>
            {delivery.fee}
          </Text>
        </View>

        {/* CANCEL */}
        <Pressable
          style={styles.cancelButton}
          onPress={() =>
            router.replace("/home")
          }
        >
          <Text style={styles.cancelText}>
            Cancel delivery
          </Text>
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
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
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

  headerCenter: {
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111111",
  },

  trackingId: {
    fontSize: 10,
    color: "#999999",
    marginTop: 3,
    fontWeight: "700",
  },

  helpButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
  },

  /* MAP */

  map: {
    height: 275,
    backgroundColor: "#E7E9EB",
    position: "relative",
    overflow: "hidden",
  },

  roadHorizontal: {
    position: "absolute",
    width: "130%",
    height: 45,
    backgroundColor: "#FFFFFF",
    opacity: 0.65,
    left: "-15%",
    top: "45%",
  },

  roadDiagonalOne: {
    position: "absolute",
    width: 380,
    height: 25,
    backgroundColor: "#FFFFFF",
    opacity: 0.65,
    transform: [{ rotate: "25deg" }],
    left: -80,
    top: 70,
  },

  roadDiagonalTwo: {
    position: "absolute",
    width: 400,
    height: 23,
    backgroundColor: "#FFFFFF",
    opacity: 0.65,
    transform: [{ rotate: "-28deg" }],
    right: -100,
    bottom: 65,
  },

  routeLine: {
    position: "absolute",
    width: 175,
    height: 4,
    backgroundColor: "#111111",
    left: "27%",
    top: "51%",
    transform: [{ rotate: "-25deg" }],
  },

  pickupMarker: {
    position: "absolute",
    left: "16%",
    top: "58%",
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  destinationMarker: {
    position: "absolute",
    right: "15%",
    top: "23%",
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  courierMarker: {
    position: "absolute",
    left: "49%",
    top: "43%",
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    elevation: 7,
  },

  mapLabelPickup: {
    position: "absolute",
    left: "13%",
    top: "76%",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 9,
  },

  mapLabelDestination: {
    position: "absolute",
    right: "10%",
    top: "12%",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 9,
  },

  mapLabelText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#111111",
  },

  /* STATUS */

  statusCard: {
    marginHorizontal: 20,
    marginTop: -25,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    elevation: 7,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  statusIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
  },

  statusContent: {
    flex: 1,
    marginLeft: 12,
  },

  statusTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111111",
  },

  statusSubtitle: {
    fontSize: 11,
    lineHeight: 16,
    color: "#777777",
    marginTop: 4,
  },

  loadingDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#111111",
  },

  /* ETA */

  etaCard: {
    marginHorizontal: 20,
    marginTop: 15,
    backgroundColor: "#111111",
    borderRadius: 22,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  etaLabel: {
    color: "#999999",
    fontSize: 9,
    fontWeight: "800",
  },

  etaValue: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "900",
    marginTop: 3,
  },

  etaSubtext: {
    color: "#AAAAAA",
    fontSize: 10,
    marginTop: 3,
  },

  etaIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  /* CARD */

  card: {
    marginHorizontal: 20,
    marginTop: 15,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111111",
  },

  /* ROUTE */

  locationRow: {
    flexDirection: "row",
    marginTop: 18,
  },

  locationColumn: {
    width: 25,
    alignItems: "center",
  },

  pickupDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#111111",
  },

  verticalLine: {
    width: 1,
    height: 47,
    backgroundColor: "#D5D5D5",
  },

  destinationDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
  },

  locationContent: {
    flex: 1,
    marginLeft: 12,
  },

  locationBlock: {
    marginBottom: 27,
  },

  locationLabel: {
    fontSize: 9,
    color: "#999999",
    fontWeight: "800",
  },

  locationText: {
    fontSize: 14,
    color: "#111111",
    fontWeight: "700",
    marginTop: 4,
  },

  /* COURIER */

  courierHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 17,
  },

  verified: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  verifiedText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#777777",
  },

  courierRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: "#EEEEEE",
    justifyContent: "center",
    alignItems: "center",
  },

  courierInfo: {
    flex: 1,
    marginLeft: 12,
  },

  courierName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111111",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    gap: 4,
  },

  rating: {
    fontSize: 11,
    fontWeight: "800",
  },

  ratingText: {
    fontSize: 10,
    color: "#999999",
  },

  courierVehicle: {
    alignItems: "center",
  },

  vehicleText: {
    fontSize: 9,
    color: "#777777",
    marginTop: 3,
    fontWeight: "700",
  },

  contactRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 17,
  },

  contactButton: {
    flex: 1,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 7,
  },

  contactText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#111111",
  },

  /* PACKAGE */

  packageCard: {
    marginHorizontal: 20,
    marginTop: 15,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
  },

  packageIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
  },

  packageContent: {
    flex: 1,
    marginHorizontal: 11,
  },

  packageTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#111111",
  },

  packageText: {
    fontSize: 10,
    color: "#777777",
    lineHeight: 15,
    marginTop: 3,
  },

  /* FEE */

  feeRow: {
    marginHorizontal: 20,
    marginTop: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  feeLabel: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111111",
  },

  feeSubtext: {
    fontSize: 10,
    color: "#999999",
    marginTop: 3,
  },

  fee: {
    fontSize: 23,
    fontWeight: "900",
    color: "#111111",
  },

  /* CANCEL */

  cancelButton: {
    alignItems: "center",
    marginTop: 18,
  },

  cancelText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#888888",
  },
});

