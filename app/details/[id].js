import { router, useLocalSearchParams } from "expo-router";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

export default function DetailsScreen() {
  const params = useLocalSearchParams();
  const { id, name, category, muscleGroup, sets, reps, rest, description } = params;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.topLine}>
          <Text style={styles.eyebrow}>EGZERSİZ DETAYI · #{id}</Text>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{category || "Kategori"}</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroSmall}>FITPLAN / WORKOUT</Text>
          <Text style={styles.title}>{name || "Egzersiz"}</Text>
          <Text style={styles.muscle}>{muscleGroup || "Kas grubu belirtilmedi"}</Text>
          <View style={styles.heroDecoration}><Text style={styles.heroDecorationText}>FP</Text></View>
        </View>

        <Text style={styles.sectionTitle}>Antrenman bilgileri</Text>
        <View style={styles.metrics}>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{sets || "—"}</Text>
            <Text style={styles.metricLabel}>SET</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{reps || "—"}</Text>
            <Text style={styles.metricLabel}>TEKRAR</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{rest || "—"}</Text>
            <Text style={styles.metricLabel}>DİNLENME / SN</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Hareket açıklaması</Text>
          <Text style={styles.infoText}>{description || "Bu egzersiz için henüz açıklama eklenmedi."}</Text>
        </View>

        <View style={styles.note}>
          <Text style={styles.noteTitle}>KÜÇÜK HATIRLATMA</Text>
          <Text style={styles.noteText}>Hareketleri kontrollü uygula ve kendi seviyene uygun ağırlık seç. Ağrı hissedersen egzersizi bırak.</Text>
        </View>

        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Programa dön</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#101713" },
  container: { padding: 20, paddingBottom: 40, maxWidth: 760, width: "100%", alignSelf: "center" },
  topLine: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 18 },
  eyebrow: { color: "#829187", fontSize: 9, letterSpacing: 1.5, fontWeight: "900" },
  categoryPill: { backgroundColor: "#263A27", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
  categoryText: { color: "#A3E635", fontSize: 11, fontWeight: "800" },
  hero: { backgroundColor: "#A3E635", borderRadius: 22, padding: 23, minHeight: 190, justifyContent: "center", overflow: "hidden" },
  heroSmall: { color: "#40542A", fontSize: 9, letterSpacing: 1.5, fontWeight: "900" },
  title: { color: "#172313", fontSize: 32, fontWeight: "900", marginTop: 14, maxWidth: "80%" },
  muscle: { color: "#40542A", fontSize: 13, marginTop: 7 },
  heroDecoration: { position: "absolute", right: -24, bottom: -32, borderWidth: 18, borderColor: "#91D02D", width: 145, height: 145, borderRadius: 80, alignItems: "center", justifyContent: "center" },
  heroDecorationText: { color: "#83C52A", fontSize: 35, fontWeight: "900" },
  sectionTitle: { color: "#F4F7F2", fontSize: 19, fontWeight: "800", marginTop: 27, marginBottom: 13 },
  metrics: { flexDirection: "row", gap: 10 },
  metricCard: { flex: 1, backgroundColor: "#19231D", borderWidth: 1, borderColor: "#28362D", borderRadius: 15, padding: 16 },
  metricValue: { color: "#A3E635", fontSize: 22, fontWeight: "900" },
  metricLabel: { color: "#829187", fontSize: 8, letterSpacing: 0.8, fontWeight: "800", marginTop: 7 },
  infoCard: { backgroundColor: "#19231D", borderWidth: 1, borderColor: "#28362D", borderRadius: 17, padding: 18, marginTop: 15 },
  infoTitle: { color: "#F4F7F2", fontSize: 15, fontWeight: "800" },
  infoText: { color: "#AAB7AE", fontSize: 13, lineHeight: 21, marginTop: 10 },
  note: { borderLeftWidth: 3, borderLeftColor: "#A3E635", backgroundColor: "#19231D", padding: 15, marginTop: 15, borderRadius: 10 },
  noteTitle: { color: "#A3E635", fontSize: 9, fontWeight: "900", letterSpacing: 1.2 },
  noteText: { color: "#AAB7AE", fontSize: 12, lineHeight: 19, marginTop: 7 },
  backButton: { backgroundColor: "#A3E635", borderRadius: 12, padding: 15, alignItems: "center", marginTop: 22 },
  backButtonText: { color: "#172313", fontSize: 13, fontWeight: "900" }
});
