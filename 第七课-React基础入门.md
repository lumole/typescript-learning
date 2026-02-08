# 第七课：React 基础入门

## 1. 什么是 React？

### 1.1 基本概念

**React** 是一个用于构建用户界面的 JavaScript 库。

**核心特点**：
- **组件化**：把 UI 拆分成独立、可复用的组件
- **声明式**：描述 UI 应该是什么样，React 负责更新
- **虚拟 DOM**：高效更新页面

**对比传统方式**：

```javascript
// 传统方式（命令式）
const button = document.createElement('button');
button.textContent = '点击我';
button.onclick = () => alert('Hello');
document.body.appendChild(button);

// React 方式（声明式）
function App() {
  return <button onClick={() => alert('Hello')}>点击我</button>;
}
```

### 1.2 为什么学 React？

- ✅ **最流行**：国内外使用最广泛的前端框架
- ✅ **好找工作**：招聘需求最多
- ✅ **生态丰富**：各种库和工具
- ✅ **易于学习**：概念简单，上手快

---

## 2. JSX 语法

### 2.1 什么是 JSX？

JSX = JavaScript + XML，在 JS 中写 HTML。

```tsx
// JSX 代码
const element = <h1>Hello, React!</h1>;

// 编译后的 JS 代码
const element = React.createElement('h1', null, 'Hello, React!');
```

### 2.2 JSX 基本语法

**1. 嵌入表达式**

```tsx
const name = "张三";
const element = <h1>你好，{name}！</h1>;

const age = 25;
const element = <p>我今年 {age} 岁</p>;

const result = <p>1 + 1 = {1 + 1}</p>;
```

**2. 属性**

```tsx
// HTML 属性用驼峰命名
<div className="container">  {/* 不是 class */}
<label htmlFor="name">      {/* 不是 for */}
<button onClick={handleClick}>  {/* 不是 onclick */}
```

**3. 子元素**

```tsx
const element = (
  <div>
    <h1>标题</h1>
    <p>段落</p>
  </div>
);
```

**4. 条件渲染**

```tsx
// 使用三元运算符
const element = (
  <div>
    {isLoggedIn ? <p>欢迎回来</p> : <p>请登录</p>}
  </div>
);

// 使用 && 运算符
const element = (
  <div>
    {hasError && <p>发生错误</p>}
  </div>
);
```

**5. 列表渲染**

```tsx
const numbers = [1, 2, 3, 4, 5];
const listItems = numbers.map(num => (
  <li key={num}>{num}</li>
));

const element = <ul>{listItems}</ul>;
```

---

## 3. 组件

### 3.1 函数组件

React 组件就是返回 JSX 的函数。

```tsx
// 简单组件
function Welcome() {
  return <h1>欢迎使用 React</h1>;
}

// 使用组件
function App() {
  return (
    <div>
      <Welcome />
    </div>
  );
}
```

### 3.2 组件传参（Props）

Props 是父组件传给子组件的数据。

```tsx
// 定义组件，接收 props
function Welcome(props: { name: string }) {
  return <h1>你好，{props.name}！</h1>;
}

// 使用组件，传递 props
function App() {
  return (
    <div>
      <Welcome name="张三" />
      <Welcome name="李四" />
    </div>
  );
}
```

**TypeScript 类型定义**：

```tsx
// 定义 Props 接口
interface WelcomeProps {
  name: string;
  age?: number;  // 可选属性
}

function Welcome({ name, age }: WelcomeProps) {
  return (
    <div>
      <h1>你好，{name}！</h1>
      {age && <p>你今年 {age} 岁</p>}
    </div>
  );
}
```

### 3.3 组件组合

```tsx
function Header() {
  return <header><h1>我的网站</h1></header>;
}

function Content() {
  return <main><p>这是内容</p></main>;
}

function Footer() {
  return <footer><p>版权所有</p></footer>;
}

function App() {
  return (
    <div>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}
```

---

## 4. State（状态）

### 4.1 什么是 State？

State 是组件内部的数据，可以改变。

