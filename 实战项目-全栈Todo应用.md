# 实战项目：全栈 Todo 应用

## 项目介绍

实现一个完整的全栈 Todo 应用，包含前端界面和后端 API，数据持久化到本地文件。

## 技术栈

- **后端**：Node.js + Express + TypeScript
- **前端**：HTML + CSS + TypeScript
- **数据存储**：JSON 文件
- **通信**：RESTful API

## 项目结构

```
src/fullstack-todo/
├── server/                 # 后端
│   ├── server.ts          # Express 服务器
│   ├── types.ts           # 共享类型定义
│   └── data/
│       └── tasks.json     # 数据文件
├── client/                 # 前端
│   ├── index.html         # 页面
│   ├── app.ts             # 前端逻辑
│   └── style.css          # 样式
└── shared/                 # 前后端共享
    └── types.ts           # 类型定义
```

## 功能需求

### 前端界面
- ✅ 显示任务列表
- ✅ 添加新任务
- ✅ 标记任务完成/未完成
- ✅ 删除任务
- ✅ 实时更新（无需刷新页面）

### 后端 API
- `GET /api/tasks` - 获取所有任务
- `POST /api/tasks` - 创建新任务
- `PUT /api/tasks/:id` - 更新任务
- `DELETE /api/tasks/:id` - 删除任务

## 实现步骤

### 第一步：安装依赖

```bash
npm install express cors
npm install --save-dev @types/express @types/cors
```

### 第二步：定义共享类型

创建 `shared/types.ts`，定义前后端共用的数据结构。

### 第三步：实现后端 API

1. 创建 Express 服务器
2. 实现 CRUD 接口
3. 数据持久化到 JSON 文件

### 第四步：实现前端界面

1. 创建 HTML 页面
2. 实现 TypeScript 逻辑
3. 调用后端 API
4. 更新 UI

### 第五步：运行和测试

1. 启动后端服务器
2. 打开前端页面
3. 测试所有功能

## API 设计

### 1. 获取所有任务
```
GET /api/tasks
Response: {
  code: 200,
  data: Task[],
  message: "success"
}
```

### 2. 创建任务
```
POST /api/tasks
Body: { title: string }
Response: {
  code: 200,
  data: Task,
  message: "success"
}
```

### 3. 更新任务
```
PUT /api/tasks/:id
Body: { completed: boolean }
Response: {
  code: 200,
  data: Task,
  message: "success"
}
```

### 4. 删除任务
```
DELETE /api/tasks/:id
Response: {
  code: 200,
  data: null,
  message: "success"
}
```

## 数据结构

### Task 接口
```typescript
interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}
```

### API 响应格式
```typescript
interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
}
```

## 运行方式

### 启动后端
```bash
npx ts-node src/fullstack-todo/server/server.ts
```

### 访问前端
打开浏览器访问：`http://localhost:3000`

## 学习要点

### 后端部分
1. Express 路由设计
2. RESTful API 规范
3. 文件读写操作
4. CORS 跨域处理
5. 错误处理

### 前端部分
1. DOM 操作
2. Fetch API 调用
3. 异步编程（async/await）
4. 事件处理
5. 动态更新 UI

### 全栈部分
1. 前后端类型共享
2. API 接口设计
3. 数据流转
4. 错误处理
5. 用户体验优化

## 扩展功能（可选）

完成基本功能后，可以尝试：
1. 添加任务编辑功能
2. 添加任务搜索功能
3. 添加任务分类/标签
4. 添加任务优先级
5. 使用真实数据库（SQLite/MongoDB）
6. 添加用户认证
7. 部署到服务器

开始实现吧！💪
