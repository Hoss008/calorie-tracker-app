import { SafeAreaView, StyleSheet, Text, View } from "react-native";

const COLORS = {
  ink: "#241B2B",
  muted: "#6E6377",
  background: "#F6F2FA",
  card: "#FFFFFF",
  lilac: "#D7CCE8",
  plum: "#6D4CA6",
  mint: "#9FD6B7",
  sand: "#F4E4C9",
  shadow: "rgba(24, 12, 35, 0.12)",
};

export default function MacrosScreen() {
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.orbTop} />
      <View style={styles.orbBottom} />

      <View style={styles.header}>
        <View style={styles.iconPill}>
          <Text style={styles.iconText}>Back</Text>
        </View>
        <Text style={styles.headerTitle}>Meal Summary</Text>
        <View style={[styles.iconPill, styles.iconPillMuted]}>
          <Text style={styles.iconText}>Edit</Text>
        </View>
      </View>

      <View style={styles.photoCard}>
        <View style={styles.photoHighlight} />
        <View style={styles.photoBadge}>
          <Text style={styles.photoBadgeText}>Breakfast</Text>
        </View>
        <Text style={styles.photoHint}>Your meal photo</Text>
      </View>

      <View style={styles.titleBlock}>
        <Text style={styles.mealLabel}>Breakfast</Text>
        <Text style={styles.mealTitle}>Kiwi Smoothie Bowl with Granola</Text>
      </View>

      <View style={styles.macroGrid}>
        <View style={styles.macroCard}>
          <View style={styles.macroHeader}>
            <View style={[styles.macroDot, styles.dotCal]} />
            <Text style={styles.macroLabel}>Calories</Text>
          </View>
          <Text style={styles.macroValue}>450</Text>
        </View>
        <View style={styles.macroCard}>
          <View style={styles.macroHeader}>
            <View style={[styles.macroDot, styles.dotProtein]} />
            <Text style={styles.macroLabel}>Protein</Text>
          </View>
          <Text style={styles.macroValue}>20g</Text>
        </View>
        <View style={styles.macroCard}>
          <View style={styles.macroHeader}>
            <View style={[styles.macroDot, styles.dotCarbs]} />
            <Text style={styles.macroLabel}>Carbs</Text>
          </View>
          <Text style={styles.macroValue}>140g</Text>
        </View>
        <View style={styles.macroCard}>
          <View style={styles.macroHeader}>
            <View style={[styles.macroDot, styles.dotFat]} />
            <Text style={styles.macroLabel}>Fat</Text>
          </View>
          <Text style={styles.macroValue}>12g</Text>
        </View>
      </View>

      <View style={styles.doneButton}>
        <Text style={styles.doneText}>Done</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  orbTop: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: "#EFE7FA",
    top: -80,
    right: -60,
  },
  orbBottom: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 999,
    backgroundColor: "#F3E9D9",
    bottom: -120,
    left: -80,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  iconPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    backgroundColor: COLORS.card,
    shadowColor: COLORS.shadow,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  iconPillMuted: {
    backgroundColor: "#F1ECF8",
  },
  iconText: {
    color: COLORS.ink,
    fontSize: 12,
    letterSpacing: 0.4,
    fontFamily: "Avenir Next",
  },
  headerTitle: {
    color: COLORS.ink,
    fontSize: 18,
    fontFamily: "Avenir Next",
    fontWeight: "600",
  },
  photoCard: {
    marginTop: 18,
    height: 240,
    borderRadius: 28,
    backgroundColor: "#CFC6DD",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 18,
  },
  photoHighlight: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.35)",
    top: -60,
    left: -40,
  },
  photoBadge: {
    position: "absolute",
    top: 16,
    left: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
  },
  photoBadgeText: {
    color: "#F8F5FF",
    fontFamily: "Avenir Next",
    fontSize: 12,
  },
  photoHint: {
    color: "#F8F5FF",
    fontFamily: "Avenir Next",
    fontSize: 13,
    letterSpacing: 0.4,
  },
  titleBlock: {
    marginTop: 16,
  },
  mealLabel: {
    color: COLORS.muted,
    fontFamily: "Avenir Next",
    fontSize: 12,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  mealTitle: {
    marginTop: 6,
    color: COLORS.ink,
    fontFamily: "Avenir Next",
    fontSize: 22,
    fontWeight: "600",
  },
  macroGrid: {
    marginTop: 18,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  macroCard: {
    width: "48%",
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    shadowColor: COLORS.shadow,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  macroHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  macroDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  dotCal: {
    backgroundColor: COLORS.sand,
  },
  dotProtein: {
    backgroundColor: "#7CB4E3",
  },
  dotCarbs: {
    backgroundColor: "#B083F1",
  },
  dotFat: {
    backgroundColor: COLORS.mint,
  },
  macroLabel: {
    color: COLORS.muted,
    fontFamily: "Avenir Next",
    fontSize: 12,
  },
  macroValue: {
    marginTop: 10,
    color: COLORS.ink,
    fontFamily: "Avenir Next",
    fontSize: 22,
    fontWeight: "600",
  },
  doneButton: {
    marginTop: "auto",
    backgroundColor: COLORS.plum,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
  },
  doneText: {
    color: "#FFFFFF",
    fontFamily: "Avenir Next",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
