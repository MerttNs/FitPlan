import { ScrollView, Pressable, StyleSheet, Text } from "react-native";

export default function CategoryFilter({ categories, selectedCategory, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {categories.map((category) => {
        const active = selectedCategory === category;
        return (
          <Pressable
            key={category}
            onPress={() => onSelect(category)}
            style={({ pressed }) => [
              styles.chip,
              active && styles.activeChip,
              pressed && styles.pressed
            ]}
          >
            <Text style={[styles.label, active && styles.activeLabel]}>{category}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 3, paddingRight: 18, gap: 8 },
  chip: { paddingHorizontal: 15, paddingVertical: 9, borderRadius: 22, backgroundColor: "#1A251E", borderWidth: 1, borderColor: "#2A382F" },
  activeChip: { backgroundColor: "#A3E635", borderColor: "#A3E635" },
  label: { color: "#AAB7AE", fontSize: 12, fontWeight: "600" },
  activeLabel: { color: "#152012", fontWeight: "800" },
  pressed: { opacity: 0.75 }
});
