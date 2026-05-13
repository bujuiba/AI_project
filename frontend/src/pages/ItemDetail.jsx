import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    fetchItem();
  }, [id]);

  const fetchItem = async () => {
    try {
      const resp = await api.get(`/items/${id}`);
      if (resp.data.code === 'success') {
        setItem(resp.data.data);
      } else {
        setError(resp.data.message);
      }
    } catch (err) {
      setError('获取详情失败');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('确定要删除这条信息吗？')) return;
    try {
      const resp = await api.delete(`/items/${id}`);
      if (resp.data.code === 'success') {
        navigate('/');
      } else {
        alert(resp.data.message);
      }
    } catch (err) {
      alert('删除失败');
    }
  };

  if (error) return <div style={styles.error}>{error}</div>;
  if (!item) return <div style={styles.loading}>加载中...</div>;

  const isOwner = user && user.id === item.user_id;
  const typeLabel = item.type === 'lost' ? '失物' : '拾物';
  const typeColor = item.type === 'lost' ? '#e74c3c' : '#27ae60';

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <span style={{ ...styles.badge, backgroundColor: typeColor }}>
            {typeLabel}
          </span>
          <span style={styles.status}>
            {item.status === 'open' ? '进行中' : '已关闭'}
          </span>
        </div>

        <h1 style={styles.title}>{item.title}</h1>

        {item.image_url && (
          <img src={item.image_url} alt={item.title} style={styles.image} />
        )}

        <div style={styles.info}>
          <p><strong>描述：</strong>{item.description}</p>
          <p><strong>地点：</strong>{item.location}</p>
          <p><strong>日期：</strong>{item.date}</p>
          <p><strong>联系方式：</strong>{item.contact}</p>
          <p><strong>发布者：</strong>{item.user?.nickname || '未知'}</p>
          <p><strong>发布时间：</strong>{new Date(item.created_at).toLocaleString()}</p>
        </div>

        <div style={styles.actions}>
          <Link to={`/items/${id}/match`} style={styles.matchButton}>
            查找匹配
          </Link>
          {isOwner && (
            <>
              <Link to={`/items/${id}/edit`} style={styles.editButton}>
                编辑
              </Link>
              <button onClick={handleDelete} style={styles.deleteButton}>
                删除
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  card: {
    backgroundColor: 'white',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '2rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  badge: {
    color: 'white',
    padding: '4px 12px',
    borderRadius: '4px',
    fontSize: '0.9rem',
  },
  status: {
    color: '#666',
  },
  title: {
    fontSize: '1.5rem',
    marginBottom: '1rem',
  },
  image: {
    width: '100%',
    maxHeight: '400px',
    objectFit: 'contain',
    borderRadius: '8px',
    marginBottom: '1rem',
  },
  info: {
    lineHeight: '2',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    marginTop: '2rem',
    paddingTop: '1rem',
    borderTop: '1px solid #e0e0e0',
  },
  matchButton: {
    padding: '0.5rem 1.5rem',
    backgroundColor: '#4a90e2',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
  },
  editButton: {
    padding: '0.5rem 1.5rem',
    backgroundColor: '#f39c12',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
  },
  deleteButton: {
    padding: '0.5rem 1.5rem',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  error: {
    textAlign: 'center',
    color: '#e74c3c',
    padding: '2rem',
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
    color: '#666',
  },
};
