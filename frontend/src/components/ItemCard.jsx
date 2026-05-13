import { Link } from 'react-router-dom';

export default function ItemCard({ item }) {
  const typeLabel = item.type === 'lost' ? '失物' : '拾物';
  const typeColor = item.type === 'lost' ? '#e74c3c' : '#27ae60';

  return (
    <div style={styles.card}>
      {item.image_url && (
        <img src={item.image_url} alt={item.title} style={styles.image} />
      )}
      <div style={styles.content}>
        <div style={styles.header}>
          <span style={{ ...styles.badge, backgroundColor: typeColor }}>
            {typeLabel}
          </span>
          <span style={styles.date}>{item.date}</span>
        </div>
        <h3 style={styles.title}>
          <Link to={`/items/${item.id}`} style={styles.link}>
            {item.title}
          </Link>
        </h3>
        <p style={styles.location}>{item.location}</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    overflow: 'hidden',
    marginBottom: '1rem',
    backgroundColor: 'white',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  content: {
    padding: '1rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
  },
  badge: {
    color: 'white',
    padding: '2px 8px',
    borderRadius: '4px',
    fontSize: '0.8rem',
  },
  date: {
    color: '#999',
    fontSize: '0.9rem',
  },
  title: {
    margin: '0.5rem 0',
    fontSize: '1.1rem',
  },
  link: {
    color: '#333',
    textDecoration: 'none',
  },
  location: {
    color: '#666',
    fontSize: '0.9rem',
    margin: 0,
  },
};
