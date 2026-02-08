# 第六课：HTTP 和 RESTful API

## 1. 什么是 HTTP？

### 1.1 基本概念

**HTTP（HyperText Transfer Protocol）**：超文本传输协议
- 浏览器和服务器之间通信的规则
- 客户端发送**请求（Request）**
- 服务器返回**响应（Response）**

```
客户端（浏览器/前端）  →  HTTP 请求  →  服务器（后端）
客户端（浏览器/前端）  ←  HTTP 响应  ←  服务器（后端）
```

### 1.2 HTTP 请求的组成

一个 HTTP 请求包含：

1. **请求方法（Method）**：GET、POST、PUT、DELETE 等
2. **URL（地址）**：要访问的资源地址
3. **请求头（Headers）**：附加信息（如内容类型）
4. **请求体（Body）**：发送的数据（可选）

**示例**：
```
POST /api/tasks HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{"title": "学习 TypeScript"}
```

### 1.3 HTTP 响应的组成

一个 HTTP 响应包含：

1. **状态码（Status Code）**：200、404、500 等
2. **响应头（Headers）**：附加信息
3. **响应体（Body）**：返回的数据

**示例**：
```
HTTP/1.1 200 OK
Content-Type: application/json

{"id": 1, "title": "学习 TypeScript", "completed": false}
```

---

## 2. HTTP 方法

### 2.1 常用方法

| 方法 | 用途 | 有请求体 | 幂等性 |
|------|------|----------|--------|
| **GET** | 获取资源 | ❌ | ✅ |
| **POST** | 创建资源 | ✅ | ❌ |
| **PUT** | 更新资源（完整） | ✅ | ✅ |
| **PATCH** | 更新资源（部分） | ✅ | ❌ |
| **DELETE** | 删除资源 | ❌ | ✅ |

**幂等性**：多次执行结果相同
- GET /users/1 - 多次获取，结果一样 ✅
- POST /users - 多次创建，会创建多个用户 ❌
- DELETE /users/1 - 多次删除，结果一样（都是删除） ✅

### 2.2 方法示例

```typescript
// GET - 获取所有任务
GET /api/tasks

// GET - 获取单个任务
GET /api/tasks/1

// POST - 创建任务
POST /api/tasks
Body: { "title": "新任务" }

// PUT - 更新任务
PUT /api/tasks/1
Body: { "title": "更新后的任务", "completed": true }

// DELETE - 删除任务
DELETE /api/tasks/1
```

---

## 3. HTTP 状态码

### 3.1 状态码分类

| 类别 | 范围 | 含义 |
|------|------|------|
| **1xx** | 100-199 | 信息响应 |
| **2xx** | 200-299 | 成功 |
| **3xx** | 300-399 | 重定向 |
| **4xx** | 400-499 | 客户端错误 |
| **5xx** | 500-599 | 服务器错误 |

### 3.2 常用状态码

| 状态码 | 含义 | 使用场景 |
|--------|------|----------|
| **200** | OK | 请求成功 |
| **201** | Created | 资源创建成功 |
| **204** | No Content | 成功但无返回内容 |
| **400** | Bad Request | 请求参数错误 |
| **401** | Unauthorized | 未认证 |
| **403** | Forbidden | 无权限 |
| **404** | Not Found | 资源不存在 |
| **500** | Internal Server Error | 服务器内部错误 |

### 3.3 状态码示例

```typescript
// 200 - 成功
GET /api/tasks
Response: 200 OK
Body: [{ id: 1, title: "任务1" }]

// 201 - 创建成功
POST /api/tasks
Response: 201 Created
Body: { id: 2, title: "新任务" }

// 404 - 资源不存在
GET /api/tasks/999
Response: 404 Not Found
Body: { message: "任务不存在" }

// 400 - 参数错误
POST /api/tasks
Body: { title: "" }
Response: 400 Bad Request
Body: { message: "标题不能为空" }

// 500 - 服务器错误
GET /api/tasks
Response: 500 Internal Server Error
Body: { message: "数据库连接失败" }
```

---

## 4. RESTful API

### 4.1 什么是 REST？

