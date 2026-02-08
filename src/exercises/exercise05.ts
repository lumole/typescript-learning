/**
 * 第五课练习题 - 异步编程
 *
 * 完成所有练习后，运行：npx ts-node src/exercises/exercise05.ts
 * 对比你的输出和期望结果，如果全部正确就过关！
 */

console.log("=== 第五课练习题 ===\n");

// ============================================
// 练习1：创建 Promise（15分）
// ============================================
/**
 * 要求：实现一个函数，返回 Promise
 *
 * 函数签名：
 * function wait(ms: number): Promise<string>
 *
 * 功能：
 * - 等待指定的毫秒数
 * - 返回 Promise，resolve 值为 "等待了 {ms} 毫秒"
 *
 * 测试用例：
 * wait(1000) 应该在 1 秒后返回 "等待了 1000 毫秒"
 *
 * 提示：使用 setTimeout 和 Promise
 */

// TODO: 在这里实现函数
function wait(ms: number): Promise<string> {
  return Promise.resolve(""); // 修改这里
}

console.log("练习1：开始等待...");
wait(1000).then(result => {
  console.log("练习1：", result);
  console.log("期望结果：等待了 1000 毫秒\n");
});


// ============================================
// 练习2：Promise 链式调用（20分）
// ============================================
/**
 * 要求：实现两个函数，模拟获取用户和文章
 *
 * 函数1：fetchUser(id: number): Promise<{ id: number; name: string }>
 * - 延迟 500ms
 * - 返回用户对象 { id, name: `用户${id}` }
 *
 * 函数2：fetchUserPosts(userId: number): Promise<string[]>
 * - 延迟 500ms
 * - 返回文章数组 [`文章1`, `文章2`, `文章3`]
 *
 * 测试用例：
 * 先获取用户，再获取该用户的文章
 */

// TODO: 在这里实现函数
function fetchUser(id: number): Promise<{ id: number; name: string }> {
  return Promise.resolve({ id: 0, name: "" }); // 修改这里
}

function fetchUserPosts(userId: number): Promise<string[]> {
  return Promise.resolve([]); // 修改这里
}

console.log("练习2：开始获取数据...");
fetchUser(1)
  .then(user => {
    console.log("练习2：用户 =", user);
    console.log("期望结果：{ id: 1, name: '用户1' }");
    return fetchUserPosts(user.id);
  })
  .then(posts => {
    console.log("练习2：文章 =", posts);
    console.log("期望结果：['文章1', '文章2', '文章3']\n");
  });


// ============================================
// 练习3：async/await（20分）
// ============================================
/**
 * 要求：使用 async/await 重写练习2
 *
 * 函数签名：
 * async function getUserWithPosts(userId: number): Promise<{ user: any; posts: string[] }>
 *
 * 功能：
 * - 使用 await 获取用户
 * - 使用 await 获取文章
 * - 返回包含用户和文章的对象
 * - 使用 try...catch 处理错误
 */

// TODO: 在这里实现函数
async function getUserWithPosts(userId: number): Promise<{ user: any; posts: string[] }> {
  return { user: {}, posts: [] }; // 修改这里
}

setTimeout(() => {
  console.log("练习3：开始获取数据...");
  getUserWithPosts(2).then(data => {
    console.log("练习3：结果 =", data);
    console.log("期望结果：{ user: { id: 2, name: '用户2' }, posts: ['文章1', '文章2', '文章3'] }\n");
  });
}, 2000);


// ============================================
// 练习4：Promise.all 并行处理（25分）
// ============================================
/**
 * 要求：实现一个函数，并行获取多个用户
 *
 * 函数签名：
 * async function getMultipleUsers(ids: number[]): Promise<Array<{ id: number; name: string }>>
 *
 * 功能：
 * - 使用 Promise.all 并行获取所有用户
 * - 返回用户数组
 *
 * 测试用例：
 * getMultipleUsers([1, 2, 3]) 应该返回 3 个用户
 *
 * 提示：
 * - 使用 ids.map() 创建 Promise 数组
 * - 使用 Promise.all() 等待所有 Promise 完成
 */

// TODO: 在这里实现函数
async function getMultipleUsers(ids: number[]): Promise<Array<{ id: number; name: string }>> {
  return []; // 修改这里
}

setTimeout(() => {
  console.log("练习4：开始并行获取用户...");
  getMultipleUsers([1, 2, 3]).then(users => {
    console.log("练习4：用户列表 =", users);
    console.log("期望结果：[{ id: 1, name: '用户1' }, { id: 2, name: '用户2' }, { id: 3, name: '用户3' }]\n");
  });
}, 3000);


// ============================================
// 练习5：错误处理（20分）
// ============================================
/**
 * 要求：实现一个函数，处理可能失败的异步操作
 *
 * 函数签名：
 * async function safeGetUser(id: number): Promise<{ id: number; name: string } | null>
 *
 * 功能：
 * - 如果 id > 0，调用 fetchUser(id) 返回用户
 * - 如果 id <= 0，返回 null
 * - 使用 try...catch 捕获错误，返回 null
 *
 * 测试用例：
 * safeGetUser(1) 应该返回用户对象
 * safeGetUser(-1) 应该返回 null
 */

// TODO: 在这里实现函数
async function safeGetUser(id: number): Promise<{ id: number; name: string } | null> {
  return null; // 修改这里
}

setTimeout(() => {
  console.log("练习5：测试正常情况...");
  safeGetUser(1).then(user => {
    console.log("练习5：用户 =", user);
    console.log("期望结果：{ id: 1, name: '用户1' }");
  });

  console.log("练习5：测试错误情况...");
  safeGetUser(-1).then(user => {
    console.log("练习5：用户 =", user);
    console.log("期望结果：null\n");
  });
}, 4000);


// ============================================
// 总结
// ============================================
setTimeout(() => {
  console.log("=".repeat(50));
  console.log("完成所有练习后，对比你的输出和期望结果");
  console.log("如果全部正确，恭喜你完成第五课！🎉");
  console.log("=".repeat(50));
}, 5000);
