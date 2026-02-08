/**
 * 第五课：异步编程（Promise/async-await）
 *
 * 运行方式：npx ts-node src/lessons/lesson05.ts
 */

console.log("=== 第五课：异步编程 ===\n");

// ============================================
// 1. 同步 vs 异步
// ============================================
console.log("=== 1. 同步 vs 异步 ===");

// 同步代码
console.log("同步：第一步");
console.log("同步：第二步");
console.log("同步：第三步");

// 异步代码
console.log("\n异步：开始");
setTimeout(() => {
  console.log("异步：2秒后执行");
}, 2000);
console.log("异步：继续执行（不等待）");


// ============================================
// 2. 回调函数
// ============================================
console.log("\n=== 2. 回调函数 ===");

function fetchData(callback: (data: string) => void) {
  setTimeout(() => {
    callback("数据加载完成");
  }, 1000);
}

fetchData((data) => {
  console.log("回调函数收到:", data);
});


// ============================================
// 3. Promise 基础
// ============================================
console.log("\n=== 3. Promise 基础 ===");

// 创建 Promise
const promise = new Promise<string>((resolve, reject) => {
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve("Promise 成功！");
    } else {
      reject("Promise 失败！");
    }
  }, 1000);
});

// 使用 Promise
promise
  .then((result) => {
    console.log("成功:", result);
  })
  .catch((error) => {
    console.error("失败:", error);
  });


// ============================================
// 4. Promise 函数
// ============================================
console.log("\n=== 4. Promise 函数 ===");

function getUserInfo(userId: number): Promise<{ id: number; name: string }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, name: `用户${userId}` });
      } else {
        reject("无效的用户ID");
      }
    }, 1000);
  });
}

getUserInfo(1)
  .then(user => {
    console.log("获取用户成功:", user);
  })
  .catch(error => {
    console.error("获取用户失败:", error);
  });


// ============================================
// 5. Promise 链式调用
// ============================================
console.log("\n=== 5. Promise 链式调用 ===");

function getUser(id: number): Promise<{ id: number; name: string }> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ id, name: `用户${id}` });
    }, 500);
  });
}

function getUserPosts(userId: number): Promise<string[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([`文章1`, `文章2`]);
    }, 500);
  });
}

getUser(1)
  .then(user => {
    console.log("1. 获取用户:", user);
    return getUserPosts(user.id);
  })
  .then(posts => {
    console.log("2. 获取文章:", posts);
  })
  .catch(error => {
    console.error("错误:", error);
  });


// ============================================
// 6. async/await 基础
// ============================================
console.log("\n=== 6. async/await 基础 ===");

async function fetchUserData() {
  try {
    console.log("开始获取用户数据...");
    const user = await getUser(2);
    console.log("用户数据:", user);

    const posts = await getUserPosts(user.id);
    console.log("用户文章:", posts);

    return { user, posts };
  } catch (error) {
    console.error("获取失败:", error);
    return null;
  }
}

// 调用 async 函数
fetchUserData().then(data => {
  console.log("最终结果:", data);
});


// ============================================
// 7. 并行执行
// ============================================
console.log("\n=== 7. 并行执行 ===");

// 串行执行（慢）
async function serialExecution() {
  console.log("串行执行开始...");
  const start = Date.now();

  const user1 = await getUser(1);  // 等待 500ms
  const user2 = await getUser(2);  // 再等待 500ms

  const time = Date.now() - start;
  console.log(`串行执行完成，耗时: ${time}ms`);
  return [user1, user2];
}

// 并行执行（快）
async function parallelExecution() {
  console.log("并行执行开始...");
  const start = Date.now();

  const [user1, user2] = await Promise.all([
    getUser(1),
    getUser(2)
  ]);

  const time = Date.now() - start;
  console.log(`并行执行完成，耗时: ${time}ms`);
  return [user1, user2];
}

// 测试
setTimeout(() => {
  serialExecution();
}, 3000);

setTimeout(() => {
  parallelExecution();
}, 5000);


// ============================================
// 8. Promise.all
// ============================================
console.log("\n=== 8. Promise.all ===");

async function getAllUsers() {
  const userIds = [1, 2, 3];
  const promises = userIds.map(id => getUser(id));

  const users = await Promise.all(promises);
  console.log("所有用户:", users);
  return users;
}

setTimeout(() => {
  getAllUsers();
}, 7000);


// ============================================
// 9. Promise.race
// ============================================
console.log("\n=== 9. Promise.race ===");

function delay(ms: number, value: string): Promise<string> {
  return new Promise(resolve => {
    setTimeout(() => resolve(value), ms);
  });
}

async function raceExample() {
  const result = await Promise.race([
    delay(1000, "慢"),
    delay(500, "快"),
    delay(2000, "很慢")
  ]);
  console.log("最快的结果:", result);
}

setTimeout(() => {
  raceExample();
}, 8000);


// ============================================
// 10. 错误处理
// ============================================
console.log("\n=== 10. 错误处理 ===");

async function errorHandling() {
  try {
    const user = await getUserInfo(-1);  // 无效ID，会失败
    console.log(user);
  } catch (error) {
    console.error("捕获到错误:", error);
  }
}

setTimeout(() => {
  errorHandling();
}, 9000);


// ============================================
// 11. 实战示例：模拟 API 调用
// ============================================
console.log("\n=== 11. 实战示例：模拟 API 调用 ===");

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

// 模拟获取任务列表
function fetchTasks(): Promise<Task[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "学习 TypeScript", completed: false },
        { id: 2, title: "学习 React", completed: false },
        { id: 3, title: "做项目", completed: false }
      ]);
    }, 1000);
  });
}

// 模拟创建任务
function createTask(title: string): Promise<Task> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        id: Date.now(),
        title,
        completed: false
      });
    }, 500);
  });
}

// 使用
async function taskExample() {
  console.log("获取任务列表...");
  const tasks = await fetchTasks();
  console.log("任务列表:", tasks);

  console.log("创建新任务...");
  const newTask = await createTask("写代码");
  console.log("新任务:", newTask);
}

setTimeout(() => {
  taskExample();
}, 10000);


console.log("\n提示：某些输出会延迟出现，因为是异步的！");
console.log("等待 12 秒查看所有输出...\n");
