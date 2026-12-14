import { useMemo, useState } from "react";
import {
  FlatList,
  Keyboard,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { router } from "expo-router";
import ExerciseCard from "../components/ExerciseCard";
import CategoryFilter from "../components/CategoryFilter";

const initialExercises = [
  {
    id: "1",
    name: "Bench Press",
    category: "Göğüs",
    muscleGroup: "Göğüs · Ön omuz · Triceps",
    sets: "3",
    reps: "8-10",
    rest: "90",
    description: "Düz sehpada barı kontrollü şekilde göğsüne indir ve başlangıç pozisyonuna it. Hareket boyunca kürek kemiklerini sabit tut."
  },
  {
    id: "2",
    name: "Incline Dumbbell Press",
    category: "Göğüs",
    muscleGroup: "Üst göğüs · Triceps",
    sets: "3",
    reps: "10-12",
    rest: "75",
    description: "Eğimli sehpada dambılları göğsünün üst hizasından yukarı it. Ağırlıkları kontrollü indir."
  },
  {
    id: "3",
    name: "Lat Pulldown",
    category: "Sırt",
    muscleGroup: "Kanat · Biceps",
    sets: "3",
    reps: "10-12",
    rest: "75",
    description: "Barı üst göğsüne doğru çek. Gövdeni aşırı geriye yatırmadan kürek kemiklerini aşağı ve geriye al."
  },
  {
    id: "4",
    name: "Seated Cable Row",
    category: "Sırt",
    muscleGroup: "Orta sırt · Biceps",
    sets: "3",
    reps: "10-12",
    rest: "75",
    description: "Kablo tutacağını gövdene doğru çek. Hareketi belden savurmadan, sırt kaslarınla kontrol et."
  },
  {
    id: "5",
    name: "Lateral Raise",
    category: "Omuz",
    muscleGroup: "Yan omuz",
    sets: "3",
    reps: "12-15",
    rest: "60",
    description: "Dambılları dirseklerin hafif bükülü şekilde yana kaldır. Omuz hizasını aşmadan kontrollü indir."
  },
  {
    id: "6",
    name: "Goblet Squat",
    category: "Bacak",
    muscleGroup: "Quadriceps · Kalça",
    sets: "3",
    reps: "10-12",
    rest: "90",
    description: "Dambılı göğsünün önünde tut. Kalçanı geriye ve aşağı indir, dizlerinin ayak yönünü takip etmesini sağla."
  },
  {
    id: "7",
    name: "Dumbbell Curl",
    category: "Kol",
    muscleGroup: "Biceps",
    sets: "3",
    reps: "10-12",
    rest: "60",
    description: "Dirseklerini gövdene yakın tutarak dambılları omuzlarına doğru kaldır ve yavaşça indir."
  },
  {
    id: "8",
    name: "Plank",
    category: "Karın",
    muscleGroup: "Core",
    sets: "3",
    reps: "30-45 sn",
    rest: "45",
    description: "Dirseklerin omuzlarının altında olacak şekilde plank pozisyonu al. Belini çukurlaştırmadan gövdeni düz tut."
  }
];

const categories = ["Tümü", "Göğüs", "Sırt", "Omuz", "Bacak", "Kol", "Karın"];

export default function HomeScreen() {
  const [exercises, setExercises] = useState(initialExercises);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [formVisible, setFormVisible] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Göğüs");
  const [muscleGroup, setMuscleGroup] = useState("");
  const [sets, setSets] = useState("3");
  const [reps, setReps] = useState("10-12");
  const [rest, setRest] = useState("60");

  const filteredExercises = useMemo(() => {
    return exercises.filter((exercise) => {
      const matchesCategory = selectedCategory === "Tümü" || exercise.category === selectedCategory;
      const query = searchText.trim().toLowerCase();
      const matchesSearch =
        exercise.name.toLowerCase().includes(query) ||
        exercise.muscleGroup.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [exercises, selectedCategory, searchText]);

  function addExercise() {
    if (!name.trim() || !muscleGroup.trim()) {
      return;
    }

    const newExercise = {
      id: Date.now().toString(),
      name: name.trim(),
      category,
      muscleGroup: muscleGroup.trim(),
      sets: sets.trim() || "3",
      reps: reps.trim() || "10-12",
      rest: rest.trim() || "60",
      description: `${name.trim()} egzersizi için kontrollü ve doğru formda tekrarlar yap.`
    };

    setExercises((currentExercises) => [newExercise, ...currentExercises]);
    setName("");
    setMuscleGroup("");
    setSets("3");
    setReps("10-12");
    setRest("60");
    setFormVisible(false);
    setSelectedCategory("Tümü");
    setSearchText("");
    Keyboard.dismiss();
  }

  function deleteExercise(id) {
    setExercises((currentExercises) =>
      currentExercises.filter((exercise) => exercise.id !== id)
    );
  }

  function openDetails(exercise) {
    router.push({
      pathname: "/details/[id]",
      params: {
        id: exercise.id,
        name: exercise.name,
        category: exercise.category,
        muscleGroup: exercise.muscleGroup,
        sets: exercise.sets,
        reps: exercise.reps,
        rest: exercise.rest,
        description: exercise.description
      }
    });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExerciseCard
            exercise={item}
            onPress={() => openDetails(item)}
            onDelete={deleteExercise}
          />
        )}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <View>
                <Text style={styles.eyebrow}>ANTRENMANINI PLANLA</Text>
                <Text style={styles.logo}>fit<Text style={styles.logoAccent}>plan.</Text></Text>
              </View>
              <Pressable onPress={() => router.push("/about")} style={styles.aboutButton}>
                <Text style={styles.aboutButtonText}>Hakkında ↗</Text>
              </Pressable>
            </View>

            <View style={styles.hero}>
              <View style={styles.heroTextWrap}>
                <Text style={styles.heroTag}>BUGÜNÜN HEDEFİ</Text>
                <Text style={styles.heroTitle}>Daha güçlü{`\n`}bir sen.</Text>
                <Text style={styles.heroDescription}>Planını oluştur. İstikrarlı ilerle.</Text>
              </View>
              <View style={styles.heroMark}>
                <Text style={styles.heroMarkText}>FP</Text>
              </View>
              <View style={styles.heroBottom}>
                <Text style={styles.heroBottomText}>KENDİ TEMPO'NDA İLERLE</Text>
                <Text style={styles.heroArrow}>↗</Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{exercises.length}</Text>
                <Text style={styles.statLabel}>TOPLAM EGZERSİZ</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{new Set(exercises.map((item) => item.category)).size}</Text>
                <Text style={styles.statLabel}>KAS KATEGORİSİ</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{filteredExercises.length}</Text>
                <Text style={styles.statLabel}>GÖSTERİLEN</Text>
              </View>
            </View>

            <View style={styles.sectionHeading}>
              <View>
                <Text style={styles.sectionEyebrow}>PROGRAMIN</Text>
                <Text style={styles.sectionTitle}>Egzersizlerin</Text>
              </View>
              <Pressable
                onPress={() => setFormVisible((visible) => !visible)}
                style={({ pressed }) => [styles.addButton, pressed && styles.buttonPressed]}
              >
                <Text style={styles.addButtonText}>{formVisible ? "× Kapat" : "+ Ekle"}</Text>
              </Pressable>
            </View>

            {formVisible && (
              <View style={styles.formCard}>
                <Text style={styles.formTitle}>Yeni egzersiz oluştur</Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Egzersiz adı (örn. Shoulder Press)"
                  placeholderTextColor="#718078"
                  style={styles.input}
                />
                <TextInput
                  value={muscleGroup}
                  onChangeText={setMuscleGroup}
                  placeholder="Çalışan kaslar (örn. Omuz · Triceps)"
                  placeholderTextColor="#718078"
                  style={styles.input}
                />
                <Text style={styles.inputLabel}>KATEGORİ</Text>
                <View style={styles.formCategories}>
                  {categories.slice(1).map((item) => (
                    <Pressable
                      key={item}
                      onPress={() => setCategory(item)}
                      style={[styles.formCategory, category === item && styles.formCategoryActive]}
                    >
                      <Text style={[styles.formCategoryText, category === item && styles.formCategoryTextActive]}>{item}</Text>
                    </Pressable>
                  ))}
                </View>
                <View style={styles.formRow}>
                  <View style={styles.formField}>
                    <Text style={styles.inputLabel}>SET</Text>
                    <TextInput value={sets} onChangeText={setSets} keyboardType="numeric" style={styles.input} placeholder="3" placeholderTextColor="#718078" />
                  </View>
                  <View style={styles.formField}>
                    <Text style={styles.inputLabel}>TEKRAR</Text>
                    <TextInput value={reps} onChangeText={setReps} style={styles.input} placeholder="10-12" placeholderTextColor="#718078" />
                  </View>
                  <View style={styles.formField}>
                    <Text style={styles.inputLabel}>DİNLENME (SN)</Text>
                    <TextInput value={rest} onChangeText={setRest} keyboardType="numeric" style={styles.input} placeholder="60" placeholderTextColor="#718078" />
                  </View>
                </View>
                <Pressable onPress={addExercise} style={styles.saveButton}>
                  <Text style={styles.saveButtonText}>Egzersizi kaydet ↗</Text>
                </Pressable>
                {(!name.trim() || !muscleGroup.trim()) && (
                  <Text style={styles.formHint}>Kaydetmek için egzersiz adı ve kas grubu gir.</Text>
                )}
              </View>
            )}

            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Egzersiz veya kas grubu ara..."
              placeholderTextColor="#718078"
              style={styles.searchInput}
              returnKeyType="search"
            />

            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />
            <View style={styles.listMeta}>
              <Text style={styles.listMetaText}>EGZERSİZ LİSTESİ</Text>
              <Text style={styles.listCount}>{filteredExercises.length} kayıt</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>⌕</Text>
            <Text style={styles.emptyTitle}>Sonuç bulunamadı</Text>
            <Text style={styles.emptyDescription}>Aramanı veya seçtiğin kategoriyi değiştirebilirsin.</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      <View style={styles.bottomBar}>
        <View style={styles.bottomActive}>
          <Text style={styles.bottomIcon}>▦</Text>
          <Text style={styles.bottomActiveText}>Programım</Text>
        </View>
        <Pressable onPress={() => router.push("/about")} style={styles.bottomItem}>
          <Text style={styles.bottomIconMuted}>ⓘ</Text>
          <Text style={styles.bottomMutedText}>Hakkında</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#101713" },
  listContent: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24, maxWidth: 760, width: "100%", alignSelf: "center" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  eyebrow: { color: "#829187", fontSize: 9, letterSpacing: 2.2, fontWeight: "800" },
  logo: { color: "#F4F7F2", fontSize: 30, fontWeight: "900", letterSpacing: -1.5, marginTop: 1 },
  logoAccent: { color: "#A3E635" },
  aboutButton: { borderWidth: 1, borderColor: "#304036", borderRadius: 20, paddingHorizontal: 13, paddingVertical: 9 },
  aboutButtonText: { color: "#C4CEC7", fontSize: 11, fontWeight: "700" },
  hero: { backgroundColor: "#A3E635", borderRadius: 22, padding: 22, minHeight: 190, overflow: "hidden", position: "relative", justifyContent: "space-between" },
  heroTextWrap: { zIndex: 1 },
  heroTag: { color: "#34451E", fontSize: 9, fontWeight: "900", letterSpacing: 1.7 },
  heroTitle: { color: "#172313", fontSize: 34, lineHeight: 36, fontWeight: "900", letterSpacing: -1.3, marginTop: 10 },
  heroDescription: { color: "#40542A", fontSize: 12, marginTop: 8 },
  heroMark: { position: "absolute", right: -10, top: 12, width: 150, height: 150, borderRadius: 75, borderWidth: 22, borderColor: "#91D02D", justifyContent: "center", alignItems: "center", transform: [{ rotate: "-18deg" }] },
  heroMarkText: { color: "#83C52A", fontSize: 40, fontWeight: "900" },
  heroBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 20 },
  heroBottomText: { color: "#40542A", fontSize: 9, letterSpacing: 1.3, fontWeight: "900" },
  heroArrow: { color: "#172313", fontSize: 20, fontWeight: "800" },
  statsRow: { flexDirection: "row", gap: 9, marginTop: 12 },
  statCard: { flex: 1, backgroundColor: "#19231D", borderRadius: 15, padding: 13, borderWidth: 1, borderColor: "#28362D" },
  statNumber: { color: "#F4F7F2", fontSize: 22, fontWeight: "800" },
  statLabel: { color: "#829187", fontSize: 8, letterSpacing: 0.7, fontWeight: "800", marginTop: 5 },
  sectionHeading: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: 28, marginBottom: 15 },
  sectionEyebrow: { color: "#829187", fontSize: 9, letterSpacing: 1.8, fontWeight: "800" },
  sectionTitle: { color: "#F4F7F2", fontSize: 24, fontWeight: "800", marginTop: 3, letterSpacing: -0.6 },
  addButton: { backgroundColor: "#A3E635", paddingHorizontal: 17, paddingVertical: 11, borderRadius: 12 },
  addButtonText: { color: "#172313", fontSize: 12, fontWeight: "900" },
  buttonPressed: { opacity: 0.75 },
  formCard: { backgroundColor: "#19231D", borderWidth: 1, borderColor: "#34483A", borderRadius: 18, padding: 16, marginBottom: 16 },
  formTitle: { color: "#F4F7F2", fontSize: 16, fontWeight: "800", marginBottom: 13 },
  input: { backgroundColor: "#111A14", borderWidth: 1, borderColor: "#2C3B31", color: "#F4F7F2", borderRadius: 11, paddingHorizontal: 12, paddingVertical: 12, fontSize: 13, marginBottom: 10, minWidth: 0 },
  inputLabel: { color: "#829187", fontSize: 9, fontWeight: "800", letterSpacing: 1, marginBottom: 7 },
  formCategories: { flexDirection: "row", flexWrap: "wrap", gap: 7, marginBottom: 13 },
  formCategory: { borderWidth: 1, borderColor: "#344339", borderRadius: 18, paddingHorizontal: 10, paddingVertical: 7 },
  formCategoryActive: { backgroundColor: "#A3E635", borderColor: "#A3E635" },
  formCategoryText: { color: "#B7C2BA", fontSize: 10, fontWeight: "700" },
  formCategoryTextActive: { color: "#172313" },
  formRow: { flexDirection: "row", gap: 8 },
  formField: { flex: 1, minWidth: 0 },
  saveButton: { backgroundColor: "#A3E635", borderRadius: 11, padding: 13, alignItems: "center", marginTop: 2 },
  saveButtonText: { color: "#172313", fontSize: 13, fontWeight: "900" },
  formHint: { color: "#829187", fontSize: 10, marginTop: 9 },
  searchInput: { backgroundColor: "#19231D", borderWidth: 1, borderColor: "#2A382F", borderRadius: 13, color: "#F4F7F2", paddingHorizontal: 15, paddingVertical: 14, fontSize: 13, marginBottom: 13 },
  listMeta: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 17, marginBottom: 12 },
  listMetaText: { color: "#829187", fontSize: 9, letterSpacing: 1.5, fontWeight: "900" },
  listCount: { color: "#A3E635", fontSize: 11, fontWeight: "700" },
  emptyState: { padding: 30, alignItems: "center", backgroundColor: "#19231D", borderRadius: 18, borderWidth: 1, borderColor: "#28362D" },
  emptyIcon: { color: "#A3E635", fontSize: 34 },
  emptyTitle: { color: "#F4F7F2", fontSize: 16, fontWeight: "800", marginTop: 8 },
  emptyDescription: { color: "#829187", fontSize: 12, textAlign: "center", marginTop: 6 },
  bottomBar: { flexDirection: "row", justifyContent: "space-around", alignItems: "center", borderTopWidth: 1, borderTopColor: "#26342B", backgroundColor: "#141D17", paddingVertical: 12, paddingBottom: 15 },
  bottomActive: { alignItems: "center", gap: 3 },
  bottomItem: { alignItems: "center", gap: 3 },
  bottomIcon: { color: "#A3E635", fontSize: 18 },
  bottomActiveText: { color: "#A3E635", fontSize: 10, fontWeight: "800" },
  bottomIconMuted: { color: "#829187", fontSize: 18 },
  bottomMutedText: { color: "#829187", fontSize: 10, fontWeight: "600" }
});
