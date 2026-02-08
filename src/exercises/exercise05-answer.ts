/**
 * 第五课练习题 - 参考答案
 *
 * 运行：npx ts-node src/exercises/exercise05-answer.ts
 */

console.log("=== 第五课练习题 - 参考答案 ===\n");

// ============================================
// 练习1：创建 Promise
// ============================================
console.log("练习1：创建 Promise");

function wait(ms: number): Promise<string> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(`等待了 ${ms} 毫秒`);
    }, ms);
  });
}

console.log("开始等待...");
wait(1000).then(result => {
  console.log(result);
  console.log();
});


// ============================================
// 练习2：Promise 链式调用
// ============================================
console.log("练习2：Promise 链式调用");

function fetchUser(id: number): Promise<{ id: number; name: string }> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ id, name: `用户${id}` });
    }, 500);
  });
}

function fetchUserPosts(userId: number): Promise<string[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(['文章1', '文章2', '文章3']);
    }, 500);
  });
}

console.log("开始获取数据...");
fetchUser(1)
  .then(user => {
    console.log("用户:", user);
    return fetchUserPosts(user.id);
  })
  .then(posts => {
    console.log("文章:", posts);
    console.log();
  });


// ============================================
// 练习3：async/await
// ============================================
console.log("练习3：async/await");

async function getUserWithPosts(userId: number): Promise<{ user: any; posts: string[] }> {
  try {
    const user = await fetchUser(userId);
    const posts = await fetchUserPosts(user.id);
    return { user, posts };
  } catch (error) {
    console.error("获取失败:", error);
    return { user: null, posts: [] };
  }
}

setTimeout(() => {
  console.log("开始获取数据...");
  getUserWithPosts(2).then(data => {
    console.log("结果:", data);
    console.log();
  });
}, 2000);


// ============================================
// 练习4：Promise.all 并行处理
// ============================================
console.log("练习4：Promise.all 并行处理");

async function getMultipleUsers(ids: number[]): Promise<Array<{ id: number; name: string }>> {
  const promises = ids.map(id => fetchUser(id));
  return Promise.all(promises);
}

setTimeout(() => {
  console.log("开始并行获取用户...");
  getMultipleUsers([1, 2, 3]).then(users => {
    console.log("用户列表:", users);
    console.log();
  });
}, 3000);


// ============================================
// 练习5：错误处理
// ============================================
console.log("练习5：错误处理");

async function safeGetUser(id: number): Promise<{ id: number; name: string } | null> {
  try {
    if (id <= 0) {
      return null;
    }
    return await fetchUser(id);
  } catch (error) {
    console.error("获取用户失败:", error);
    return null;
  }
}

setTimeout(() => {
  console.log("测试正常情况...");
  safeGetUser(1).then(user => {
    console.log("用户:", user);
  });

  console.log("测试错误情况...");
  safeGetUser(-1).then(user => {
    console.log("用户:", user);
  });
  console.log();
}, 4000);


// ============================================
// 总结
// ============================================
setTimeout(() => {
  console.log("=".repeat(50));
  console.log("🎉 恭喜！你已经掌握了异步编程！");
  console.log("=".repeat(50));
}, 5000);
