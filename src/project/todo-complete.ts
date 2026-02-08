/**
 * 实战项目：Todo 命令行任务管理器 - 完整实现
 *
 * 运行方式：
 * npx ts-node src/project/todo-complete.ts add "学习 TypeScript"
 * npx ts-node src/project/todo-complete.ts list
 * npx ts-node src/project/todo-complete.ts done 1
 * npx ts-node src/project/todo-complete.ts delete 1
 */

import * as fs from 'fs';
import * as path from 'path';

// ============================================
// 数据结构定义
// ============================================

interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

// ============================================
// TaskManager 类
// ============================================

class TaskManager {
  private tasks: Task[] = [];
  private dataFile: string;
  private nextId: number = 1;

  constructor(dataFile: string) {
    this.dataFile = dataFile;
    this.load();
  }

  addTask(title: string): Task {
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

  getAllTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  completeTask(id: number): boolean {
    const task = this.getTaskById(id);
    if (task) {
      task.completed = true;
      this.save();
      return true;
    }
    return false;
  }

  deleteTask(id: number): boolean {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      this.save();
      return true;
    }
    return false;
  }

  filterByStatus(status: 'pending' | 'completed'): Task[] {
    if (status === 'pending') {
      return this.tasks.filter(task => !task.completed);
    } else {
      return this.tasks.filter(task => task.completed);
    }
  }

  private save(): void {
    const data = {
      tasks: this.tasks,
      nextId: this.nextId
    };

    // 确保目录存在
    const dir = path.dirname(this.dataFile);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(this.dataFile, JSON.stringify(data, null, 2), 'utf-8');
  }

  private load(): void {
    if (fs.existsSync(this.dataFile)) {
      const content = fs.readFileSync(this.dataFile, 'utf-8');
      const data = JSON.parse(content);
      this.tasks = data.tasks || [];
      this.nextId = data.nextId || 1;
    }
  }
}

// ============================================
// 命令行接口
// ============================================

function main() {
  const dataFile = path.join(__dirname, 'data', 'tasks.json');
  const manager = new TaskManager(dataFile);

  const command = process.argv[2];
  const arg = process.argv[3];

  switch (command) {
    case 'add':
      if (!arg) {
        console.log("❌ 错误：请提供任务标题");
        console.log("用法：npx ts-node src/project/todo-complete.ts add \"任务标题\"");
        break;
      }
      const newTask = manager.addTask(arg);
      console.log(`✅ 任务已添加：${newTask.title} (ID: ${newTask.id})`);
      break;

    case 'list':
      const tasks = manager.getAllTasks();
      if (tasks.length === 0) {
        console.log("📋 暂无任务");
      } else {
        console.log("📋 任务列表：");
        tasks.forEach(task => {
          const status = task.completed ? "✅" : "⬜";
          console.log(`[${task.id}] ${status} ${task.title}`);
        });
      }
      break;

    case 'done':
      if (!arg) {
        console.log("❌ 错误：请提供任务 ID");
        console.log("用法：npx ts-node src/project/todo-complete.ts done <ID>");
        break;
      }
      const doneId = parseInt(arg);
      const doneTask = manager.getTaskById(doneId);
      if (manager.completeTask(doneId)) {
        console.log(`✅ 任务已完成：${doneTask?.title}`);
      } else {
        console.log(`❌ 错误：找不到 ID 为 ${doneId} 的任务`);
      }
      break;

    case 'delete':
      if (!arg) {
        console.log("❌ 错误：请提供任务 ID");
        console.log("用法：npx ts-node src/project/todo-complete.ts delete <ID>");
        break;
      }
      const deleteId = parseInt(arg);
      const deleteTask = manager.getTaskById(deleteId);
      if (manager.deleteTask(deleteId)) {
        console.log(`🗑️  任务已删除：${deleteTask?.title}`);
      } else {
        console.log(`❌ 错误：找不到 ID 为 ${deleteId} 的任务`);
      }
      break;

    default:
      console.log("📋 Todo 命令行工具");
      console.log("");
      console.log("用法：");
      console.log("  npx ts-node src/project/todo-complete.ts <命令> [参数]");
      console.log("");
      console.log("命令：");
      console.log("  add <标题>     添加新任务");
      console.log("  list           列出所有任务");
      console.log("  done <ID>      完成任务");
      console.log("  delete <ID>    删除任务");
      console.log("");
      console.log("示例：");
      console.log("  npx ts-node src/project/todo-complete.ts add \"学习 TypeScript\"");
      console.log("  npx ts-node src/project/todo-complete.ts list");
      console.log("  npx ts-node src/project/todo-complete.ts done 1");
      console.log("  npx ts-node src/project/todo-complete.ts delete 1");
  }
}

main();
