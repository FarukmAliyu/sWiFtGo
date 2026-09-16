import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import MapView, {
  Marker,
  Polyline,
  Region,
} from "react-native-maps";

type DeliveryStatus =
  | "created"
  | "pickup"
  | "picked-up"
  | "on-the-way"
  | "delivered";

type Coordinate = {
  latitude: number;
  longitude: number;
};

/* =========================================================
   DEMO MAP LOCATIONS
========================================================= */

const pickupLocation: Coordinate = {
  latitude: 10.5105,
  longitude: 7.4165,
};

const destinationLocation: Coordinate = {
  latitude: 10.5285,
  longitude: 7.4355,
};

const initialCourierLocation: Coordinate = {
  latitude: 10.5105,
  longitude: 7.4165,
};

const mapRegion: Region = {
  latitude: 10.5195,
  longitude: 7.426,
  latitudeDelta: 0.045,
  longitudeDelta: 0.045,
};

/* =========================================================
   PRICING
========================================================= */

const BASE_FEE = 500;
const PRICE_PER_KM = 180;
const MINIMUM_FEE = 800;

/*
  Demo distance.

  Later this will be replaced with actual road distance
  from Google Maps / another maps service.
*/
const DEMO_DISTANCE_KM = 7.4;

const calculateDeliveryFee = (
  distance: number
) => {
  const calculated =
    BASE_FEE + distance * PRICE_PER_KM;

  return Math.max(
    MINIMUM_FEE,
    Math.round(calculated / 50) * 50
  );
};

const calculateDeliveryTime = (
  distance: number
) => {
  const minimum = 20;
  const maximum = 30;

  const extraTime = Math.round(distance * 1.5);

  return {
    minimum: minimum + extraTime,
    maximum: maximum + extraTime,
  };
};

/* =========================================================
   MAIN SCREEN
========================================================= */