**对比 Props**：
- **Props**：父组件传入，不可修改（只读）
- **State**：组件自己的数据，可以修改

### 4.2 useState Hook

```tsx
import { useState } from 'react';

function Counter() {
  // 声明状态：[状态值, 更新函数] = useState(初始值)
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>当前计数：{count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
    </div>
  );
}
```

**TypeScript 类型**：

```tsx
// 数字类型
const [count, setCount] = useState<number>(0);

// 字符串类型
const [name, setName] = useState<string>('');

// 布尔类型
const [isOpen, setIsOpen] = useState<boolean>(false);

// 对象类型
interface User {
  name: string;
  age: number;
}
const [user, setUser] = useState<User>({ name: '张三', age: 25 });

// 数组类型
const [items, setItems] = useState<string[]>([]);
```

### 4.3 更新 State

```tsx
function Example() {
  const [count, setCount] = useState(0);

  // ✅ 正确：使用 setCount 更新
  const increment = () => {
    setCount(count + 1);
  };

  // ❌ 错误：直接修改 state
  const wrong = () => {
    count = count + 1;  // 不会触发重新渲染！
  };

  return <button onClick={increment}>点击</button>;
}
```

### 4.4 多个 State

```tsx
function Form() {
  const [name, setName] = useState('');
  const [age, setAge] = useState(0);
  const [email, setEmail] = useState('');

  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} />
      <input value={age} onChange={e => setAge(Number(e.target.value))} />
      <input value={email} onChange={e => setEmail(e.target.value)} />
    </div>
  );
}
```

---

## 5. 事件处理

### 5.1 基本事件

```tsx
function Button() {
  const handleClick = () => {
    alert('按钮被点击了');
  };

  return <button onClick={handleClick}>点击我</button>;
}
```

### 5.2 事件对象

```tsx
function Input() {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('输入的值:', e.target.value);
  };

  return <input onChange={handleChange} />;
}
```

### 5.3 常用事件

```tsx
function Events() {
  return (
    <div>
      {/* 点击事件 */}
      <button onClick={() => console.log('点击')}>点击</button>

      {/* 输入事件 */}
      <input onChange={e => console.log(e.target.value)} />

      {/* 提交事件 */}
      <form onSubmit={e => { e.preventDefault(); console.log('提交'); }}>
        <button type="submit">提交</button>
      </form>

      {/* 鼠标事件 */}
      <div
        onMouseEnter={() => console.log('鼠标进入')}
        onMouseLeave={() => console.log('鼠标离开')}
      >
        悬停我
      </div>
    </div>
  );
}
```

---

## 6. useEffect Hook

### 6.1 什么是 useEffect？

useEffect 用于处理副作用（side effects）：
- 数据获取（API 调用）
- 订阅
- 手动修改 DOM
- 定时器

### 6.2 基本用法

```tsx
import { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  // 组件挂载和更新时执行
  useEffect(() => {
    console.log('组件渲染了');
    document.title = `点击了 ${count} 次`;
  });

  return <button onClick={() => setCount(count + 1)}>点击</button>;
}
```

### 6.3 依赖数组

```tsx
function Example() {
  const [count, setCount] = useState(0);

  // 只在组件挂载时执行一次
  useEffect(() => {
    console.log('组件挂载了');
  }, []);  // 空数组

  // 只在 count 变化时执行
  useEffect(() => {
    console.log('count 变化了:', count);
  }, [count]);  // 依赖 count

  return <button onClick={() => setCount(count + 1)}>点击</button>;
}
```

### 6.4 清理函数

```tsx
function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // 设置定时器
    const timer = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // 清理函数：组件卸载时执行
    return () => {
      clearInterval(timer);
    };
  }, []);

  return <p>已经过了 {seconds} 秒</p>;
}
```

### 6.5 获取数据

