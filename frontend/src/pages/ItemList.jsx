import { useEffect, useState } from 'react';
import api from '../api';
import ItemCard from '../components/ItemCard';

export default function ItemList() {
  const [items, setItems] = useState([]);
  const [type, setType] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    fetchItems();
  }, [type, page]);

  const fetchItems = async () => {
    try {
      const params = { page, page_size: pageSize };
      if (type) params.type = type;
      const resp = await api.get('/items', { params });
      if (resp.data.code === 'success') {
        setItems(resp.data.data.items);
        setTotal(resp.data.data.total);
      }
    } catch (err) {
      console.error('获取列表失败', err);
    }
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>信息列表</h2>
        <div style={styles.filters}>
          <button
            onClick={() => setType('')}
            style={type === '' ? styles.activeButton : styles.filterButton}
          >
            全部
          </button>
          <button
            onClick={() => setType('lost')}
            style={type === 'lost' ? styles.activeButton : styles.filterButton}
          >
            失物
          </button>
          <button
            onClick={() => setType('found')}
            style={type === 'found' ? styles.activeButton : styles.filterButton}
          >
            拾物
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <p style={styles.empty}>暂无信息</p>
      ) : (
        <div style={styles.list}>
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div style={styles.pagination}>
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            style={styles.pageButton}
          >
            上一页
          </button>
          <span style={styles.pageInfo}>
            第 {page} / {totalPages} 页
          </span>
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
            style={styles.pageButton}
          >
            下一页
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  filters: {
    display: 'flex',
    gap: '0.5rem',
  },
  filterButton: {
    padding: '0.5rem 1rem',
    border: '1px solid #ddd',
    backgroundColor: 'white',
    cursor: 'pointer',
    borderRadius: '4px',
  },
  activeButton: {
    padding: '0.5rem 1rem',
    border: '1px solid #4a90e2',
    backgroundColor: '#4a90e2',
    color: 'white',
    cursor: 'pointer',
    borderRadius: '4px',
  },
  list: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1rem',
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    padding: '2rem',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '1rem',
    marginTop: '2rem',
  },
  pageButton: {
    padding: '0.5rem 1rem',
    border: '1px solid #ddd',
    backgroundColor: 'white',
    cursor: 'pointer',
    borderRadius: '4px',
  },
  pageInfo: {
    color: '#666',
  },
};
