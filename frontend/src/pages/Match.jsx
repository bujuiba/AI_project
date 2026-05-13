import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

export default function Match() {
  const { id } = useParams();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMatches();
  }, [id]);

  const fetchMatches = async () => {
    try {
      const resp = await api.get(`/items/${id}/match`);
      if (resp.data.code === 'success') {
        setMatches(resp.data.data.matches);
      } else {
        setError(resp.data.message);
      }
    } catch (err) {
      setError('获取匹配结果失败');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={styles.center}>匹配中...</div>;
  if (error) return <div style={styles.error}>{error}</div>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>匹配结果</h2>
      <p style={styles.subtitle}>
        <Link to={`/items/${id}`} style={styles.backLink}>
          返回详情
        </Link>
      </p>

      {matches.length === 0 ? (
        <div style={styles.empty}>
          <p>暂无匹配结果</p>
          <p style={styles.hint}>系统未找到相似的信息</p>
        </div>
      ) : (
        <div style={styles.list}>
          {matches.map((match) => (
            <div key={match.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <span
                  style={{
                    ...styles.badge,
                    backgroundColor: match.type === 'lost' ? '#e74c3c' : '#27ae60',
                  }}
                >
                  {match.type === 'lost' ? '失物' : '拾物'}
                </span>
                <span style={styles.similarity}>
                  相似度：{(match.similarity * 100).toFixed(1)}%
                </span>
              </div>
              <h3 style={styles.cardTitle}>
                <Link to={`/items/${match.id}`} style={styles.link}>
                  {match.title}
                </Link>
              </h3>
              <p style={styles.cardInfo}>地点：{match.location}</p>
              <p style={styles.cardInfo}>日期：{match.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  title: {
    marginBottom: '0.5rem',
  },
  subtitle: {
    marginBottom: '1.5rem',
  },
  backLink: {
    color: '#4a90e2',
    textDecoration: 'none',
  },
  center: {
    textAlign: 'center',
    padding: '2rem',
    color: '#666',
  },
  error: {
    textAlign: 'center',
    color: '#e74c3c',
    padding: '2rem',
  },
  empty: {
    textAlign: 'center',
    padding: '3rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
  },
  hint: {
    color: '#999',
    fontSize: '0.9rem',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  card: {
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '1.5rem',
    backgroundColor: 'white',
  },
  cardHeader: {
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
  similarity: {
    color: '#4a90e2',
    fontWeight: 'bold',
  },
  cardTitle: {
    margin: '0.5rem 0',
  },
  link: {
    color: '#333',
    textDecoration: 'none',
  },
  cardInfo: {
    color: '#666',
    margin: '0.25rem 0',
    fontSize: '0.9rem',
  },
};
