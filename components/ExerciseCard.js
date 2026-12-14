import { Pressable, StyleSheet, Text, View } from "react-native";

const categoryColors = {
  "Göğüs": "#F59E0B",
  "Sırt": "#38BDF8",
  "Omuz": "#A78BFA",
  "Bacak": "#34D399",
  "Kol": "#FB7185",
  "Karın": "#FACC15"
};

export default function ExerciseCard({ exercise, onPress, onDelete }) {
  const accent = categoryColors[exercise.category] || "#A3E635";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.colorBar, { backgroundColor: accent }]} />
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={[styles.categoryPill, { borderColor: accent + "66" }]}>
            <Text style={[styles.categoryText, { color: accent }]}>{exercise.category}</Text>
          </View>
          <Pressable
            onPress={(event) => {
              event.stopPropagation();
              onDelete(exercise.id);
            }}
            hitSlop={8}
            style={styles.deleteButton}
            accessibilityRole="button"
            accessibilityLabel={`${exercise.name} kaydını sil`}
          >
            <Text style={styles.deleteText}>Sil</Text>
          </Pressable>
        </View>

        <Text style={styles.name}>{exercise.name}</Text>
        <Text style={styles.muscle}>{exercise.muscleGroup}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.meta}>{exercise.sets} set</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.meta}>{exercise.reps} tekrar</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.meta}>{exercise.rest} sn dinlenme</Text>
          <View style={styles.arrowWrap}>
            <Text style={styles.arrow}>›</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#19231D",
    borderColor: "#28362D",
    borderWidth: 1,
    borderRadius: 18,
    marginBottom: 12,
    overflow: "hidden"
  },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  colorBar: { width: 4 },
  content: { flex: 1, padding: 16 },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  categoryPill: { borderWidth: 1, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  categoryText: { fontSize: 11, fontWeight: "700" },
  deleteButton: { paddingHorizontal: 8, paddingVertical: 4 },
  deleteText: { color: "#F87171", fontSize: 12, fontWeight: "600" },
  name: { color: "#F4F7F2", fontSize: 18, fontWeight: "800", marginTop: 12 },
  muscle: { color: "#92A197", fontSize: 13, marginTop: 4 },
  bottomRow: { flexDirection: "row", alignItems: "center", marginTop: 16 },
  meta: { color: "#C4CEC7", fontSize: 11 },
  dot: { color: "#65746A", marginHorizontal: 7 },
  arrowWrap: { marginLeft: "auto", width: 25, height: 25, borderRadius: 13, backgroundColor: "#26352B", alignItems: "center", justifyContent: "center" },
  arrow: { color: "#A3E635", fontSize: 22, lineHeight: 23 }
});
