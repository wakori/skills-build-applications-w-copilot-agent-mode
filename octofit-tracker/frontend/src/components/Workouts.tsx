import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Suggestion = { title: string; reason: string };

export default function Workouts() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>();
  const [error, setError] = useState(false);

  useEffect(() => {
    getJson<{ suggestions: Suggestion[] }>('/api/workouts/suggestions/mona%40example.com')
      .then((data) => setSuggestions(data.suggestions))
      .catch(() => setError(true));
  }, []);

  return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." loading={!suggestions && !error} error={error}>
    {suggestions?.length === 0 && <p>No workout suggestions found.</p>}
    {suggestions?.map((suggestion) => <p key={suggestion.title}>{suggestion.title}: {suggestion.reason}</p>)}
  </CapabilityCard>;
}
