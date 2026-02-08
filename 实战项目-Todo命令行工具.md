# 实战项目：Todo 命令行任务管理器

## 项目介绍

实现一个命令行任务管理工具，可以添加、查看、完成、删除任务，数据持久化到本地 JSON 文件。

## 功能需求

### 1. 添加任务
```bash
npm run todo add "学习 TypeScript"
# 输出：✅ 任务已添加：学习 TypeScript (ID: 1)
```

### 2. 列出所有任务
```bash
npm run todo list
# 输出：
# 📋 任务列表：
# [1] ⬜ 学习 TypeScript
# [2] ✅ 完成作业
# [3] ⬜ 写代码
```

### 3. 完成任务
```bash
npm run todo done 1
# 输出：✅ 任务已完成：学习 TypeScript
```

### 4. 删除任务
```bash
npm run todo delete 1
# 输出：🗑️  任务已删除：学习 TypeScript
```

### 5. 按状态筛选
```bash
npm run todo list --status pending
# 只显示未完成的任务

npm run todo list --status completed
# 只显示已完成的任务
```

## 数据结构设计

### Task 接口
```typescript
interface Task {
  id: number;           // 任务 ID
  title: string;        // 任务标题
  completed: boolean;   // 是否完成
  createdAt: Date;      // 创建时间
}
```

### TaskManager 类
```typescript
class TaskManager {
  private tasks: Task[];
  private dataFile: string;

  // 添加任务
  addTask(title: string): Task

  // 获取所有任务
  getAllTasks(): Task[]

  // 根据 ID 获取任务
  getTaskById(id: number): Task | undefined

  // 完成任务
  completeTask(id: number): boolean

  // 删除任务
  deleteTask(id: number): boolean

  // 按状态筛选
  filterByStatus(status: 'pending' | 'completed'): Task[]

  // 保存到文件
  private save(): void

  // 从文件加载
  private load(): void
}
```

## 技术要点

### 1. 文件操作
使用 Node.js 的 `fs` 模块读写 JSON 文件：
```typescript
import * as fs from 'fs';

// 读取文件
const data = fs.readFileSync('data.json', 'utf-8');
const tasks = JSON.parse(data);

// 写入文件
fs.writeFileSync('data.json', JSON.stringify(tasks, null, 2));
```

### 2. 命令行参数
使用 `process.argv` 获取命令行参数：
```typescript
// node todo.js add "学习 TypeScript"
// process.argv = ['node', 'todo.js', 'add', '学习 TypeScript']

const command = process.argv[2];  // 'add'
const arg = process.argv[3];      // '学习 TypeScript'
```

### 3. 日期处理
```typescript
// 创建日期
const now = new Date();

// 格式化日期
const formatted = now.toLocaleString('zh-CN');
```

## 实现步骤

### 第一步：定义接口和类框架
1. 定义 `Task` 接口
2. 创建 `TaskManager` 类
3. 实现构造函数和基本属性

### 第二步：实现核心功能
1. 实现 `addTask()` 方法
2. 实现 `getAllTasks()` 方法
3. 实现 `getTaskById()` 方法
4. 实现 `completeTask()` 方法
5. 实现 `deleteTask()` 方法

### 第三步：实现数据持久化
1. 实现 `save()` 方法（保存到 JSON）
2. 实现 `load()` 方法（从 JSON 加载）
3. 在构造函数中调用 `load()`
4. 在修改数据后调用 `save()`

### 第四步：实现命令行接口
1. 解析命令行参数
2. 根据命令调用相应方法
3. 格式化输出结果

### 第五步：测试和优化
1. 测试所有功能
2. 添加错误处理
3. 优化用户体验

## 项目文件结构

```
src/project/
├── todo.ts              # 主程序（你要完成的）
├── todo-complete.ts     # 完整实现（参考）
└── data/
    └── tasks.json       # 数据文件（自动生成）
```

## 开始实现

打开 `src/project/todo.ts` 开始实现！

提示：
1. 先实现基本功能，再添加高级特性
2. 每完成一个功能就测试一下
3. 遇到问题可以查看 `todo-complete.ts` 参考
4. 使用前四课学到的知识：接口、类、泛型、文件操作

## 运行方式

```bash
# 添加任务
npx ts-node src/project/todo.ts add "学习 TypeScript"

# 列出任务
npx ts-node src/project/todo.ts list

# 完成任务
npx ts-node src/project/todo.ts done 1

# 删除任务
npx ts-node src/project/todo.ts delete 1
```

## 扩展功能（可选）

完成基本功能后，可以尝试：
1. 添加任务优先级（高、中、低）
2. 添加任务截止日期
3. 添加任务分类/标签
4. 支持任务搜索
5. 支持任务编辑
6. 添加统计功能（完成率等）
7. 美化输出（使用颜色）

加油爸爸！💪
