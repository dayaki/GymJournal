import AsyncStorage from "@react-native-async-storage/async-storage";
import { differenceInCalendarDays } from "date-fns";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface Exercise {
  id: string;
  name: string;
  category: (typeof CATEGORY)[number];
}

export interface WorkoutLog {
  id: string;
  exerciseId: string;
  date: number; // timestamp
  weight: number;
  reps: number;
  equipment: (typeof EQUIPMENT)[number];
  note?: string;
}

interface UserStats {
  streak: number;
  lastWorkoutDate: number | null;
  totalWorkouts: number;
}

interface WorkoutState {
  exercises: Exercise[];
  logs: WorkoutLog[];
  stats: UserStats;

  // Actions
  addExercise: (name: string, category: (typeof CATEGORY)[number]) => void;
  addLog: (
    exerciseId: string,
    weight: number,
    reps: number,
    equipment: (typeof EQUIPMENT)[number],
    date?: number,
  ) => void;
  getHistory: (exerciseId: string) => WorkoutLog[];
  getPersonalRecord: (exerciseId: string) => number; // Max weight
  resetStore: () => void;
}

export const CATEGORY = [
  "Chest",
  "Back",
  "Legs",
  "Shoulders",
  "Core",
  "Cardio",
  "General",
] as const;

export const EQUIPMENT = [
  "Barbell",
  "Dumbbells",
  "Kettlebells",
  "Machine",
  "Bodyweight",
  "Cable",
] as const;

const EXERCISE_CATEGORY_MAP: Record<string, (typeof CATEGORY)[number]> = {
  "bench press": "Chest",
  "incline bench": "Chest",
  "decline bench": "Chest",
  "push up": "Chest",
  "chest fly": "Chest",
  "chest press": "Chest",
  "pec deck": "Chest",
  dip: "Chest",
  deadlift: "Back",
  "pull up": "Back",
  "chin up": "Back",
  row: "Back",
  "lat pulldown": "Back",
  pulldown: "Back",
  "back extension": "Back",
  shrug: "Back",
  "face pull": "Back",
  squat: "Legs",
  lunge: "Legs",
  "leg press": "Legs",
  "leg curl": "Legs",
  "leg extension": "Legs",
  "calf raise": "Legs",
  "hip thrust": "Legs",
  "romanian deadlift": "Legs",
  rdl: "Legs",
  "goblet squat": "Legs",
  "overhead press": "Shoulders",
  "shoulder press": "Shoulders",
  "military press": "Shoulders",
  "lateral raise": "Shoulders",
  "front raise": "Shoulders",
  "rear delt": "Shoulders",
  "arnold press": "Shoulders",
  "upright row": "Shoulders",
  plank: "Core",
  crunch: "Core",
  "sit up": "Core",
  "leg raise": "Core",
  "russian twist": "Core",
  "ab wheel": "Core",
  "cable crunch": "Core",
  running: "Cardio",
  cycling: "Cardio",
  rowing: "Cardio",
  "jump rope": "Cardio",
  burpee: "Cardio",
};

export function getCategoryForExercise(
  name: string,
): (typeof CATEGORY)[number] | null {
  const normalized = name.toLowerCase().trim();
  for (const [key, category] of Object.entries(EXERCISE_CATEGORY_MAP)) {
    if (normalized.includes(key)) {
      return category;
    }
  }
  return null;
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      exercises: [],
      logs: [],
      stats: {
        streak: 0,
        lastWorkoutDate: null,
        totalWorkouts: 0,
      },

      addExercise: (name, category) => {
        const newExercise: Exercise = {
          id: Date.now().toString(),
          name,
          category,
        };
        set((state) => ({ exercises: [...state.exercises, newExercise] }));
      },

      addLog: (exerciseId, weight, reps, equipment, date = Date.now()) => {
        const newLog: WorkoutLog = {
          id: Date.now().toString(),
          exerciseId,
          date,
          weight,
          reps,
          equipment,
        };

        set((state) => {
          const { lastWorkoutDate, streak } = state.stats;
          let newStreak = streak;

          // Simple streak logic:
          // If last workout was yesterday, streak + 1
          // If last workout was today, streak same
          // If last workout was before yesterday, streak = 1

          if (lastWorkoutDate) {
            const diff = differenceInCalendarDays(
              new Date(date),
              new Date(lastWorkoutDate),
            );
            if (diff === 1) {
              newStreak += 1;
            } else if (diff > 1) {
              newStreak = 1;
            }
          } else {
            newStreak = 1;
          }

          // If logging for a past date, don't break current streak necessarily,
          // but for simplicity in this MVP, we only update streak on *new* latest dates.
          // Refined logic: only update streak if date is >= lastWorkoutDate

          let finalLastWorkoutDate = lastWorkoutDate;
          if (!lastWorkoutDate || date > lastWorkoutDate) {
            finalLastWorkoutDate = date;
          }

          return {
            logs: [newLog, ...state.logs],
            stats: {
              ...state.stats,
              totalWorkouts: state.stats.totalWorkouts + 1,
              lastWorkoutDate: finalLastWorkoutDate,
              streak: newStreak,
            },
          };
        });
      },

      getHistory: (exerciseId) => {
        return get().logs.filter((log) => log.exerciseId === exerciseId);
      },

      getPersonalRecord: (exerciseId) => {
        const logs = get().logs.filter((log) => log.exerciseId === exerciseId);
        if (logs.length === 0) return 0;
        return Math.max(...logs.map((l) => l.weight));
      },

      resetStore: () => {
        set({
          exercises: [],
          logs: [],
          stats: { streak: 0, lastWorkoutDate: null, totalWorkouts: 0 },
        });
      },
    }),
    {
      name: "workout-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
