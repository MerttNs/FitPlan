import { router } from "expo-router";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const features = [
  ["01", "Egzersizlerini düzenle", "Kendi hareketlerini ekle, kategorilere ayır ve listeni yönet."],
  ["02", "Hızlıca filtrele", "Arama alanı ve kas grubu filtreleriyle istediğin egzersizi bul."],
  ["03", "Detayları incele", "Set, tekrar, dinlenme ve hareket açıklamalarını görüntüle."]
];

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.eyebrow}>UYGULAMA HAKKINDA</Text>
        <Text style={styles.logo}>fit<Text style={styles.logoAccent}>plan.</Text></Text>
        <Text style={styles.intro}>Antrenmanını planlamak, takip etmek ve kendi düzenini oluşturmak için sade bir alan.</Text>

        <View style={styles.banner}>
          <Text style={styles.bannerLabel}>TRAIN SMARTER</Text>
          <Text style={styles.bannerTitle}>Planlı çalış.{`\n`}Güçlü ilerle.</Text>
          <Text style={styles.bannerSub}>Küçük adımlar, istikrarlı gelişim.</Text>
        </View>

        <Text style={styles.sectionTitle}>Neler yapabilirsin?</Text>
        {features.map((feature) => (
          <View key={feature[0]} style={styles.featureCard}>
            <Text style={styles.featureNumber}>{feature[0]}</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{feature[1]}</Text>
              <Text style={styles.featureDescription}>{feature[2]}</Text>
            </View>
          </View>
        ))}

        <View style={styles.footerCard}>
          <Text style={styles.footerTitle}>FitPlan · 1.0</Text>
          <Text style={styles.footerText}>React Native + Expo Router ile JavaScript kullanılarak geliştirilmiştir.</Text>
        </View>

        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Ana sayfaya dön</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#101713" },
  container: { padding: 20, paddingBottom: 40, maxWidth: 760, width: "100%", alignSelf: "center" },
  eyebrow: { color: "#829187", fontSize: 9, letterSpacing: 1.8, fontWeight: "900", marginTop: 8 },
  logo: { color: "#F4F7F2", fontSize: 38, fontWeight: "900", letterSpacing: -2, marginTop: 7 },
  logoAccent: { color: "#A3E635" },
  intro: { color: "#AAB7AE", fontSize: 14, lineHeight: 22, marginTop: 8, marginBottom: 22 },
  banner: { backgroundColor: "#A3E635", borderRadius: 21, padding: 22, minHeight: 175, justifyContent: "center" },
  bannerLabel: { color: "#40542A", fontSize: 9, letterSpacing: 1.8, fontWeight: "900" },
  bannerTitle: { color: "#172313", fontSize: 29, lineHeight: 33, fontWeight: "900", marginTop: 12 },
  bannerSub: { color: "#40542A", fontSize: 12, marginTop: 8 },
  sectionTitle: { color: "#F4F7F2", fontSize: 20, fontWeight: "800", marginTop: 28, marginBottom: 13 },
  featureCard: { flexDirection: "row", gap: 14, backgroundColor: "#19231D", borderWidth: 1, borderColor: "#28362D", borderRadius: 15, padding: 16, marginBottom: 10 },
  featureNumber: { color: "#A3E635", fontSize: 15, fontWeight: "900" },
  featureContent: { flex: 1 },
  featureTitle: { color: "#F4F7F2", fontSize: 14, fontWeight: "800" },
  featureDescription: { color: "#92A197", fontSize: 12, lineHeight: 19, marginTop: 5 },
  footerCard: { borderTopWidth: 1, borderTopColor: "#28362D", paddingTop: 18, marginTop: 15 },
  footerTitle: { color: "#F4F7F2", fontSize: 13, fontWeight: "800" },
  footerText: { color: "#829187", fontSize: 11, lineHeight: 18, marginTop: 5 },
  backButton: { backgroundColor: "#A3E635", borderRadius: 12, padding: 15, alignItems: "center", marginTop: 22 },
  backButtonText: { color: "#172313", fontSize: 13, fontWeight: "900" }
});
