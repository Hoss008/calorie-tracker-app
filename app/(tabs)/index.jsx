import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.root}>
      {/* 1. FULL SCREEN CAMERA BACKGROUND */}
      {/* When you implement the real camera, it will replace this View but keep the absolute fill style */}
      <View style={styles.fullScreenCamera} />

      {/* 2. UI OVERLAY (SafeAreaView keeps buttons out of notches) */}
      <SafeAreaView style={styles.overlay}>
        {/* Header */}
        {/* <View style={styles.header}>
          <TouchableOpacity style={styles.iconCircle}>
            <Text style={styles.iconText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Scanner</Text>
          <TouchableOpacity style={styles.iconCircle}>
            <Text style={styles.iconText}>⋯</Text>
          </TouchableOpacity>
        </View> */}

        <View style={styles.header}>
          <Text style={styles.headerTitle}>Scanner</Text>
        </View>

        {/* Reticle Centered in the remaining space */}
        <View style={styles.reticleContainer}>
          <View style={styles.reticleFrame}>
            <View style={[styles.reticleCorner, styles.reticleCornerTopLeft]} />
            <View
              style={[styles.reticleCorner, styles.reticleCornerTopRight]}
            />
            <View
              style={[styles.reticleCorner, styles.reticleCornerBottomLeft]}
            />
            <View
              style={[styles.reticleCorner, styles.reticleCornerBottomRight]}
            />
          </View>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          {/* <View style={styles.toolPalette}>
            <View style={styles.activeTool}>
              <Text style={styles.activeToolText}>🍎 Scan food</Text>
            </View>
            <View style={styles.inactiveTools}>
              <Text style={styles.toolIcon}>▤</Text>
              <Text style={styles.toolIcon}>🖼</Text>
              <Text style={styles.toolIcon}>🔖</Text>
              <Text style={styles.toolIcon}>✎</Text>
            </View>
          </View> */}

          {/* Capture Controls */}
          <View style={styles.controls}>
            <TouchableOpacity style={styles.flashButton} activeOpacity={0.7}>
              <Text style={styles.flashIcon}>⚡︎</Text>
            </TouchableOpacity>

            <Link href="/macros" asChild>
              <TouchableOpacity
                style={styles.shutterContainer}
                activeOpacity={0.85}
              >
                <View style={styles.shutterInner} />
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#000", // Black base for the app
  },
  fullScreenCamera: {
    ...StyleSheet.absoluteFillObject, // This makes it stretch to all 4 corners
    backgroundColor: "#1C1C1E", // Dark placeholder for the camera
  },
  overlay: {
    flex: 1,
    justifyContent: "space-between", // Pushes header to top, bottom section to bottom
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    marginTop: 10,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0, 0, 0, 0.4)", // Translucent dark circle
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "Avenir Next",
    fontWeight: "700",
    letterSpacing: 0.5,
    textAlign: "center",
  },
  reticleContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  reticleFrame: {
    width: 380,
    height: 380,
    marginTop: -60,
    position: "relative",
  },
  reticleCorner: {
    position: "absolute",
    width: 45,
    height: 45,
    borderWidth: 2.5,
    borderColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 8,
  },
  reticleCornerTopLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  reticleCornerTopRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  reticleCornerBottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  reticleCornerBottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    alignItems: "center",
  },
  toolPalette: {
    flexDirection: "row",
    backgroundColor: "rgba(240, 240, 245, 0.95)",
    borderRadius: 30,
    padding: 6,
    marginBottom: 40,
    alignItems: "center",
    shadowColor: "rgba(0,0,0,0.2)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
  },
  activeTool: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    shadowColor: "rgba(0,0,0,0.08)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  activeToolText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111",
  },
  inactiveTools: {
    flexDirection: "row",
    paddingHorizontal: 10,
    gap: 16,
  },
  toolIcon: {
    fontSize: 18,
    color: "#555",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    position: "relative",
  },
  flashButton: {
    position: "absolute",
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0, 0, 0, 0.4)", // Switched to dark transparent to match screenshot
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  flashIcon: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  shutterContainer: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "#FFFFFF", // Bright white ring against dark background
  },
  shutterInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FFFFFF",
  },
});