**REST（Representational State Transfer）**：表现层状态转换
- 一种 API 设计风格
- 使用 HTTP 方法操作资源
- URL 表示资源，方法表示操作

### 4.2 RESTful 设计原则

**1. 资源用名词，不用动词**

```typescript
// ✅ 好的设计
GET    /api/tasks          // 获取任务列表
POST   /api/tasks          // 创建任务
GET    /api/tasks/1        // 获取单个任务
PUT    /api/tasks/1        // 更新任务
DELETE /api/tasks/1        // 删除任务

// ❌ 不好的设计
GET    /api/getTasks
POST   /api/createTask
GET    /api/getTaskById?id=1
POST   /api/updateTask
POST   /api/deleteTask
```

**2. 使用复数形式**

```typescript
// ✅ 好
/api/tasks
/api/users
/api/posts

// ❌ 不好
/api/task
/api/user
/api/post
```

**3. 使用 HTTP 方法表示操作**

```typescript
// ✅ 好
GET    /api/tasks          // 查询
POST   /api/tasks          // 创建
PUT    /api/tasks/1        // 更新
DELETE /api/tasks/1        // 删除

// ❌ 不好（都用 POST）
POST /api/tasks/get
POST /api/tasks/create
POST /api/tasks/update
POST /api/tasks/delete
```

**4. 返回统一的响应格式**

```typescript
// ✅ 统一格式
{
  "code": 200,
  "data": { ... },
  "message": "success"
}

// ❌ 格式不统一
// 成功时：{ "result": { ... } }
// 失败时：{ "error": "..." }
```

### 4.3 RESTful API 示例

**任务管理 API**：

```typescript
// 1. 获取所有任务
GET /api/tasks
Response: {
  "code": 200,
  "data": [
    { "id": 1, "title": "任务1", "completed": false },
    { "id": 2, "title": "任务2", "completed": true }
  ],
  "message": "success"
}

// 2. 获取单个任务
GET /api/tasks/1
Response: {
  "code": 200,
  "data": { "id": 1, "title": "任务1", "completed": false },
  "message": "success"
}

// 3. 创建任务
POST /api/tasks
Body: { "title": "新任务" }
Response: {
  "code": 200,
  "data": { "id": 3, "title": "新任务", "completed": false },
  "message": "success"
}

// 4. 更新任务
PUT /api/tasks/1
Body: { "completed": true }
Response: {
  "code": 200,
  "data": { "id": 1, "title": "任务1", "completed": true },
  "message": "success"
}

// 5. 删除任务
DELETE /api/tasks/1
Response: {
  "code": 200,
  "data": null,
  "message": "success"
}
```

---

## 5. 使用 Axios 调用 API

### 5.1 什么是 Axios？

Axios 是一个基于 Promise 的 HTTP 客户端，用于浏览器和 Node.js。

**安装**：
```bash
npm install axios
```

### 5.2 基本使用

```typescript
import axios from 'axios';

// GET 请求
const response = await axios.get('http://localhost:3000/api/tasks');
console.log(response.data);

// POST 请求
const response = await axios.post('http://localhost:3000/api/tasks', {
  title: '新任务'
});
console.log(response.data);

// PUT 请求
const response = await axios.put('http://localhost:3000/api/tasks/1', {
  completed: true
});
console.log(response.data);

// DELETE 请求
const response = await axios.delete('http://localhost:3000/api/tasks/1');
console.log(response.data);
```

### 5.3 创建 Axios 实例

```typescript
import axios from 'axios';

// 创建实例，配置基础 URL
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// 使用实例
const response = await api.get('/tasks');
const response = await api.post('/tasks', { title: '新任务' });
```

### 5.4 错误处理

```typescript
try {
  const response = await axios.get('/api/tasks/999');
  console.log(response.data);
} catch (error) {
  if (axios.isAxiosError(error)) {
    // Axios 错误
    console.error('状态码:', error.response?.status);
    console.error('错误信息:', error.response?.data);
  } else {
    // 其他错误
    console.error('未知错误:', error);
  }
}
```

---

## 6. 实战示例

### 6.1 封装 API 服务

