/**
 * 实战项目：Todo 命令行任务管理器
 *
 * 运行方式：
 * npx ts-node src/project/todo.ts add "学习 TypeScript"
 * npx ts-node src/project/todo.ts list
 * npx ts-node src/project/todo.ts done 1
 * npx ts-node src/project/todo.ts delete 1
 */

import * as fs from 'fs';
import * as path from 'path';

// ============================================
// 第一步：定义数据结构
// ============================================

/**
 * TODO: 定义 Task 接口
 *
 * 属性：
 * - id: number
 * - title: string
 * - completed: boolean
 * - createdAt: string (使用 string 存储日期，方便 JSON 序列化)
 */
interface Task {
  // 在这里填写
}


// ============================================
// 第二步：实现 TaskManager 类
// ============================================

/**
 * TODO: 实现 TaskManager 类
 *
 * 私有属性：
 * - tasks: Task[]
 * - dataFile: string
 * - nextId: number
 *
 * 方法：
 * - addTask(title: string): Task
 * - getAllTasks(): Task[]
 * - getTaskById(id: number): Task | undefined
 * - completeTask(id: number): boolean
 * - deleteTask(id: number): boolean
 * - filterByStatus(status: 'pending' | 'completed'): Task[]
 * - save(): void (私有方法)
 * - load(): void (私有方法)
 */
class TaskManager {
  private tasks: Task[] = [];
  private dataFile: string;
  private nextId: number = 1;

  constructor(dataFile: string) {
    this.dataFile = dataFile;
    this.load();
  }

  /**
   * TODO: 添加任务
   * 1. 创建新任务对象
   * 2. 设置 id 为 nextId，然后 nextId++
   * 3. 设置 completed 为 false
   * 4. 设置 createdAt 为当前时间
   * 5. 添加到 tasks 数组
   * 6. 调用 save() 保存
   * 7. 返回新任务
   */
  addTask(title: string): Task {
    // 在这里实现
    const task: Task = {
      id: 0,
      title: "",
      completed: false,
      createdAt: ""
    };
    return task;
  }

  /**
   * TODO: 获取所有任务
   */
  getAllTasks(): Task[] {
    return []; // 修改这里
  }

  /**
   * TODO: 根据 ID 获取任务
   * 提示：使用 find() 方法
   */
  getTaskById(id: number): Task | undefined {
    return undefined; // 修改这里
  }

  /**
   * TODO: 完成任务
   * 1. 根据 id 找到任务
   * 2. 如果找到，设置 completed 为 true
   * 3. 调用 save() 保存
   * 4. 返回 true
   * 5. 如果没找到，返回 false
   */
  completeTask(id: number): boolean {
    return false; // 修改这里
  }

  /**
   * TODO: 删除任务
   * 1. 找到任务的索引
   * 2. 如果找到，使用 splice() 删除
   * 3. 调用 save() 保存
   * 4. 返回 true
   * 5. 如果没找到，返回 false
   */
  deleteTask(id: number): boolean {
    return false; // 修改这里
  }

  /**
   * TODO: 按状态筛选任务
   * 提示：使用 filter() 方法
   */
  filterByStatus(status: 'pending' | 'completed'): Task[] {
    return []; // 修改这里
  }

  /**
   * TODO: 保存到文件
   * 1. 创建数据对象 { tasks, nextId }
   * 2. 使用 JSON.stringify() 转换为字符串
   * 3. 使用 fs.writeFileSync() 写入文件
   *
   * 提示：
   * - 确保目录存在：fs.mkdirSync(path.dirname(this.dataFile), { recursive: true })
   * - JSON.stringify() 第二个参数传 null，第三个参数传 2（格式化）
   */
  private save(): void {
    // 在这里实现
  }

  /**
   * TODO: 从文件加载
   * 1. 检查文件是否存在：fs.existsSync()
   * 2. 如果存在，读取文件：fs.readFileSync()
   * 3. 解析 JSON：JSON.parse()
   * 4. 恢复 tasks 和 nextId
   * 5. 如果文件不存在，使用默认值
   */
  private load(): void {
    // 在这里实现
  }
}


// ============================================
// 第三步：实现命令行接口
// ============================================

/**
 * TODO: 解析命令行参数并执行相应操作
 *
 * process.argv 结构：
 * [0] node 路径
 * [1] 脚本路径
 * [2] 命令 (add/list/done/delete)
 * [3] 参数
 *
 * 命令：
 * - add <title>: 添加任务
 * - list: 列出所有任务
 * - done <id>: 完成任务
 * - delete <id>: 删除任务
 */
function main() {
  const dataFile = path.join(__dirname, 'data', 'tasks.json');
  const manager = new TaskManager(dataFile);

  const command = process.argv[2];
  const arg = process.argv[3];

  switch (command) {
    case 'add':
      // TODO: 添加任务
      // 1. 检查 arg 是否存在
      // 2. 调用 manager.addTask(arg)
      // 3. 输出成功信息
      console.log("请实现 add 命令");
      break;

    case 'list':
      // TODO: 列出任务
      // 1. 调用 manager.getAllTasks()
      // 2. 遍历任务数组
      // 3. 格式化输出每个任务
      // 格式：[ID] ✅/⬜ 标题
      console.log("请实现 list 命令");
      break;

    case 'done':
      // TODO: 完成任务
      // 1. 检查 arg 是否存在
      // 2. 将 arg 转换为数字
      // 3. 调用 manager.completeTask(id)
      // 4. 输出成功或失败信息
      console.log("请实现 done 命令");
      break;

    case 'delete':
      // TODO: 删除任务
      // 1. 检查 arg 是否存在
      // 2. 将 arg 转换为数字
      // 3. 调用 manager.deleteTask(id)
      // 4. 输出成功或失败信息
      console.log("请实现 delete 命令");
      break;

    default:
      // 显示帮助信息
      console.log("📋 Todo 命令行工具");
      console.log("");
      console.log("用法：");
      console.log("  npx ts-node src/project/todo.ts <命令> [参数]");
      console.log("");
      console.log("命令：");
      console.log("  add <标题>     添加新任务");
      console.log("  list           列出所有任务");
      console.log("  done <ID>      完成任务");
      console.log("  delete <ID>    删除任务");
      console.log("");
      console.log("示例：");
      console.log("  npx ts-node src/project/todo.ts add \"学习 TypeScript\"");
      console.log("  npx ts-node src/project/todo.ts list");
      console.log("  npx ts-node src/project/todo.ts done 1");
      console.log("  npx ts-node src/project/todo.ts delete 1");
  }
}

// 运行主函数
main();
