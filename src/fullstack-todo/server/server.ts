/**
 * 后端服务器 - Express + TypeScript
 *
 * 运行方式：
 * npx ts-node src/fullstack-todo/server/server.ts
 */

import express, { Request, Response } from 'express';
import cors from 'cors';
import * as fs from 'fs';
import * as path from 'path';
import { Task, ApiResponse, CreateTaskRequest, UpdateTaskRequest } from '../shared/types';

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'tasks.json');

// 中间件
app.use(cors());  // 允许跨域
app.use(express.json());  // 解析 JSON 请求体
app.use(express.static(path.join(__dirname, '../client')));  // 提供静态文件

// ============================================
// 数据管理类
// ============================================

class TaskManager {
  private tasks: Task[] = [];
  private nextId: number = 1;

  constructor() {
    this.load();
  }

  // 获取所有任务
  getAllTasks(): Task[] {
    return this.tasks;
  }

  // 根据 ID 获取任务
  getTaskById(id: number): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  // 创建任务
  createTask(title: string): Task {
    const task: Task = {
      id: this.nextId++,
      title,
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.tasks.push(task);
    this.save();
    return task;
  }

  // 更新任务
  updateTask(id: number, completed: boolean): Task | null {
    const task = this.getTaskById(id);
    if (task) {
      task.completed = completed;
      this.save();
      return task;
    }
    return null;
  }

  // 删除任务
  deleteTask(id: number): boolean {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      this.save();
      return true;
    }
    return false;
  }

  // 保存到文件
  private save(): void {
    const data = {
      tasks: this.tasks,
      nextId: this.nextId
    };
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  }

  // 从文件加载
  private load(): void {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      const data = JSON.parse(content);
      this.tasks = data.tasks || [];
      this.nextId = data.nextId || 1;
    }
  }
}

const taskManager = new TaskManager();

// ============================================
// API 路由
// ============================================

// 获取所有任务
app.get('/api/tasks', (req: Request, res: Response) => {
  const tasks = taskManager.getAllTasks();
  const response: ApiResponse<Task[]> = {
    code: 200,
    data: tasks,
    message: 'success'
  };
  res.json(response);
});

// 创建任务
app.post('/api/tasks', (req: Request, res: Response) => {
  const { title } = req.body as CreateTaskRequest;

  if (!title || title.trim() === '') {
    const response: ApiResponse<null> = {
      code: 400,
      data: null,
      message: '任务标题不能为空'
    };
    return res.status(400).json(response);
  }

  const task = taskManager.createTask(title);
  const response: ApiResponse<Task> = {
    code: 200,
    data: task,
    message: 'success'
  };
  res.json(response);
});

// 更新任务
app.put('/api/tasks/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const { completed } = req.body as UpdateTaskRequest;

  const task = taskManager.updateTask(id, completed);
  if (task) {
    const response: ApiResponse<Task> = {
      code: 200,
      data: task,
      message: 'success'
    };
    res.json(response);
  } else {
    const response: ApiResponse<null> = {
      code: 404,
      data: null,
      message: '任务不存在'
    };
    res.status(404).json(response);
  }
});

// 删除任务
app.delete('/api/tasks/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);

  const success = taskManager.deleteTask(id);
  if (success) {
    const response: ApiResponse<null> = {
      code: 200,
      data: null,
      message: 'success'
    };
    res.json(response);
  } else {
    const response: ApiResponse<null> = {
      code: 404,
      data: null,
      message: '任务不存在'
    };
    res.status(404).json(response);
  }
});

// ============================================
// 启动服务器
// ============================================

app.listen(PORT, () => {
  console.log('🚀 服务器启动成功！');
  console.log(`📡 后端 API: http://localhost:${PORT}/api/tasks`);
  console.log(`🌐 前端页面: http://localhost:${PORT}`);
  console.log('');
  console.log('按 Ctrl+C 停止服务器');
});
