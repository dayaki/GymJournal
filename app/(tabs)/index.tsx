import { format } from "date-fns";
import { useRouter } from "expo-router";
import { Flame } from "lucide-react-native";
import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { ScreenWrapper } from "../../components/ui/ScreenWrapper";
import { Colors, Typography } from "../../constants/Theme";
import { useWorkoutStore } from "../../stores/workoutStore";

export default function HomeScreen() {
  const router = useRouter();
  const { stats, logs, exercises } = useWorkoutStore();

  const recentLogs = useMemo(() => logs.slice(0, 5), [logs]);

  const getExerciseName = (exerciseId: string) => {
    const exercise = exercises.find((e) => e.id === exerciseId);
    return exercise?.name || "Unknown";
  };

  return (
    <ScreenWrapper title="Home" subtitle="" withScrollView={true}>
      {/* Mini Streak Summary */}
      <Card variant="flat" style={styles.streakCard}>
        <View style={styles.streakContent}>
          <Flame
            color={stats.streak > 0 ? Colors.primary : Colors.textLight}
            size={32}
          />
          <View style={styles.streakTextContainer}>
            <Text style={styles.streakValue}>{stats.streak} Day Streak</Text>
            <Text style={styles.streakSubtext}>
              {stats.totalWorkouts} workouts logged
            </Text>
          </View>
        </View>
      </Card>

      {/* Quick Log Action */}
      <View style={styles.actionContainer}>
        <AppButton
          title="Log Workout"
          onPress={() => router.push("/log-workout")}
          style={{ width: "100%" }}
        />
      </View>

      {/* Recent Activity */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
      </View>

      {recentLogs.length === 0 ? (
        <Text style={styles.emptyText}>No recent activity. Start logging!</Text>
      ) : (
        recentLogs.map((log) => (
          <View key={log.id} style={styles.logItem}>
            <View style={styles.logIconRow}>
              <View style={styles.logDot} />
              <Text style={styles.logExercise}>
                {getExerciseName(log.exerciseId)}
              </Text>
            </View>
            <Text style={styles.logDetail}>
              {log.weight}kg x {log.reps}
            </Text>
            <Text style={styles.logDate}>
              {format(new Date(log.date), "MMM d")}
            </Text>
          </View>
        ))
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  streakCard: {
    marginBottom: 16,
  },
  streakContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  streakTextContainer: {
    flex: 1,
  },
  streakValue: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.lg,
    color: Colors.text,
  },
  streakSubtext: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: Typography.size.sm,
    color: Colors.textLight,
    marginTop: 2,
  },
  actionContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.lg,
    color: Colors.text,
  },
  logItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  logIconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  logDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  logExercise: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: 14,
    color: Colors.text,
  },
  logDetail: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 14,
    color: Colors.text,
    width: 80,
    textAlign: "right",
  },
  logDate: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: 12,
    color: Colors.textLight,
    width: 60,
    textAlign: "right",
  },
  emptyText: {
    color: Colors.textLight,
    fontStyle: "italic",
  },
});