```typescript
import axios from 'axios';

// 任务接口
interface Task {
  id: number;
  title: string;
  completed: boolean;
}

// API 响应格式
interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
}

// 创建 axios 实例
const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// API 服务
export const taskApi = {
  // 获取所有任务
  async getTasks(): Promise<Task[]> {
    const response = await apiClient.get<ApiResponse<Task[]>>('/tasks');
    return response.data.data;
  },

  // 创建任务
  async createTask(title: string): Promise<Task> {
    const response = await apiClient.post<ApiResponse<Task>>('/tasks', { title });
    return response.data.data;
  },

  // 更新任务
  async updateTask(id: number, completed: boolean): Promise<Task> {
    const response = await apiClient.put<ApiResponse<Task>>(`/tasks/${id}`, { completed });
    return response.data.data;
  },

  // 删除任务
  async deleteTask(id: number): Promise<void> {
    await apiClient.delete(`/tasks/${id}`);
  }
};
```

### 6.2 使用 API 服务

```typescript
// 在组件或函数中使用
async function main() {
  try {
    // 获取任务列表
    const tasks = await taskApi.getTasks();
    console.log('任务列表:', tasks);

    // 创建新任务
    const newTask = await taskApi.createTask('学习 HTTP');
    console.log('新任务:', newTask);

    // 更新任务
    const updatedTask = await taskApi.updateTask(newTask.id, true);
    console.log('更新后:', updatedTask);

    // 删除任务
    await taskApi.deleteTask(newTask.id);
    console.log('任务已删除');
  } catch (error) {
    console.error('操作失败:', error);
  }
}
```

---

## 7. CORS（跨域资源共享）

### 7.1 什么是 CORS？

**CORS（Cross-Origin Resource Sharing）**：跨域资源共享

**同源**：协议、域名、端口都相同
```
http://localhost:3000  ←→  http://localhost:3000  ✅ 同源
http://localhost:3000  ←→  http://localhost:5173  ❌ 不同源（端口不同）
```

**跨域问题**：
- 前端：http://localhost:5173
- 后端：http://localhost:3000
- 浏览器会阻止跨域请求（安全机制）

### 7.2 解决 CORS

**后端配置（Express）**：

```typescript
import cors from 'cors';

app.use(cors({
  origin: 'http://localhost:5173',  // 允许的前端地址
  credentials: true
}));
```

---

## 8. 常见问题

### 8.1 GET vs POST

| 特性 | GET | POST |
|------|-----|------|
| **用途** | 获取数据 | 提交数据 |
| **参数位置** | URL 中 | 请求体中 |
| **缓存** | 可以缓存 | 不缓存 |
| **安全性** | 参数可见 | 参数不可见 |
| **幂等性** | 是 | 否 |

### 8.2 PUT vs PATCH

| 特性 | PUT | PATCH |
|------|-----|-------|
| **更新方式** | 完整更新 | 部分更新 |
| **幂等性** | 是 | 否 |

```typescript
// PUT - 完整更新（需要所有字段）
PUT /api/tasks/1
Body: { "title": "新标题", "completed": true }

// PATCH - 部分更新（只更新指定字段）
PATCH /api/tasks/1
Body: { "completed": true }
```

---

## 9. 总结

### 9.1 HTTP 核心概念

- ✅ HTTP 是客户端和服务器通信的协议
- ✅ 请求包含：方法、URL、请求头、请求体
- ✅ 响应包含：状态码、响应头、响应体

### 9.2 RESTful API 设计

- ✅ 资源用名词，操作用 HTTP 方法
- ✅ URL 表示资源，不包含动词
- ✅ 返回统一的响应格式
- ✅ 使用合适的状态码

### 9.3 Axios 使用

- ✅ 创建 axios 实例配置基础 URL
- ✅ 使用 async/await 处理异步请求
- ✅ 使用 try...catch 处理错误
- ✅ 封装 API 服务便于维护

---

## 10. 下一步

学完 HTTP 和 RESTful API 后，你就可以：
- ✅ 理解前后端如何通信
- ✅ 设计 RESTful API
- ✅ 使用 Axios 调用 API
- ✅ 实现全栈项目的数据交互

下一课：**React 基础入门**
