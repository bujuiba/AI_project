import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

export default function ItemForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    type: 'lost',
    title: '',
    description: '',
    location: '',
    date: '',
    contact: '',
    image_url: '',
  });
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetchItem();
    }
  }, [id]);

  const fetchItem = async () => {
    try {
      const resp = await api.get(`/items/${id}`);
      if (resp.data.code === 'success') {
        const item = resp.data.data;
        setForm({
          type: item.type,
          title: item.title,
          description: item.description,
          location: item.location,
          date: item.date,
          contact: item.contact,
          image_url: item.image_url || '',
        });
      }
    } catch (err) {
      setError('获取信息失败');
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('图片大小不能超过5MB');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const resp = await api.post('/items/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (resp.data.code === 'success') {
        setForm({ ...form, image_url: resp.data.data.url });
      } else {
        setError(resp.data.message);
      }
    } catch (err) {
      setError('上传失败');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      let resp;
      if (isEdit) {
        const { type, ...updateData } = form;
        resp = await api.put(`/items/${id}`, updateData);
      } else {
        resp = await api.post('/items', form);
      }

      if (resp.data.code === 'success') {
        navigate(isEdit ? `/items/${id}` : '/');
      } else {
        setError(resp.data.message);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login');
      } else {
        setError('操作失败，请重试');
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>{isEdit ? '编辑信息' : '发布信息'}</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          {!isEdit && (
            <div style={styles.field}>
              <label style={styles.label}>类型</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                style={styles.input}
              >
                <option value="lost">失物（我丢了东西）</option>
                <option value="found">拾物（我捡到了东西）</option>
              </select>
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>标题</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              style={styles.input}
              placeholder="简要描述物品"
              maxLength={100}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>详细描述</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              style={{ ...styles.input, height: '100px', resize: 'vertical' }}
              placeholder="详细描述物品特征"
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>地点</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              style={styles.input}
              placeholder="丢失/拾到的地点"
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>日期</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>联系方式</label>
            <input
              type="text"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
              style={styles.input}
              placeholder="手机号或微信号"
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>图片（可选）</label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/gif"
              onChange={handleUpload}
              style={styles.input}
              disabled={uploading}
            />
            {uploading && <p style={styles.hint}>上传中...</p>}
            {form.image_url && (
              <img src={form.image_url} alt="预览" style={styles.preview} />
            )}
          </div>

          <button type="submit" style={styles.button}>
            {isEdit ? '保存修改' : '发布'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  box: {
    padding: '2rem',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    backgroundColor: 'white',
  },
  title: {
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  error: {
    color: '#e74c3c',
    backgroundColor: '#ffe6e6',
    padding: '0.5rem',
    borderRadius: '4px',
    marginBottom: '1rem',
  },
  field: {
    marginBottom: '1rem',
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    boxSizing: 'border-box',
  },
  hint: {
    color: '#666',
    fontSize: '0.9rem',
  },
  preview: {
    marginTop: '0.5rem',
    maxWidth: '200px',
    maxHeight: '200px',
    objectFit: 'cover',
    borderRadius: '4px',
  },
  button: {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#4a90e2',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
    marginTop: '1rem',
  },
};