```tsx
import { useState, useEffect } from 'react';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 获取数据
    async function fetchTasks() {
      try {
        const response = await fetch('http://localhost:3000/api/tasks');
        const data = await response.json();
        setTasks(data.data);
      } catch (error) {
        console.error('获取失败:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);  // 只在挂载时执行

  if (loading) return <p>加载中...</p>;

  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
  );
}
```

---

## 7. 实战示例：Todo 应用

### 7.1 完整示例

```tsx
import { useState } from 'react';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState('');

  // 添加任务
  const addTask = () => {
    if (input.trim() === '') return;

    const newTask: Task = {
      id: Date.now(),
      title: input,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInput('');
  };

  // 切换完成状态
  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // 删除任务
  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div>
      <h1>Todo 应用</h1>

      {/* 添加任务 */}
      <div>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && addTask()}
          placeholder="输入任务..."
        />
        <button onClick={addTask}>添加</button>
      </div>

      {/* 任务列表 */}
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              {task.title}
            </span>
            <button onClick={() => deleteTask(task.id)}>删除</button>
          </li>
        ))}
      </ul>

      {/* 统计 */}
      <p>
        总计：{tasks.length} |
        已完成：{tasks.filter(t => t.completed).length} |
        未完成：{tasks.filter(t => !t.completed).length}
      </p>
    </div>
  );
}

export default TodoApp;
```

---

## 8. React 核心概念总结

### 8.1 组件

```tsx
// 函数组件
function MyComponent(props: { name: string }) {
  return <h1>Hello, {props.name}</h1>;
}
```

### 8.2 Props（属性）

```tsx
// 父组件传递数据给子组件
<MyComponent name="张三" />
```

### 8.3 State（状态）

```tsx
// 组件内部的数据
const [count, setCount] = useState(0);
```

### 8.4 事件处理

```tsx
// 处理用户交互
<button onClick={handleClick}>点击</button>
```

### 8.5 useEffect

```tsx
// 处理副作用（数据获取、订阅等）
useEffect(() => {
  // 副作用代码
}, [依赖]);
```

---

## 9. 常见错误

### 9.1 忘记 key

```tsx
// ❌ 错误：列表没有 key
{tasks.map(task => <li>{task.title}</li>)}

// ✅ 正确：添加 key
{tasks.map(task => <li key={task.id}>{task.title}</li>)}
```

### 9.2 直接修改 State

```tsx
// ❌ 错误：直接修改
tasks.push(newTask);
setTasks(tasks);

// ✅ 正确：创建新数组
setTasks([...tasks, newTask]);
```

### 9.3 useEffect 依赖

```tsx
// ❌ 错误：缺少依赖
useEffect(() => {
  console.log(count);
}, []);  // count 变化时不会执行

// ✅ 正确：添加依赖
useEffect(() => {
  console.log(count);
}, [count]);
```

---

## 10. 学习路线

### 10.1 已学内容

- ✅ JSX 语法
- ✅ 组件和 Props
- ✅ State 和 useState
- ✅ 事件处理
- ✅ useEffect

### 10.2 进阶内容（可选）

- useContext（全局状态）
- useReducer（复杂状态管理）
- 自定义 Hooks
- React Router（路由）
- Redux（状态管理库）

---

## 11. 总结

### 11.1 React 核心思想

- **组件化**：把 UI 拆分成组件
- **声明式**：描述 UI 应该是什么样
- **单向数据流**：数据从父组件流向子组件

### 11.2 必须掌握的概念

- ✅ JSX 语法
- ✅ 函数组件
- ✅ Props 传递数据
- ✅ useState 管理状态
- ✅ 事件处理
- ✅ useEffect 处理副作用

### 11.3 下一步

学完 React 基础后，你就可以：
- ✅ 构建交互式 UI
- ✅ 实现全栈 Todo 项目的前端
- ✅ 理解现代前端开发

---

## 12. 实战练习

现在回到 `fullstack-todo` 项目，实现前端部分！

你已经具备了所有必要的知识：
- ✅ TypeScript 基础
- ✅ 异步编程
- ✅ HTTP 和 API
- ✅ React 基础

**开始实现全栈项目吧！** 🚀
