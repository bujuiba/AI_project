# 校园失物招领系统 - 运行说明

## 项目结构

```
lost-and-found/
├── backend/          # 后端（FastAPI）
├── frontend/         # 前端（React + Vite）
└── docs/            # 文档
```

## 环境要求

- Python 3.10+
- Node.js 18+
- npm 或 yarn

## 快速启动

### 1. 启动后端

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

后端将运行在 `http://localhost:8000`

### 2. 启动前端

打开新的终端窗口：

```bash
cd frontend
npm install
npm run dev
```

前端将运行在 `http://localhost:5173`

### 3. 访问系统

在浏览器中打开 `http://localhost:5173`

## 运行测试

```bash
cd backend
pip install -r requirements-test.txt
pytest tests/ -v
```

## 功能说明

### 用户功能
1. **注册**：使用手机号、密码、昵称注册账号
2. **登录**：使用手机号和密码登录
3. **退出**：点击导航栏"退出"按钮

### 信息管理
1. **浏览列表**：首页显示所有失物/拾物信息，支持按类型筛选和分页
2. **查看详情**：点击信息标题查看完整详情
3. **发布信息**：登录后点击"发布信息"，填写表单并可上传图片
4. **编辑信息**：在自己发布的信息详情页点击"编辑"
5. **删除信息**：在自己发布的信息详情页点击"删除"

### 智能匹配
1. 在信息详情页点击"查找匹配"按钮
2. 系统会自动查找对立类型（失物→拾物，拾物→失物）中相似的信息
3. 显示相似度百分比和匹配结果

## 技术特性

- **密码安全**：使用 bcrypt 加密存储
- **身份认证**：JWT token，有效期 7 天
- **权限控制**：仅本人可编辑/删除自己的信息
- **图片上传**：支持 jpg/png/gif，最大 5MB
- **智能匹配**：TF-IDF + 余弦相似度算法

## API 文档

后端启动后访问 `http://localhost:8000/docs` 查看 Swagger API 文档

## 常见问题

### 1. 后端启动失败
- 检查 Python 版本是否 >= 3.10
- 确认所有依赖已安装：`pip install -r requirements.txt`

### 2. 前端启动失败
- 检查 Node.js 版本是否 >= 18
- 删除 `node_modules` 和 `package-lock.json`，重新运行 `npm install`

### 3. 图片上传失败
- 确认图片格式为 jpg/png/gif
- 确认图片大小 < 5MB
- 确认已登录

### 4. 匹配结果为空
- 确认数据库中有对立类型的信息（失物需要有拾物，反之亦然）
- 匹配算法基于文本相似度，描述越详细匹配效果越好

## 数据库

系统使用 SQLite 数据库，数据文件为 `backend/lost_and_found.db`

如需重置数据库，删除该文件后重启后端即可自动创建新数据库。

## 开发模式

- 后端使用 `--reload` 参数，代码修改后自动重启
- 前端使用 Vite 热更新，代码修改后自动刷新浏览器

## 生产部署

### 后端
```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

### 前端
```bash
npm run build
# 将 dist/ 目录部署到静态服务器
```

## 项目文档

- [需求说明](docs/需求说明.md)
- [设计文档](docs/设计文档.md)
- [开发计划](docs/开发计划.md)
