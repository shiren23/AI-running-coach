
import { RunData, HealthStats } from './types';

export const MOCK_RUNS: RunData[] = [
  {
    id: '1',
    date: '2024-05-15T07:30:00',
    distance: 5.2,
    duration: 1620,
    pace: '5\'12"',
    avgHeartRate: 152,
    maxHeartRate: 178,
    calories: 420,
    steps: 8200,
    cadence: 172
  },
  {
    id: '2',
    date: '2024-05-17T18:15:00',
    distance: 10.0,
    duration: 3300,
    pace: '5\'30"',
    avgHeartRate: 148,
    maxHeartRate: 165,
    calories: 780,
    steps: 15600,
    cadence: 168
  },
  {
    id: '3',
    date: '2024-05-19T08:00:00',
    distance: 3.5,
    duration: 1020,
    pace: '4\'51"',
    avgHeartRate: 160,
    maxHeartRate: 185,
    calories: 310,
    steps: 5400,
    cadence: 180
  }
];

export const MOCK_HEALTH: HealthStats = {
  restingHR: 58,
  vo2Max: 48.5,
  sleepHours: 7.2,
  stressLevel: 35,
  recoveryStatus: 82
};
