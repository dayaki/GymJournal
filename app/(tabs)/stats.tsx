import { format } from "date-fns";
import React, { useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { LineChart } from "react-native-gifted-charts";
import { Card } from "../../components/ui/Card";
import { ScreenWrapper } from "../../components/ui/ScreenWrapper";
import { Colors, Typography } from "../../constants/Theme";
import { EQUIPMENT, useWorkoutStore } from "../../stores/workoutStore";

export default function StatsScreen() {
  const { exercises, getHistory, logs } = useWorkoutStore();

  // Default to first exercise or null
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(
    exercises[0]?.id || "",
  );
  const [selectedEquipment, setSelectedEquipment] = useState<
    (typeof EQUIPMENT)[number] | "All"
  >("All");

  const exerciseLogs = useMemo(() => {
    if (!selectedExerciseId) return [];
    return logs.filter((log) => log.exerciseId === selectedExerciseId);
  }, [selectedExerciseId, logs]);

  const availableEquipment = useMemo(() => {
    const equipmentSet = new Set(
      exerciseLogs.map((log) => log.equipment).filter(Boolean),
    );
    return Array.from(equipmentSet) as (typeof EQUIPMENT)[number][];
  }, [exerciseLogs]);

  const history = useMemo(() => {
    let filteredLogs = exerciseLogs;
    if (selectedEquipment !== "All") {
      filteredLogs = filteredLogs.filter(
        (log) => log.equipment === selectedEquipment,
      );
    }
    return filteredLogs.sort((a, b) => a.date - b.date);
  }, [exerciseLogs, selectedEquipment]);

  const chartData = useMemo(() => {
    if (history.length === 0) return [];

    return history.map((log) => ({
      value: log.weight,
      dataPointText: log.weight.toString(),
      label: format(new Date(log.date), "M/d"),
      labelTextStyle: { fontSize: 10, color: Colors.textLight },
    }));
  }, [history]);

  const selectedExercise = exercises.find((e) => e.id === selectedExerciseId);

  return (
    <ScreenWrapper title="Your Progress" subtitle="See how far you've come">
      {/* Exercise Selector (Horizontal List) */}
      <View style={{ height: 50, marginBottom: 20 }}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={exercises}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingRight: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.exerciseChip,
                selectedExerciseId === item.id && styles.activeChip,
              ]}
              onPress={() => {
                setSelectedExerciseId(item.id);
                setSelectedEquipment("All");
              }}
            >
              <Text
                style={[
                  styles.chipText,
                  selectedExerciseId === item.id && styles.activeChipText,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Equipment Sub-filter */}
      {availableEquipment.length > 1 && (
        <View style={{ height: 40, marginBottom: 16 }}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={["All", ...availableEquipment] as const}
            keyExtractor={(item) => item}
            contentContainerStyle={{ paddingRight: 20 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.equipmentChip,
                  selectedEquipment === item && styles.activeEquipmentChip,
                ]}
                onPress={() => setSelectedEquipment(item)}
              >
                <Text
                  style={[
                    styles.equipmentChipText,
                    selectedEquipment === item &&
                      styles.activeEquipmentChipText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Chart Section */}
      <Card variant="elevated" style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Weight Progression (kg)</Text>
          {selectedExercise && (
            <Text style={styles.chartSubtitle}>
              {selectedExercise.name}
              {selectedEquipment !== "All" ? ` (${selectedEquipment})` : ""}
            </Text>
          )}
        </View>

        {chartData.length > 1 ? (
          <View style={{ marginLeft: -20, marginTop: 10 }}>
            {/* Negative margin to counter default padding if needed, but gifted-charts handles it well usually */}
            <LineChart
              data={chartData}
              height={220}
              width={Dimensions.get("window").width - 80} // Adjusting for card padding
              spacing={40}
              initialSpacing={20}
              color={Colors.primary}
              thickness={3}
              dataPointsColor={Colors.primary}
              dataPointsRadius={4}
              textFontSize={12}
              textColor={Colors.text}
              hideRules
              yAxisColor={Colors.border}
              xAxisColor={Colors.border}
              yAxisTextStyle={{ color: Colors.textLight }}
              noOfSections={4}
              curved
              isAnimated
            />
          </View>
        ) : (
          <View style={styles.emptyChart}>
            <Text style={styles.emptyText}>
              {chartData.length === 0
                ? "No data yet. Log some workouts!"
                : "Log more workouts to see a trend."}
            </Text>
          </View>
        )}
      </Card>

      {/* History List */}
      <Text style={styles.sectionTitle}>History</Text>
      {history
        .slice()
        .reverse()
        .map((log) => (
          <Card key={log.id} variant="flat" style={styles.historyItem}>
            <View style={styles.historyRow}>
              <View>
                <Text style={styles.historyDate}>
                  {format(new Date(log.date), "MMM d, yyyy")}
                </Text>
                {log.equipment && (
                  <Text style={styles.historyEquipment}>{log.equipment}</Text>
                )}
              </View>
              <View style={styles.historyStats}>
                <Text style={styles.historyWeight}>{log.weight}kg</Text>
                <Text style={styles.historyReps}>x {log.reps}</Text>
              </View>
            </View>
          </Card>
        ))}

      {history.length === 0 && (
        <Text
          style={{
            textAlign: "center",
            marginTop: 20,
            color: Colors.textLight,
          }}
        >
          No records found for this exercise.
        </Text>
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  exerciseChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
    justifyContent: "center",
  },
  activeChip: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text,
  },
  activeChipText: {
    color: "#FFF",
  },
  chartCard: {
    padding: 16,
    marginBottom: 24,
    alignItems: "center", // Center chart
    overflow: "hidden",
  },
  chartHeader: {
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  chartTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.md,
    color: Colors.text,
  },
  chartSubtitle: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.size.sm,
    color: Colors.textLight,
  },
  emptyChart: {
    height: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontFamily: Typography.fontFamily.medium,
    color: Colors.textLight,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.lg,
    marginBottom: 12,
    color: Colors.text,
  },
  historyItem: {
    paddingVertical: 12,
    marginBottom: 8,
  },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  historyDate: {
    fontFamily: Typography.fontFamily.medium,
    color: Colors.textLight,
  },
  historyStats: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  historyWeight: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.md,
    color: Colors.text,
    marginRight: 4,
  },
  historyReps: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: Typography.size.sm,
    color: Colors.textLight,
  },
  historyEquipment: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: Typography.size.xs,
    color: Colors.textLight,
    marginTop: 2,
  },
  equipmentChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
    justifyContent: "center",
  },
  activeEquipmentChip: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  equipmentChipText: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.size.xs,
    color: Colors.textLight,
  },
  activeEquipmentChipText: {
    color: Colors.background,
  },
});
