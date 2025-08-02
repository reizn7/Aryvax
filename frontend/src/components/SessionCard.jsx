export default function SessionCard({ session }) {
  return (
    <div style={{ border: '1px solid gray', marginBottom: '10px', padding: '10px' }}>
      <h3>{session.title}</h3>
      <p><strong>Tags:</strong> {session.tags.join(', ')}</p>
      <a href={session.json_file_url} target="_blank" rel="noreferrer">Open JSON</a>
      <p>Status: {session.status}</p>
    </div>
  );
}
