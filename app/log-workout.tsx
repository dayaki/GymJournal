import { useRouter } from "expo-router";
import { Check, Search } from "lucide-react-native";
import React, { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AppButton } from "../components/ui/Button";
import { AppInput } from "../components/ui/Input";
import { ScreenWrapper } from "../components/ui/ScreenWrapper";
import { Colors, Typography } from "../constants/Theme";
import {
  CATEGORY,
  EQUIPMENT,
  Exercise,
  getCategoryForExercise,
  useWorkoutStore,
} from "../stores/workoutStore";

export default function LogWorkoutScreen() {
  const router = useRouter();
  const { exercises, addLog, addExercise, getPersonalRecord } =
    useWorkoutStore();

  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(
    null,
  );
  const [selectedEquipment, setSelectedEquipment] = useState<
    (typeof EQUIPMENT)[number] | null
  >(null);
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [isSelectionModalVisible, setSelectionModalVisible] = useState(false);
  const [isEquipmentModalVisible, setEquipmentModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [newExerciseName, setNewExerciseName] = useState("");
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [pendingExerciseName, setPendingExerciseName] = useState("");

  const filteredExercises = useMemo(() => {
    return exercises.filter((e) =>
      e.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [exercises, searchQuery]);

  const handleSave = () => {
    if (!selectedExercise) {
      Alert.alert("Error", "Please select an exercise");
      return;
    }
    if (!selectedEquipment) {
      Alert.alert("Error", "Please select equipment");
      return;
    }
    if (!weight || !reps) {
      Alert.alert("Error", "Please enter weight and reps");
      return;
    }

    addLog(
      selectedExercise.id,
      parseFloat(weight),
      parseInt(reps),
      selectedEquipment,
    );
    router.back();
  };

  const handleAddNewExercise = () => {
    const name = newExerciseName.trim();
    if (!name) return;

    const detectedCategory = getCategoryForExercise(name);
    if (detectedCategory) {
      addExercise(name, detectedCategory);
      setNewExerciseName("");
      setSearchQuery("");
    } else {
      setPendingExerciseName(name);
      setShowCategoryPicker(true);
    }
  };

  const handleCategorySelect = (category: (typeof CATEGORY)[number]) => {
    if (pendingExerciseName) {
      addExercise(pendingExerciseName, category);
      setPendingExerciseName("");
      setNewExerciseName("");
      setSearchQuery("");
      setShowCategoryPicker(false);
    }
  };

  const personalRecord = useMemo(() => {
    if (!selectedExercise) return 0;
    return getPersonalRecord(selectedExercise.id);
  }, [selectedExercise, getPersonalRecord]);

  return (
    <ScreenWrapper title="Log Set" subtitle="Track your progress">
      <View style={styles.form}>
        <Text style={styles.label}>Exercise</Text>
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setSelectionModalVisible(true)}
        >
          <Text
            style={[
              styles.selectorText,
              !selectedExercise && styles.placeholderText,
            ]}
          >
            {selectedExercise ? selectedExercise.name : "Select Exercise"}
          </Text>
        </TouchableOpacity>

        {selectedExercise && (
          <View style={styles.prContainer}>
            <Text style={styles.prText}>
              Personal Record: {personalRecord}kg
            </Text>
          </View>
        )}

        <Text style={styles.label}>Equipment</Text>
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setEquipmentModalVisible(true)}
        >
          <Text
            style={[
              styles.selectorText,
              !selectedEquipment && styles.placeholderText,
            ]}
          >
            {selectedEquipment || "Select Equipment"}
          </Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <View style={styles.col}>
            <AppInput
              label="Weight (kg)"
              value={weight}
              onChangeText={setWeight}
              keyboardType="numeric"
              placeholder="0"
            />
          </View>
          <View style={{ width: 16 }} />
          <View style={styles.col}>
            <AppInput
              label="Reps"
              value={reps}
              onChangeText={setReps}
              keyboardType="numeric"
              placeholder="0"
            />
          </View>
        </View>

        <AppButton
          title="Save Log"
          onPress={handleSave}
          style={styles.saveButton}
          icon={<Check color="#fff" size={20} />}
        />
      </View>

      <Modal
        visible={isSelectionModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Exercise</Text>
            <TouchableOpacity
              onPress={() => {
                setSelectionModalVisible(false);
                setShowCategoryPicker(false);
                setPendingExerciseName("");
              }}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <View style={styles.searchRow}>
              <Search color={Colors.textLight} size={20} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <AppInput
                  placeholder="Search or add exercise..."
                  value={searchQuery}
                  onChangeText={(text) => {
                    setSearchQuery(text);
                    setNewExerciseName(text);
                  }}
                  style={{
                    marginBottom: 0,
                    borderWidth: 0,
                    height: 54,
                    marginTop: 16,
                  }}
                  label=""
                />
              </View>
            </View>
          </View>

          {showCategoryPicker ? (
            <View style={styles.categoryPickerContainer}>
              <Text style={styles.categoryPickerTitle}>
                Select category for &quot;{pendingExerciseName}&quot;
              </Text>
              {CATEGORY.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={styles.categoryItem}
                  onPress={() => handleCategorySelect(cat)}
                >
                  <Text style={styles.categoryItemText}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <FlatList
              data={filteredExercises}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.exerciseItem}
                  onPress={() => {
                    setSelectedExercise(item);
                    setSelectionModalVisible(false);
                  }}
                >
                  <Text style={styles.exerciseName}>{item.name}</Text>
                  <Text style={styles.exerciseCategory}>{item.category}</Text>
                </TouchableOpacity>
              )}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>
                    {exercises.length === 0
                      ? "No exercises yet. Add your first exercise!"
                      : "No exercise found."}
                  </Text>
                  {searchQuery.trim() && (
                    <AppButton
                      title={`Add "${searchQuery.trim()}"`}
                      onPress={handleAddNewExercise}
                      variant="secondary"
                      style={{ marginTop: 8 }}
                    />
                  )}
                </View>
              }
            />
          )}
        </View>
      </Modal>

      <Modal
        visible={isEquipmentModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Equipment</Text>
            <TouchableOpacity onPress={() => setEquipmentModalVisible(false)}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={EQUIPMENT}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.exerciseItem}
                onPress={() => {
                  setSelectedEquipment(item);
                  setEquipmentModalVisible(false);
                }}
              >
                <Text style={styles.exerciseName}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  form: {
    marginTop: 0,
  },
  label: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.size.sm,
    color: Colors.text,
    marginBottom: 6,
  },
  selector: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  selectorText: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.md,
    color: Colors.text,
  },
  placeholderText: {
    color: Colors.textLight,
    fontFamily: Typography.fontFamily.regular,
  },
  row: {
    flexDirection: "row",
  },
  col: {
    flex: 1,
  },
  saveButton: {
    marginTop: 24,
  },
  prContainer: {
    marginBottom: 16,
    backgroundColor: "#E3F2FD",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  prText: {
    color: Colors.secondary,
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.sm,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  modalTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.xl,
  },
  closeText: {
    color: Colors.primary,
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.md,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 56, // Fixed height to match input
  },
  exerciseItem: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  exerciseName: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.md,
    color: Colors.text,
  },
  exerciseCategory: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: Typography.size.xs,
    color: Colors.textLight,
  },
  emptyContainer: {
    padding: 20,
  },
  emptyText: {
    marginBottom: 16,
    textAlign: "center",
    fontFamily: Typography.fontFamily.medium,
    color: Colors.textLight,
  },
  categoryPickerContainer: {
    padding: 20,
  },
  categoryPickerTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.md,
    color: Colors.text,
    marginBottom: 16,
    textAlign: "center",
  },
  categoryItem: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  categoryItemText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.size.md,
    color: Colors.text,
  },
});
