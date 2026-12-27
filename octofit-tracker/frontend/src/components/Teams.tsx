import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = { name: string; members: string[] };

export default function Teams() {
  const [teams, setTeams] = useState<Team[]>();
  const [error, setError] = useState(false);

  useEffect(() => {
    getJson<{ teams: Team[] }>('/api/teams')
      .then((data) => setTeams(data.teams))
      .catch(() => setError(true));
  }, []);

  return <CapabilityCard title="Teams" description="Manage teams and members." loading={!teams && !error} error={error}>
    {teams?.length === 0 && <p>No teams found.</p>}
    {teams?.map((team) => <p key={team.name}>{team.name}: {team.members.join(', ')}</p>)}
  </CapabilityCard>;
}
