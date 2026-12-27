import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>();
  const [error, setError] = useState(false);

  useEffect(() => {
    getJson<{ leaderboard: LeaderboardEntry[] }>('/api/leaderboard')
      .then((data) => setLeaderboard(data.leaderboard))
      .catch(() => setError(true));
  }, []);

  return <CapabilityCard title="Leaderboard" description="Compare team point totals." loading={!leaderboard && !error} error={error}>
    {leaderboard?.length === 0 && <p>No leaderboard scores found.</p>}
    {leaderboard?.map((entry) => <p key={entry.teamName}>#{entry.rank} {entry.teamName}: {entry.totalPoints} points</p>)}
  </CapabilityCard>;
}
