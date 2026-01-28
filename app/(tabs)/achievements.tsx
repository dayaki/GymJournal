import { Check, Flame, Target, Trophy, Zap } from 'lucide-react-native';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card } from '../../components/ui/Card';
import { ScreenWrapper } from '../../components/ui/ScreenWrapper';
import { Colors, Typography } from '../../constants/Theme';
import { useWorkoutStore } from '../../stores/workoutStore';

export default function AchievementsScreen() {
  const { stats, logs } = useWorkoutStore();

  const totalVolume = useMemo(() => {
    return logs.reduce((acc, log) => acc + log.weight * log.reps, 0);
  }, [logs]);

  const streakAchievements = [
    { label: '3 Day Streak', description: 'Work out 3 days in a row', achieved: stats.streak >= 3, target: 3 },
    { label: '7 Day Streak', description: 'Work out 7 days in a row', achieved: stats.streak >= 7, target: 7 },
    { label: '14 Day Streak', description: 'Work out 14 days in a row', achieved: stats.streak >= 14, target: 14 },
    { label: '30 Day Streak', description: 'Work out 30 days in a row', achieved: stats.streak >= 30, target: 30 },
    { label: '60 Day Streak', description: 'Work out 60 days in a row', achieved: stats.streak >= 60, target: 60 },
    { label: '100 Day Streak', description: 'Work out 100 days in a row', achieved: stats.streak >= 100, target: 100 },
  ];

  const workoutAchievements = [
    { label: 'First Workout', description: 'Log your first workout', achieved: stats.totalWorkouts >= 1, target: 1 },
    { label: '10 Workouts', description: 'Complete 10 workouts', achieved: stats.totalWorkouts >= 10, target: 10 },
    { label: '25 Workouts', description: 'Complete 25 workouts', achieved: stats.totalWorkouts >= 25, target: 25 },
    { label: '50 Workouts', description: 'Complete 50 workouts', achieved: stats.totalWorkouts >= 50, target: 50 },
    { label: '100 Workouts', description: 'Complete 100 workouts', achieved: stats.totalWorkouts >= 100, target: 100 },
  ];

  const volumeAchievements = [
    { label: '1,000 kg Moved', description: 'Move a total of 1,000 kg', achieved: totalVolume >= 1000, target: 1000 },
    { label: '10,000 kg Moved', description: 'Move a total of 10,000 kg', achieved: totalVolume >= 10000, target: 10000 },
    { label: '50,000 kg Moved', description: 'Move a total of 50,000 kg', achieved: totalVolume >= 50000, target: 50000 },
    { label: '100,000 kg Moved', description: 'Move a total of 100,000 kg', achieved: totalVolume >= 100000, target: 100000 },
  ];

  const achievedCount = [...streakAchievements, ...workoutAchievements, ...volumeAchievements].filter(a => a.achieved).length;
  const totalAchievements = streakAchievements.length + workoutAchievements.length + volumeAchievements.length;

  return (
    <ScreenWrapper title="Achievements" subtitle="Track your milestones" withScrollView={true}>
      {/* Current Streak Hero */}
      <Card variant="elevated" style={styles.streakHero}>
        <Flame color={stats.streak > 0 ? Colors.primary : Colors.textLight} size={48} />
        <Text style={styles.streakValue}>{stats.streak}</Text>
        <Text style={styles.streakLabel}>Day Streak</Text>
        {stats.streak > 0 && (
          <Text style={styles.streakMotivation}>
            {stats.streak >= 7 ? "You're on fire! 🔥" : "Keep it going!"}
          </Text>
        )}
      </Card>

      {/* Summary Stats */}
      <View style={styles.summaryRow}>
        <Card variant="flat" style={styles.summaryCard}>
          <Trophy color={Colors.primary} size={24} />
          <Text style={styles.summaryValue}>{achievedCount}/{totalAchievements}</Text>
          <Text style={styles.summaryLabel}>Unlocked</Text>
        </Card>
        <Card variant="flat" style={styles.summaryCard}>
          <Target color={Colors.primary} size={24} />
          <Text style={styles.summaryValue}>{stats.totalWorkouts}</Text>
          <Text style={styles.summaryLabel}>Workouts</Text>
        </Card>
        <Card variant="flat" style={styles.summaryCard}>
          <Zap color={Colors.primary} size={24} />
          <Text style={styles.summaryValue}>{(totalVolume / 1000).toFixed(1)}k</Text>
          <Text style={styles.summaryLabel}>Kg Moved</Text>
        </Card>
      </View>

      {/* Streak Achievements */}
      <Text style={styles.sectionTitle}>Streak Milestones</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.badgeRow}>
        {streakAchievements.map((item, index) => (
          <View key={index} style={styles.badgeItem}>
            <View style={[styles.badgeCircle, item.achieved && styles.badgeCircleAchieved]}>
              {item.achieved ? (
                <Check color={Colors.surface} size={20} strokeWidth={3} />
              ) : (
                <Flame color={Colors.gray400} size={20} />
              )}
            </View>
            <Text style={[styles.badgeLabel, item.achieved && styles.badgeLabelAchieved]}>
              {item.label}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Workout Achievements */}
      <Text style={styles.sectionTitle}>Workout Milestones</Text>
      {workoutAchievements.map((item, index) => (
        <Card key={index} variant="flat" style={styles.achievementCard}>
          <View style={[styles.achievementIcon, item.achieved && styles.achievementIconAchieved]}>
            {item.achieved ? (
              <Check color={Colors.surface} size={18} strokeWidth={3} />
            ) : (
              <Target color={Colors.textLight} size={18} />
            )}
          </View>
          <View style={styles.achievementContent}>
            <Text style={[styles.achievementTitle, item.achieved && styles.achievementTitleAchieved]}>
              {item.label}
            </Text>
            <Text style={styles.achievementDesc}>{item.description}</Text>
          </View>
          {item.achieved && <Check color={Colors.primary} size={20} />}
        </Card>
      ))}

      {/* Volume Achievements */}
      <Text style={styles.sectionTitle}>Volume Milestones</Text>
      {volumeAchievements.map((item, index) => (
        <Card key={index} variant="flat" style={styles.achievementCard}>
          <View style={[styles.achievementIcon, item.achieved && styles.achievementIconAchieved]}>
            {item.achieved ? (
              <Check color={Colors.surface} size={18} strokeWidth={3} />
            ) : (
              <Zap color={Colors.textLight} size={18} />
            )}
          </View>
          <View style={styles.achievementContent}>
            <Text style={[styles.achievementTitle, item.achieved && styles.achievementTitleAchieved]}>
              {item.label}
            </Text>
            <Text style={styles.achievementDesc}>{item.description}</Text>
          </View>
          {item.achieved && <Check color={Colors.primary} size={20} />}
        </Card>
      ))}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  streakHero: {
    alignItems: 'center',
    paddingVertical: 32,
    marginBottom: 20,
  },
  streakValue: {
    fontFamily: Typography.fontFamily.black,
    fontSize: 64,
    color: Colors.text,
    marginTop: 8,
  },
  streakLabel: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.size.md,
    color: Colors.textLight,
  },
  streakMotivation: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.sm,
    color: Colors.primary,
    marginTop: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },
  summaryValue: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.lg,
    color: Colors.text,
    marginTop: 8,
  },
  summaryLabel: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: Typography.size.xs,
    color: Colors.textLight,
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.lg,
    color: Colors.text,
    marginBottom: 16,
    marginTop: 8,
  },
  badgeRow: {
    paddingRight: 20,
    gap: 16,
    marginBottom: 24,
  },
  badgeItem: {
    alignItems: 'center',
    gap: 8,
  },
  badgeCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  badgeCircleAchieved: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  badgeLabel: {
    fontFamily: Typography.fontFamily.medium,
    fontSize: 11,
    color: Colors.textLight,
    textAlign: 'center',
    maxWidth: 70,
  },
  badgeLabelAchieved: {
    color: Colors.text,
    fontFamily: Typography.fontFamily.bold,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  achievementIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  achievementIconAchieved: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontFamily: Typography.fontFamily.bold,
    fontSize: Typography.size.md,
    color: Colors.textLight,
  },
  achievementTitleAchieved: {
    color: Colors.text,
  },
  achievementDesc: {
    fontFamily: Typography.fontFamily.regular,
    fontSize: Typography.size.xs,
    color: Colors.textLight,
    marginTop: 2,
  },
});