export default function CreateDeliveryScreen() {
  /* =======================================================
     FORM STATE
  ======================================================= */

  const [pickupName, setPickupName] =
    useState("");

  const [pickupAddress, setPickupAddress] =
    useState("");

  const [recipientName, setRecipientName] =
    useState("");

  const [recipientPhone, setRecipientPhone] =
    useState("");

  const [deliveryAddress, setDeliveryAddress] =
    useState("");

  const [packageDescription, setPackageDescription] =
    useState("");

  /* =======================================================
     DELIVERY STATE
  ======================================================= */

  const [deliveryCreated, setDeliveryCreated] =
    useState(false);

  const [status, setStatus] =
    useState<DeliveryStatus>("created");

  /* =======================================================
     TRACKING STATE
  ======================================================= */

  const [courierLocation, setCourierLocation] =
    useState<Coordinate>(
      initialCourierLocation
    );

  const [eta, setEta] = useState(28);

  /* =======================================================
     PRICE
  ======================================================= */

  const deliveryFee = calculateDeliveryFee(
    DEMO_DISTANCE_KM
  );

  const deliveryTime = calculateDeliveryTime(
    DEMO_DISTANCE_KM
  );

  /* =======================================================
     COURIER MOVEMENT SIMULATION
  ======================================================= */

  useEffect(() => {
    if (status !== "on-the-way") {
      return;
    }

    let progress = 0;

    const interval = setInterval(() => {
      progress += 0.04;

      if (progress >= 1) {
        progress = 1;
        clearInterval(interval);
      }

      const latitude =
        pickupLocation.latitude +
        (destinationLocation.latitude -
          pickupLocation.latitude) *
          progress;

      const longitude =
        pickupLocation.longitude +
        (destinationLocation.longitude -
          pickupLocation.longitude) *
          progress;

      setCourierLocation({
        latitude,
        longitude,
      });

      const remainingMinutes = Math.max(
        1,
        Math.round(28 - progress * 27)
      );

      setEta(remainingMinutes);
    }, 1200);

    return () => clearInterval(interval);
  }, [status]);

  /* =======================================================
     WHEN DELIVERED
  ======================================================= */

  useEffect(() => {
    if (status === "delivered") {
      setCourierLocation(
        destinationLocation
      );

      setEta(0);
    }
  }, [status]);

  /* =======================================================
     ROUTE
  ======================================================= */

  const routeCoordinates = useMemo(
    () => [
      pickupLocation,
      courierLocation,
      destinationLocation,
    ],
    [courierLocation]
  );

  /* =======================================================
     CREATE DELIVERY
  ======================================================= */

  const handleCreateDelivery = () => {
    if (
      !pickupName.trim() ||
      !pickupAddress.trim() ||
      !recipientName.trim() ||
      !recipientPhone.trim() ||
      !deliveryAddress.trim() ||
      !packageDescription.trim()
    ) {
      Alert.alert(
        "Missing information",
        "Please complete all delivery details before continuing."
      );

      return;
    }

    setDeliveryCreated(true);
    setStatus("pickup");
  };

  /* =======================================================
     STATUS UPDATE
  ======================================================= */

  const handleStatusUpdate = (
    nextStatus: DeliveryStatus
  ) => {
    if (nextStatus === "on-the-way") {
      setCourierLocation(
        pickupLocation
      );

      setEta(28);
    }

    setStatus(nextStatus);
  };

  /* =======================================================
     RESET
  ======================================================= */

  const handleReset = () => {
    setPickupName("");
    setPickupAddress("");
    setRecipientName("");
    setRecipientPhone("");
    setDeliveryAddress("");
    setPackageDescription("");

    setDeliveryCreated(false);
    setStatus("created");

    setCourierLocation(
      initialCourierLocation
    );

    setEta(28);
  };

  /* =======================================================
     DELIVERY STATUS SCREEN
  ======================================================= */

  if (deliveryCreated) {
    const statusText: Record<
      DeliveryStatus,
      string
    > = {
      created:
        "Your delivery request has been created.",

      pickup:
        "Courier is preparing to pick up your package.",

      "picked-up":
        "Your package has been picked up.",

      "on-the-way":
        "Your package is on the way.",

      delivered:
        "Your package was delivered safely.",
    };

    return (
      <SafeAreaView
        style={styles.container}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            styles.content
          }
        >
          {/* HEADER */}

          <View style={styles.header}>
            <Pressable
              style={styles.backButton}
              onPress={() =>
                router.back()
              }
            >
              <Ionicons
                name="arrow-back"
                size={21}
                color="#111111"
              />
            </Pressable>

            <View>
              <Text
                style={styles.headerTitle}
              >
                Delivery Status
              </Text>

              <Text
                style={styles.headerSubtitle}
              >
                SwiftGo • SG4827
              </Text>
            </View>
          </View>

          {/* SUCCESS CARD */}

          <View style={styles.successCard}>
            <View
              style={styles.successIcon}
            >
              <Ionicons
                name="checkmark"
                size={28}
                color="#FFFFFF"
              />
            </View>

            <Text
              style={styles.successTitle}
            >
              Delivery created
            </Text>

            <Text
              style={styles.successText}
            >
              Your delivery request has been
              created successfully.
            </Text>
          </View>

          {/* CURRENT STATUS */}

          <View
            style={styles.currentStatusCard}
          >
            <View
              style={styles.statusHeaderRow}
            >
              <View>
                <Text
                  style={styles.statusEyebrow}
                >
                  CURRENT STATUS
                </Text>

                <Text
                  style={
                    styles.currentStatusTitle
                  }
                >
                  {status === "pickup" &&
                    "Courier pickup pending"}

                  {status === "picked-up" &&
                    "Package picked up"}

                  {status === "on-the-way" &&
                    "Package on the way"}

                  {status === "delivered" &&
                    "Delivered safely"}
                </Text>
              </View>

              <View
                style={styles.statusBadge}
              >
                <View
                  style={[
                    styles.statusDot,
                    status ===
                      "delivered" &&
                      styles.statusDotDelivered,
                  ]}
                />

                <Text
                  style={
                    styles.statusBadgeText
                  }
                >
                  {status ===
                  "on-the-way"
                    ? "LIVE"
                    : status ===
                      "delivered"
                    ? "DONE"
                    : "ACTIVE"}
                </Text>
              </View>
            </View>

            <Text
              style={
                styles.currentStatusText
              }
            >
              {statusText[status]}
            </Text>
          </View>

          {/* =================================================
              LIVE TRACKING
          ================================================= */}

          {(status === "picked-up" ||
            status === "on-the-way") && (
            <>
              <View
                style={styles.sectionHeader}
              >
                <View>
                  <Text
                    style={
                      styles.sectionTitle
                    }
                  >
                    Live tracking
                  </Text>

                  <Text
                    style={
                      styles.trackingSubtitle
                    }
                  >
                    Follow your package in
                    real time
                  </Text>
                </View>

                {status ===
                  "on-the-way" && (
                  <View
                    style={
                      styles.liveBadge
                    }
                  >
                    <View
                      style={
                        styles.liveDot
                      }
                    />

                    <Text
                      style={
                        styles.liveText
                      }
                    >
                      LIVE
                    </Text>
                  </View>
                )}
              </View>

              {/* MAP */}

              <View
                style={styles.mapCard}
              >
                <MapView
                  style={styles.map}
                  initialRegion={
                    mapRegion
                  }
                  showsUserLocation={
                    false
                  }
                  showsCompass={false}
                  showsScale={false}
                  toolbarEnabled={false}
                >
                  {/* PICKUP */}

                  <Marker
                    coordinate={
                      pickupLocation
                    }
                    title="Pickup"
                    description={
                      pickupAddress
                    }
                  >
                    <View
                      style={
                        styles.pickupMarker
                      }
                    >
                      <Ionicons
                        name="location"
                        size={20}
                        color="#FFFFFF"
                      />
                    </View>
                  </Marker>

                  {/* DESTINATION */}

                  <Marker
                    coordinate={
                      destinationLocation
                    }
                    title="Delivery destination"
                    description={
                      deliveryAddress
                    }
                  >
                    <View
                      style={
                        styles.destinationMarker
                      }
                    >
                      <Ionicons
                        name="home"
                        size={18}
                        color="#FFFFFF"
                      />
                    </View>
                  </Marker>

                  {/* COURIER */}

                  <Marker
                    coordinate={
                      courierLocation
                    }
                    title="SwiftGo Courier"
                    description="Courier location"
                  >
                    <View
                      style={
                        styles.courierMarker
                      }
                    >
                      <Ionicons
                        name="bicycle"
                        size={22}
                        color="#FFFFFF"
                      />
                    </View>
                  </Marker>

                  {/* ROUTE */}

                  <Polyline
                    coordinates={
                      routeCoordinates
                    }
                    strokeWidth={4}
                    strokeColor="#111111"
                    lineDashPattern={[
                      8,
                      6,
                    ]}
                  />
                </MapView>

                {/* MAP OVERLAY */}

                <View
                  style={
                    styles.mapOverlay
                  }
                >
                  <View
                    style={
                      styles.mapOverlayIcon
                    }
                  >
                    <Ionicons
                      name="navigate"
                      size={16}
                      color="#111111"
                    />
                  </View>

                  <View>
                    <Text
                      style={
                        styles.mapOverlayTitle
                      }
                    >
                      Courier is on the way
                    </Text>

                    <Text
                      style={
                        styles.mapOverlayText
                      }
                    >
                      Location updates
                      automatically
                    </Text>
                  </View>
                </View>
              </View>

              {/* ETA */}

              <View
                style={styles.etaCard}
              >
                <View
                  style={styles.etaLeft}
                >
                  <View
                    style={styles.etaIcon}
                  >
                    <Ionicons
                      name="time-outline"
                      size={21}
                      color="#111111"
                    />
                  </View>

                  <View>
                    <Text
                      style={styles.etaLabel}
                    >
                      ESTIMATED ARRIVAL
                    </Text>

                    <Text
                      style={styles.etaValue}
                    >
                      {status ===
                      "picked-up"
                        ? `${deliveryTime.minimum}-${deliveryTime.maximum} min`
                        : `${eta} min`}
                    </Text>
                  </View>
                </View>

                <View
                  style={styles.etaRight}
                >
                  <Ionicons
                    name="bicycle"
                    size={23}
                    color="#111111"
                  />
                </View>
              </View>

              {/* COURIER */}

              <View
                style={
                  styles.courierCard
                }
              >
                <View
                  style={
                    styles.courierAvatar
                  }
                >
                  <Ionicons
                    name="person"
                    size={25}
                    color="#FFFFFF"
                  />
                </View>

                <View
                  style={styles.courierInfo}
                >
                  <Text
                    style={
                      styles.courierLabel
                    }
                  >
                    YOUR COURIER
                  </Text>

                  <Text
                    style={
                      styles.courierName
                    }
                  >
                    Mohammed Ibrahim
                  </Text>

                  <View
                    style={
                      styles.courierMeta
                    }
                  >
                    <Ionicons
                      name="star"
                      size={13}
                      color="#111111"
                    />

                    <Text
                      style={
                        styles.courierRating
                      }
                    >
                      4.9
                    </Text>

                    <Text
                      style={
                        styles.metaDivider
                      }
                    >
                      •
                    </Text>

                    <Text
                      style={
                        styles.courierVehicle
                      }
                    >
                      SwiftGo E-bike
                    </Text>
                  </View>
                </View>

                <Pressable
                  style={
                    styles.callButton
                  }
                  onPress={() =>
                    Alert.alert(
                      "Contact Courier",
                      "Calling Mohammed Ibrahim..."
                    )
                  }
                >
                  <Ionicons
                    name="call"
                    size={19}
                    color="#FFFFFF"
                  />
                </Pressable>
              </View>
            </>
          )}

          {/* =================================================
              DELIVERY TIMELINE
          ================================================= */}

          <View
            style={styles.sectionHeader}
          >
            <Text
              style={styles.sectionTitle}
            >
              Delivery progress
            </Text>
          </View>

          <View
            style={styles.timelineCard}
          >
            {/* STEP 1 */}

            <View
              style={styles.timelineRow}
            >
              <View
                style={[
                  styles.timelineCircle,
                  styles.completedCircle,
                ]}
              >
                <Ionicons
                  name="checkmark"
                  size={17}
                  color="#FFFFFF"
                />
              </View>

              <View
                style={
                  styles.timelineContent
                }
              >
                <Text
                  style={
                    styles.timelineTitle
                  }
                >
                  Delivery created
                </Text>

                <Text
                  style={
                    styles.timelineText
                  }
                >
                  Your request has been
                  received.
                </Text>
              </View>
            </View>

            <View
              style={styles.timelineLine}
            />

            {/* STEP 2 */}

            <View
              style={styles.timelineRow}
            >
              <View
                style={[
                  styles.timelineCircle,
                  status !== "pickup" &&
                    styles.completedCircle,
                  status === "pickup" &&
                    styles.activeCircle,
                ]}
              >
                {status === "pickup" ? (
                  <Ionicons
                    name="bicycle"
                    size={17}
                    color="#FFFFFF"
                  />
                ) : (
                  <Ionicons
                    name="checkmark"
                    size={17}
                    color="#FFFFFF"
                  />
                )}
              </View>

              <View
                style={
                  styles.timelineContent
                }
              >
                <Text
                  style={
                    styles.timelineTitle
                  }
                >
                  We pick it up
                </Text>

                <Text
                  style={
                    styles.timelineText
                  }
                >
                  A SwiftGo courier
                  collects your package.
                </Text>
              </View>
            </View>

            <View
              style={styles.timelineLine}
            />

            {/* STEP 3 */}

            <View
              style={styles.timelineRow}
            >
              <View
                style={[
                  styles.timelineCircle,
                  (status ===
                    "on-the-way" ||
                    status ===
                      "delivered") &&
                    styles.completedCircle,
                  status ===
                    "picked-up" &&
                    styles.activeCircle,
                ]}
              >
                {status === "picked-up" ? (
                  <Ionicons
                    name="cube"
                    size={16}
                    color="#FFFFFF"
                  />
                ) : status ===
                    "on-the-way" ||
                  status ===
                    "delivered" ? (
                  <Ionicons
                    name="checkmark"
                    size={17}
                    color="#FFFFFF"
                  />
                ) : (
                  <Text
                    style={
                      styles.pendingNumber
                    }
                  >
                    3
                  </Text>
                )}
              </View>

              <View
                style={
                  styles.timelineContent
                }
              >
                <Text
                  style={
                    styles.timelineTitle
                  }
                >
                  On the way
                </Text>

                <Text
                  style={
                    styles.timelineText
                  }
                >
                  Your package is heading
                  to the recipient.
                </Text>
              </View>
            </View>

            <View
              style={styles.timelineLine}
            />

            {/* STEP 4 */}

            <View
              style={styles.timelineRow}
            >
              <View
                style={[
                  styles.timelineCircle,
                  status === "delivered" &&
                    styles.completedCircle,
                ]}
              >
                {status ===
                "delivered" ? (
                  <Ionicons
                    name="shield-checkmark"
                    size={17}
                    color="#FFFFFF"
                  />
                ) : (
                  <Text
                    style={
                      styles.pendingNumber
                    }
                  >
                    4
                  </Text>
                )}
              </View>

              <View
                style={
                  styles.timelineContent
                }
              >
                <Text
                  style={
                    styles.timelineTitle
                  }
                >
                  Delivered safely
                </Text>

                <Text
                  style={
                    styles.timelineText
                  }
                >
                  Your package arrives safely
                  at its destination.
                </Text>
              </View>
            </View>
          </View>

          {/* =================================================
              DELIVERY SUMMARY
          ================================================= */}

          <View
            style={styles.sectionHeader}
          >
            <Text
              style={styles.sectionTitle}
            >
              Delivery estimate
            </Text>
          </View>

          <View
            style={styles.estimateCard}
          >
            <View
              style={styles.estimateHeader}
            >
              <View>
                <Text
                  style={
                    styles.estimateEyebrow
                  }
                >
                  ESTIMATED DELIVERY FEE
                </Text>

                <Text
                  style={styles.priceText}
                >
                  ₦
                  {deliveryFee.toLocaleString()}
                </Text>
              </View>

              <View
                style={
                  styles.priceIcon
                }
              >
                <Ionicons
                  name="pricetag"
                  size={21}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <View
              style={
                styles.estimateDivider
              }
            />

            <View
              style={styles.estimateRow}
            >
              <View
                style={
                  styles.estimateItem
                }
              >
                <Ionicons
                  name="navigate-outline"
                  size={17}
                  color="#111111"
                />

                <View>
                  <Text
                    style={
                      styles.estimateLabel
                    }
                  >
                    DISTANCE
                  </Text>

                  <Text
                    style={
                      styles.estimateValue
                    }
                  >
                    {DEMO_DISTANCE_KM} km
                  </Text>
                </View>
              </View>

              <View
                style={
                  styles.estimateItem
                }
              >
                <Ionicons
                  name="time-outline"
                  size={17}
                  color="#111111"
                />

                <View>
                  <Text
                    style={
                      styles.estimateLabel
                    }
                  >
                    DELIVERY TIME
                  </Text>

                  <Text
                    style={
                      styles.estimateValue
                    }
                  >
                    {deliveryTime.minimum}-
                    {deliveryTime.maximum} min
                  </Text>
                </View>
              </View>
            </View>

            <View
              style={styles.pricingNote}
            >
              <Ionicons
                name="information-circle-outline"
                size={15}
                color="#777777"
              />

              <Text
                style={
                  styles.pricingNoteText
                }
              >
                Price includes SwiftGo's
                base delivery fee and
                distance charge.
              </Text>
            </View>
          </View>

          {/* =================================================
              DELIVERY DETAILS
          ================================================= */}

          <View
            style={styles.sectionHeader}
          >
            <Text
              style={styles.sectionTitle}
            >
              Delivery details
            </Text>
          </View>

          <View
            style={styles.detailsCard}
          >
            <View
              style={styles.detailRow}
            >
              <View
                style={styles.detailIcon}
              >
                <Ionicons
                  name="location"
                  size={18}
                  color="#111111"
                />
              </View>

              <View
                style={styles.detailContent}
              >
                <Text
                  style={styles.detailLabel}
                >
                  PICKUP
                </Text>

                <Text
                  style={styles.detailValue}
                >
                  {pickupName}
                </Text>

                <Text
                  style={
                    styles.detailSubValue
                  }
                >
                  {pickupAddress}
                </Text>
              </View>
            </View>

            <View
              style={styles.detailDivider}
            />

            <View
              style={styles.detailRow}
            >
              <View
                style={styles.detailIcon}
              >
                <Ionicons
                  name="navigate"
                  size={18}
                  color="#111111"
                />
              </View>

              <View
                style={styles.detailContent}
              >
                <Text
                  style={styles.detailLabel}
                >
                  DELIVERY
                </Text>

                <Text
                  style={styles.detailValue}
                >
                  {recipientName}
                </Text>

                <Text
                  style={
                    styles.detailSubValue
                  }
                >
                  {deliveryAddress}
                </Text>

                <Text
                  style={styles.detailPhone}
                >
                  {recipientPhone}
                </Text>
              </View>
            </View>

            <View
              style={styles.detailDivider}
            />

            <View
              style={styles.detailRow}
            >
              <View
                style={styles.detailIcon}
              >
                <Ionicons
                  name="cube"
                  size={18}
                  color="#111111"
                />
              </View>

              <View
                style={styles.detailContent}
              >
                <Text
                  style={styles.detailLabel}
                >
                  PACKAGE
                </Text>

                <Text
                  style={styles.detailValue}
                >
                  {packageDescription}
                </Text>
              </View>
            </View>
          </View>

          {/* =================================================
              DEMO CONTROLS
          ================================================= */}

          {status !== "delivered" && (
            <View
              style={styles.demoCard}
            >
              <Text
                style={styles.demoTitle}
              >
                Delivery simulation
              </Text>

              <Text
                style={styles.demoText}
              >
                Use these buttons to simulate
                the courier journey and test
                live tracking.
              </Text>

              {status === "pickup" && (
                <Pressable
                  style={
                    styles.statusButton
                  }
                  onPress={() =>
                    handleStatusUpdate(
                      "picked-up"
                    )
                  }
                >
                  <Ionicons
                    name="bicycle"
                    size={20}
                    color="#FFFFFF"
                  />

                  <Text
                    style={
                      styles.statusButtonText
                    }
                  >
                    Mark as Picked Up
                  </Text>
                </Pressable>
              )}

              {status === "picked-up" && (
                <Pressable
                  style={
                    styles.statusButton
                  }
                  onPress={() =>
                    handleStatusUpdate(
                      "on-the-way"
                    )
                  }
                >
                  <Ionicons
                    name="navigate"
                    size={20}
                    color="#FFFFFF"
                  />

                  <Text
                    style={
                      styles.statusButtonText
                    }
                  >
                    Start Delivery
                  </Text>
                </Pressable>
              )}

              {status === "on-the-way" && (
                <Pressable
                  style={
                    styles.statusButton
                  }
                  onPress={() =>
                    handleStatusUpdate(
                      "delivered"
                    )
                  }
                >
                  <Ionicons
                    name="shield-checkmark"
                    size={20}
                    color="#FFFFFF"
                  />

                  <Text
                    style={
                      styles.statusButtonText
                    }
                  >
                    Mark as Delivered
                  </Text>
                </Pressable>
              )}
            </View>
          )}

          {/* =================================================
              DELIVERED
          ================================================= */}

          {status === "delivered" && (
            <View
              style={styles.deliveredCard}
            >
              <View
                style={styles.deliveredIcon}
              >
                <Ionicons
                  name="shield-checkmark"
                  size={28}
                  color="#FFFFFF"
                />
              </View>

              <Text
                style={styles.deliveredTitle}
              >
                Delivered safely 🎉
              </Text>

              <Text
                style={styles.deliveredText}
              >
                Your package has reached{" "}
                {recipientName} safely.
              </Text>

              <View
                style={styles.finalReceipt}
              >
                <View
                  style={
                    styles.receiptRow
                  }
                >
                  <Text
                    style={
                      styles.receiptLabel
                    }
                  >
                    Delivery fee
                  </Text>

                  <Text
                    style={
                      styles.receiptValue
                    }
                  >
                    ₦
                    {deliveryFee.toLocaleString()}
                  </Text>
                </View>

                <View
                  style={
                    styles.receiptRow
                  }
                >
                  <Text
                    style={
                      styles.receiptLabel
                    }
                  >
                    Distance
                  </Text>

                  <Text
                    style={
                      styles.receiptValue
                    }
                  >
                    {DEMO_DISTANCE_KM} km
                  </Text>
                </View>
              </View>

              <Pressable
                style={
                  styles.newDeliveryButton
                }
                onPress={handleReset}
              >
                <Text
                  style={
                    styles.newDeliveryText
                  }
                >
                  Create Another Delivery
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={19}
                  color="#FFFFFF"
                />
              </Pressable>
            </View>
          )}

          <Text style={styles.footer}>
            SwiftGo Delivery • Fast. Simple.
            Reliable.
          </Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  /* =========================================================
     CREATE DELIVERY FORM
  ========================================================= */

  return (
    <SafeAreaView
      style={styles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          styles.content
        }
      >
        {/* HEADER */}

        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() =>
              router.back()
            }
          >
            <Ionicons
              name="arrow-back"
              size={21}
              color="#111111"
            />
          </Pressable>

          <View>
            <Text
              style={styles.headerTitle}
            >
              Create Delivery
            </Text>

            <Text
              style={styles.headerSubtitle}
            >
              Send a package safely
            </Text>
          </View>
        </View>

        {/* PROGRESS */}

        <View
          style={
            styles.progressContainer
          }
        >
          <View
            style={styles.progressActive}
          />

          <View
            style={styles.progressInactive}
          />

          <View
            style={styles.progressInactive}
          />
        </View>

        <Text
          style={styles.stepText}
        >
          Step 1 of 3 • Delivery details
        </Text>

        {/* =================================================
            PICKUP
        ================================================= */}

        <View style={styles.section}>
          <View
            style={
              styles.sectionTitleRow
            }
          >
            <View
              style={styles.sectionIcon}
            >
              <Ionicons
                name="location"
                size={19}
                color="#FFFFFF"
              />
            </View>

            <View>
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Pickup details
              </Text>

              <Text
                style={
                  styles.sectionSubtitle
                }
              >
                Where should we collect
                the package?
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text
              style={styles.label}
            >
              Pickup name
            </Text>

            <TextInput
              style={styles.input}
              placeholder="e.g. Faruk Aliyu"
              placeholderTextColor="#AAAAAA"
              value={pickupName}
              onChangeText={
                setPickupName
              }
            />

            <Text
              style={styles.label}
            >
              Pickup address
            </Text>

            <View
              style={
                styles.inputWithIcon
              }
            >
              <Ionicons
                name="location-outline"
                size={19}
                color="#777777"
              />

              <TextInput
                style={styles.iconInput}
                placeholder="Enter pickup location"
                placeholderTextColor="#AAAAAA"
                value={pickupAddress}
                onChangeText={
                  setPickupAddress
                }
              />
            </View>
          </View>
        </View>

        {/* =================================================
            RECIPIENT
        ================================================= */}

        <View style={styles.section}>
          <View
            style={
              styles.sectionTitleRow
            }
          >
            <View
              style={styles.sectionIcon}
            >
              <Ionicons
                name="person"
                size={18}
                color="#FFFFFF"
              />
            </View>

            <View>
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Recipient details
              </Text>

              <Text
                style={
                  styles.sectionSubtitle
                }
              >
                Who should receive the
                package?
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text
              style={styles.label}
            >
              Recipient name
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter recipient's name"
              placeholderTextColor="#AAAAAA"
              value={recipientName}
              onChangeText={
                setRecipientName
              }
            />

            <Text
              style={styles.label}
            >
              Phone number
            </Text>

            <TextInput
              style={styles.input}
              placeholder="0800 000 0000"
              placeholderTextColor="#AAAAAA"
              keyboardType="phone-pad"
              value={recipientPhone}
              onChangeText={
                setRecipientPhone
              }
            />

            <Text
              style={styles.label}
            >
              Delivery address
            </Text>

            <View
              style={
                styles.inputWithIcon
              }
            >
              <Ionicons
                name="navigate-outline"
                size={19}
                color="#777777"
              />

              <TextInput
                style={styles.iconInput}
                placeholder="Enter delivery location"
                placeholderTextColor="#AAAAAA"
                value={deliveryAddress}
                onChangeText={
                  setDeliveryAddress
                }
              />
            </View>
          </View>
        </View>

        {/* =================================================
            PACKAGE
        ================================================= */}

        <View style={styles.section}>
          <View
            style={
              styles.sectionTitleRow
            }
          >
            <View
              style={styles.sectionIcon}
            >
              <Ionicons
                name="cube"
                size={18}
                color="#FFFFFF"
              />
            </View>

            <View>
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Package details
              </Text>

              <Text
                style={
                  styles.sectionSubtitle
                }
              >
                Tell us what you're
                sending
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text
              style={styles.label}
            >
              What's inside?
            </Text>

            <TextInput
              style={[
                styles.input,
                styles.textArea,
              ]}
              placeholder="e.g. Documents, clothes, food..."
              placeholderTextColor="#AAAAAA"
              multiline
              numberOfLines={4}
              value={
                packageDescription
              }
              onChangeText={
                setPackageDescription
              }
            />
          </View>
        </View>

        {/* =================================================
            INSTANT PRICE ESTIMATE
        ================================================= */}

        <View style={styles.section}>
          <View
            style={
              styles.sectionTitleRow
            }
          >
            <View
              style={styles.sectionIcon}
            >
              <Ionicons
                name="calculator"
                size={18}
                color="#FFFFFF"
              />
            </View>

            <View>
              <Text
                style={
                  styles.sectionTitle
                }
              >
                Delivery estimate
              </Text>

              <Text
                style={
                  styles.sectionSubtitle
                }
              >
                See your estimated price
                before ordering
              </Text>
            </View>
          </View>

          <View
            style={styles.estimateCard}
          >
            <View
              style={
                styles.estimateHeader
              }
            >
              <View>
                <Text
                  style={
                    styles.estimateEyebrow
                  }
                >
                  ESTIMATED DELIVERY FEE
                </Text>

                <Text
                  style={styles.priceText}
                >
                  ₦
                  {deliveryFee.toLocaleString()}
                </Text>
              </View>

              <View
                style={
                  styles.priceIcon
                }
              >
                <Ionicons
                  name="pricetag"
                  size={21}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <View
              style={
                styles.estimateDivider
              }
            />

            <View
              style={styles.estimateRow}
            >
              <View
                style={
                  styles.estimateItem
                }
              >
                <Ionicons
                  name="navigate-outline"
                  size={17}
                  color="#111111"
                />

                <View>
                  <Text
                    style={
                      styles.estimateLabel
                    }
                  >
                    DISTANCE
                  </Text>

                  <Text
                    style={
                      styles.estimateValue
                    }
                  >
                    {DEMO_DISTANCE_KM} km
                  </Text>
                </View>
              </View>

              <View
                style={
                  styles.estimateItem
                }
              >
                <Ionicons
                  name="time-outline"
                  size={17}
                  color="#111111"
                />

                <View>
                  <Text
                    style={
                      styles.estimateLabel
                    }
                  >
                    DELIVERY TIME
                  </Text>

                  <Text
                    style={
                      styles.estimateValue
                    }
                  >
                    {deliveryTime.minimum}-
                    {deliveryTime.maximum} min
                  </Text>
                </View>
              </View>
            </View>

            <View
              style={styles.pricingNote}
            >
              <Ionicons
                name="information-circle-outline"
                size={15}
                color="#777777"
              />

              <Text
                style={
                  styles.pricingNoteText
                }
              >
                Estimated using SwiftGo's
                base fee and distance
                pricing.
              </Text>
            </View>
          </View>
        </View>

        {/* =================================================
            SAFETY
        ================================================= */}

        <View
          style={styles.safetyCard}
        >
          <View
            style={styles.safetyIcon}
          >
            <Ionicons
              name="shield-checkmark"
              size={22}
              color="#111111"
            />
          </View>

          <View
            style={styles.safetyContent}
          >
            <Text
              style={styles.safetyTitle}
            >
              Safe & reliable delivery
            </Text>

            <Text
              style={styles.safetyText}
            >
              Your package will be handled
              carefully by a SwiftGo
              courier.
            </Text>
          </View>
        </View>

        {/* CREATE BUTTON */}

        <Pressable
          style={styles.createButton}
          onPress={
            handleCreateDelivery
          }
        >
          <Text
            style={
              styles.createButtonText
            }
          >
            Create Delivery • ₦
            {deliveryFee.toLocaleString()}
          </Text>

          <Ionicons
            name="arrow-forward"
            size={20}
            color="#FFFFFF"
          />
        </Pressable>

        <Text style={styles.footer}>
          SwiftGo Delivery • Fast.
          Simple. Reliable.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   STYLES
========================================================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F9",
  },

  content: {
    padding: 20,
    paddingBottom: 45,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 20,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
    borderWidth: 1,
    borderColor: "#ECECEC",
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#111111",
  },

  headerSubtitle: {
    fontSize: 12,
    color: "#888888",
    marginTop: 3,
  },

  progressContainer: {
    flexDirection: "row",
    gap: 6,
  },

  progressActive: {
    flex: 1,
    height: 5,
    borderRadius: 5,
    backgroundColor: "#111111",
  },

  progressInactive: {
    flex: 1,
    height: 5,
    borderRadius: 5,
    backgroundColor: "#DDDDDD",
  },

  stepText: {
    fontSize: 11,
    color: "#888888",
    marginTop: 8,
    marginBottom: 20,
  },

  section: {
    marginBottom: 22,
  },

  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 11,
  },

  sectionIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: "#111111",
  },

  sectionSubtitle: {
    fontSize: 11,
    color: "#888888",
    marginTop: 3,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 17,
  },

  label: {
    fontSize: 11,
    fontWeight: "800",
    color: "#555555",
    marginBottom: 7,
  },

  input: {
    height: 49,
    borderRadius: 14,
    backgroundColor: "#F5F6F8",
    paddingHorizontal: 14,
    fontSize: 13,
    color: "#111111",
    marginBottom: 15,
  },

  inputWithIcon: {
    height: 49,
    borderRadius: 14,
    backgroundColor: "#F5F6F8",
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
  },

  iconInput: {
    flex: 1,
    marginLeft: 9,
    fontSize: 13,
    color: "#111111",
  },

  textArea: {
    height: 90,
    paddingTop: 14,
    textAlignVertical: "top",
  },

  safetyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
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

  createButton: {
    minHeight: 55,
    borderRadius: 17,
    backgroundColor: "#111111",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    paddingHorizontal: 15,
  },

  createButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },

  /* =====================================================
     CURRENT STATUS
  ====================================================== */

  successCard: {
    backgroundColor: "#111111",
    borderRadius: 25,
    padding: 24,
    alignItems: "center",
    marginBottom: 18,
  },

  successIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: "#333333",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  successTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
  },

  successText: {
    color: "#AAAAAA",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    marginTop: 7,
  },

  currentStatusCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 19,
    marginBottom: 22,
  },

  statusHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  statusEyebrow: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
    color: "#999999",
  },

  currentStatusTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#111111",
    marginTop: 7,
  },

  currentStatusText: {
    fontSize: 11,
    lineHeight: 17,
    color: "#888888",
    marginTop: 7,
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F3F5",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#111111",
    marginRight: 5,
  },

  statusDotDelivered: {
    backgroundColor: "#555555",
  },

  statusBadgeText: {
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
    color: "#111111",
  },

  sectionHeader: {
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  trackingSubtitle: {
    fontSize: 10,
    color: "#888888",
    marginTop: 3,
  },

  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111111",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
    marginRight: 5,
  },

  liveText: {
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
    color: "#FFFFFF",
  },

  /* =====================================================
     MAP
  ====================================================== */

  mapCard: {
    height: 280,
    borderRadius: 23,
    overflow: "hidden",
    backgroundColor: "#EDEEEF",
    marginBottom: 12,
  },

  map: {
    width: "100%",
    height: "100%",
  },

  mapOverlay: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 11,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    elevation: 4,
  },

  mapOverlayIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#F1F2F4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 9,
  },

  mapOverlayTitle: {
    fontSize: 11,
    fontWeight: "900",
    color: "#111111",
  },

  mapOverlayText: {
    fontSize: 9,
    color: "#888888",
    marginTop: 2,
  },

  pickupMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  destinationMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#555555",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  courierMarker: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#FFFFFF",
    shadowColor: "#000000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    elevation: 6,
  },

  /* =====================================================
     ETA
  ====================================================== */

  etaCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  etaLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  etaIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  etaLabel: {
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.2,
    color: "#999999",
  },

  etaValue: {
    fontSize: 17,
    fontWeight: "900",
    color: "#111111",
    marginTop: 3,
  },

  etaRight: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
  },

  /* =====================================================
     COURIER
  ====================================================== */

  courierCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  courierAvatar: {
    width: 49,
    height: 49,
    borderRadius: 17,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
  },

  courierInfo: {
    flex: 1,
    marginLeft: 11,
  },

  courierLabel: {
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.1,
    color: "#999999",
  },

  courierName: {
    fontSize: 13,
    fontWeight: "900",
    color: "#111111",
    marginTop: 3,
  },

  courierMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
  },

  courierRating: {
    fontSize: 10,
    fontWeight: "800",
    color: "#555555",
    marginLeft: 3,
  },

  metaDivider: {
    fontSize: 10,
    color: "#BBBBBB",
    marginHorizontal: 6,
  },

  courierVehicle: {
    fontSize: 10,
    color: "#777777",
  },

  callButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
  },

  /* =====================================================
     ESTIMATE
  ====================================================== */

  estimateCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    marginBottom: 20,
  },

  estimateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  estimateEyebrow: {
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.4,
    color: "#999999",
  },

  priceText: {
    fontSize: 30,
    fontWeight: "900",
    color: "#111111",
    marginTop: 4,
  },

  priceIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#111111",
    justifyContent: "center",
    alignItems: "center",
  },

  estimateDivider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 17,
  },

  estimateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  estimateItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  estimateLabel: {
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
    color: "#999999",
    marginLeft: 8,
  },

  estimateValue: {
    fontSize: 12,
    fontWeight: "900",
    color: "#111111",
    marginLeft: 8,
    marginTop: 2,
  },

  pricingNote: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F6F8",
    borderRadius: 12,
    padding: 10,
    marginTop: 16,
  },

  pricingNoteText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 14,
    color: "#777777",
    marginLeft: 6,
  },

  /* =====================================================
     TIMELINE
  ====================================================== */

  timelineCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 19,
    marginBottom: 22,
  },

  timelineRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  timelineCircle: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "#E7E8EA",
    justifyContent: "center",
    alignItems: "center",
  },

  activeCircle: {
    backgroundColor: "#111111",
  },

  completedCircle: {
    backgroundColor: "#111111",
  },

  pendingNumber: {
    fontSize: 13,
    fontWeight: "900",
    color: "#888888",
  },

  timelineContent: {
    flex: 1,
    marginLeft: 13,
  },

  timelineTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: "#111111",
  },

  timelineText: {
    fontSize: 10,
    lineHeight: 15,
    color: "#888888",
    marginTop: 3,
  },

  timelineLine: {
    height: 27,
    width: 2,
    backgroundColor: "#DDDDDD",
    marginLeft: 19,
    marginVertical: 2,
  },

  /* =====================================================
     DETAILS
  ====================================================== */

  detailsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#F2F3F5",
    justifyContent: "center",
    alignItems: "center",
  },

  detailContent: {
    flex: 1,
    marginLeft: 12,
  },

  detailLabel: {
    fontSize: 9,
    fontWeight: "900",
    color: "#999999",
    letterSpacing: 1,
  },

  detailValue: {
    fontSize: 13,
    fontWeight: "900",
    color: "#111111",
    marginTop: 4,
  },

  detailSubValue: {
    fontSize: 11,
    color: "#777777",
    lineHeight: 16,
    marginTop: 2,
  },

  detailPhone: {
    fontSize: 11,
    color: "#777777",
    marginTop: 3,
  },

  detailDivider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 15,
  },

  /* =====================================================
     DEMO
  ====================================================== */

  demoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },

  demoTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#111111",
  },

  demoText: {
    fontSize: 11,
    color: "#888888",
    lineHeight: 16,
    marginTop: 4,
    marginBottom: 14,
  },

  statusButton: {
    height: 52,
    borderRadius: 16,
    backgroundColor: "#111111",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
  },

  statusButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },

  /* =====================================================
     DELIVERED
  ====================================================== */

  deliveredCard: {
    backgroundColor: "#111111",
    borderRadius: 24,
    padding: 23,
    alignItems: "center",
    marginBottom: 20,
  },

  deliveredIcon: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "#333333",
    justifyContent: "center",
    alignItems: "center",
  },

  deliveredTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "900",
    marginTop: 12,
  },

  deliveredText: {
    color: "#AAAAAA",
    fontSize: 11,
    textAlign: "center",
    lineHeight: 17,
    marginTop: 6,
    marginBottom: 18,
  },

  finalReceipt: {
    width: "100%",
    backgroundColor: "#222222",
    borderRadius: 15,
    padding: 13,
    marginBottom: 17,
  },

  receiptRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 5,
  },

  receiptLabel: {
    fontSize: 10,
    color: "#AAAAAA",
  },

  receiptValue: {
    fontSize: 11,
    fontWeight: "900",
    color: "#FFFFFF",
  },

  newDeliveryButton: {
    height: 50,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  newDeliveryText: {
    color: "#111111",
    fontSize: 12,
    fontWeight: "900",
  },

  footer: {
    textAlign: "center",
    fontSize: 10,
    color: "#AAAAAA",
    marginTop: 20,
  },
});