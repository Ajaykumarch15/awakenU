import React, { useEffect, useState } from 'react';
import Card from '../components/ui/Card';
import { PageProps } from '../types';

const Alerts: React.FC<PageProps> = ({ setPageTitle }) => {
  const [alerts, setAlerts] = useState([]);
  const [urgencyFilter, setUrgencyFilter] = useState('All Urgencies');
  const [feedbackTypeFilter, setFeedbackTypeFilter] = useState('All Feedback Types');

  useEffect(() => {
    setPageTitle('Alerts & Notifications');
    fetchAlerts();
  }, []);

  const fetchAlerts = (urgency = urgencyFilter, feedbackType = feedbackTypeFilter) => {
    const params = new URLSearchParams();
    if (urgency !== 'All Urgencies') params.append('urgency', urgency);
    if (feedbackType !== 'All Feedback Types') params.append('feedback_type', feedbackType);

    fetch(`/api/alerts?${params.toString()}`)
      .then(res => res.json())
      .then(data => setAlerts(data))
      .catch(err => console.error('Error fetching alerts:', err));
  };

  return (
    <div className="space-y-6">
      <Card title="Alert Filters">
        <div className="flex space-x-4">
          <select
            value={urgencyFilter}
            onChange={e => {
              setUrgencyFilter(e.target.value);
              fetchAlerts(e.target.value, feedbackTypeFilter);
            }}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option>All Urgencies</option>
            <option>high</option>
            <option>medium</option>
          </select>

          <select
            value={feedbackTypeFilter}
            onChange={e => {
              setFeedbackTypeFilter(e.target.value);
              fetchAlerts(urgencyFilter, e.target.value);
            }}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option>All Feedback Types</option>
            <option>complaint</option>
            <option>suggestion</option>
          </select>
        </div>
      </Card>

      <Card title="High-Priority Alerts">
        {alerts.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {alerts.map((alert, idx) => (
              <li key={idx} className="py-4">
                <p className="font-semibold">{alert.subject}</p>
                <p className="text-sm text-gray-500">{alert.details}</p>
                <p className="text-xs text-gray-400">Action: {alert.action}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-2xl font-semibold">No Alerts</h3>
            <p className="mt-2 text-gray-500">No alerts match your current filters.</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Alerts;
