import React from 'react';

const mockAlerts = [
  { id: 1, title: 'Flood Warning', severity: 'High', location: 'City A', time: '2025-09-12 14:00' },
  { id: 2, title: 'Earthquake Alert', severity: 'Medium', location: 'City B', time: '2025-09-12 10:30' },
  { id: 3, title: 'Storm Incoming', severity: 'Low', location: 'City C', time: '2025-09-11 18:00' }
];

function AlertsList() {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3>Your Recent Alerts</h3>
      {mockAlerts.length === 0 ? (
        <p>No alerts to display.</p>
      ) : (
        <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
          {mockAlerts.map(alert => (
            <li key={alert.id} style={{
              backgroundColor: '#2b2b2b',
              borderRadius: '8px',
              padding: '15px',
              marginBottom: '10px'
            }}>
              <strong>{alert.title}</strong> - <em>{alert.severity}</em><br />
              Location: {alert.location}<br />
              Time: {alert.time}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AlertsList;
