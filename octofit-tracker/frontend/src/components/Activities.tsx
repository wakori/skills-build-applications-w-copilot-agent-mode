import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Activity = { type: string; minutes: number; points: number };

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>();
  const [error, setError] = useState(false);

  useEffect(() => {
    getJson<{ activities: Activity[] }>('/api/activities')
      .then((data) => setActivities(data.activities))
      .catch(() => setError(true));
  }, []);

  return <CapabilityCard title="Activities" description="Track student activity minutes and points." loading={!activities && !error} error={error}>
    {activities?.length === 0 && <p>No activities found.</p>}
    {activities?.map((activity, index) => <p key={index}>{activity.type} - {activity.minutes} minutes - {activity.points} points</p>)}
  </CapabilityCard>;
}
