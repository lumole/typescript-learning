/**
 * 第一课练习题 - TypeScript 基础类型
 *
 * 完成所有练习后，运行：npx ts-node src/exercises/exercise01.ts
 * 如果所有测试通过，就算过关！
 */

console.log("=== 第一课练习题 ===\n");

// ============================================
// 练习1：定义学生信息（10分）
// ============================================
/**
 * 要求：创建一个学生对象，包含以下属性：
 * - name: 姓名（字符串）
 * - age: 年龄（数字）
 * - scores: 三门课程的成绩（数字数组）
 * - isGraduated: 是否毕业（布尔值）
 *
 * 测试用例：
 * student.name 应该是 string 类型
 * student.age 应该是 number 类型
 * student.scores 应该是长度为 3 的 number 数组
 * student.isGraduated 应该是 boolean 类型
 */

// TODO: 在这里定义 student 对象
let student = {
  name: "张三",
  age: 25,
  scores: [7, 8, 9],
  isGraduated: false
};

console.log("练习1：", student);


// ============================================
// 练习2：计算数组平均值（15分）
// ============================================
/**
 * 要求：实现一个函数计算数字数组的平均值
 *
 * 函数签名：
 * function calculateAverage(numbers: number[]): number
 *
 * 测试用例：
 * calculateAverage([85, 90, 78, 92, 88]) 应该返回 86.6
 * calculateAverage([100, 80, 90]) 应该返回 90
 *
 * 提示：
 * 1. 遍历数组求和
 * 2. 总和除以数组长度
 */

// TODO: 在这里实现函数
function calculateAverage(numbers: number[]): number {
  let num = 0;
  for (let item of numbers) {
    num += item;
  }
  return num/numbers.length; // 修改这里
}

console.log("练习2：calculateAverage([85, 90, 78, 92, 88]) =", calculateAverage([85, 90, 78, 92, 88]));
console.log("期望结果：86.6");


// ============================================
// 练习3：定义星期枚举（10分）
// ============================================
/**
 * 要求：定义一个枚举表示星期
 *
 * 枚举名：Weekday
 * 枚举值：
 * - Monday = 1
 * - Tuesday = 2
 * - Wednesday = 3
 * - Thursday = 4
 * - Friday = 5
 * - Saturday = 6
 * - Sunday = 7
 *
 * 测试用例：
 * Weekday.Monday 应该等于 1
 * Weekday.Friday 应该等于 5
 * Weekday.Sunday 应该等于 7
 */

// TODO: 在这里定义枚举
enum Weekday {
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5,
  Saturday = 6,
  Sunday = 7
}

console.log("练习3：Weekday.Monday =", Weekday.Monday, "（期望：1）");
console.log("练习3：Weekday.Friday =", Weekday.Friday, "（期望：5）");


// ============================================
// 练习4：生成问候语（15分）
// ============================================
/**
 * 要求：实现一个函数生成问候语
 *
 * 函数签名：
 * function createGreeting(name: string, age: number): string
 *
 * 测试用例：
 * createGreeting("张三", 25) 应该返回 "你好，张三！你今年25岁了。"
 * createGreeting("李四", 30) 应该返回 "你好，李四！你今年30岁了。"
 *
 * 提示：使用模板字符串 `${变量}`
 */

// TODO: 在这里实现函数
function createGreeting(name: string, age: number): string {
  return `你好，${name}！你今年${age}岁了。`; // 修改这里
}

console.log("练习4：", createGreeting("张三", 25));
console.log("期望结果：你好，张三！你今年25岁了。");


// ============================================
// 练习5：类型判断函数（20分）
// ============================================
/**
 * 要求：实现一个函数，根据输入类型返回不同的字符串
 *
 * 函数签名：
 * function getType(value: number | string | boolean): string
 *
 * 规则：
 * - 如果是 number，返回 "这是一个数字：{value}"
 * - 如果是 string，返回 "这是一个字符串：{value}"
 * - 如果是 boolean，返回 "这是一个布尔值：{value}"
 *
 * 测试用例：
 * getType(123) 应该返回 "这是一个数字：123"
 * getType("hello") 应该返回 "这是一个字符串：hello"
 * getType(true) 应该返回 "这是一个布尔值：true"
 *
 * 提示：使用 typeof 运算符
 */

// TODO: 在这里实现函数
function getType(value: number | string | boolean): string {
  if (typeof value === "number") {
    return `这是一个数字：${value}`;
  }
  else if(typeof value === "string") {
    return `这是一个字符串：${value}`;
  }
  else if(typeof value === "boolean") {
    return `这是一个布尔值：${value}`;
  }
  return ""; // 修改这里
}

console.log("练习5：", getType(123));
console.log("期望结果：这是一个数字：123");


// ============================================
// 练习6：数组操作（30分）
// ============================================
/**
 * 要求：实现一个函数，找出数组中大于指定值的所有元素
 *
 * 函数签名：
 * function filterGreaterThan(numbers: number[], threshold: number): number[]
 *
 * 测试用例：
 * filterGreaterThan([10, 5, 20, 15, 8, 25], 12) 应该返回 [20, 15, 25]
 * filterGreaterThan([1, 5, 3, 8, 2], 3) 应该返回 [5, 8]
 *
 * 提示：
 * 1. 创建一个空数组存储结果
 * 2. 遍历输入数组
 * 3. 如果元素大于 threshold，添加到结果数组
 * 4. 返回结果数组
 */

// TODO: 在这里实现函数
function filterGreaterThan(numbers: number[], threshold: number): number[] {
  let result : number[] = [];
  for (let num of numbers) {
    if (num > threshold) {
      result.push(num);
    }
  }
  return result; // 修改这里
}

console.log("练习6：", filterGreaterThan([10, 5, 20, 15, 8, 25], 12));
console.log("期望结果：[20, 15, 25]");


// ============================================
// 总结
// ============================================
console.log("\n" + "=".repeat(50));
console.log("完成所有练习后，对比你的输出和期望结果");
console.log("如果全部正确，恭喜你完成第一课！🎉");
console.log("=".repeat(50));
