/**
 * 第一课练习题 - 参考答案
 *
 * 运行：npx ts-node src/exercises/exercise01-answer.ts
 */

console.log("=== 第一课练习题 - 参考答案 ===\n");

// ============================================
// 练习1：定义学生信息
// ============================================
console.log("练习1：定义学生信息");

let student = {
  name: "李明",
  age: 20,
  scores: [85, 90, 88],
  isGraduated: false
};

console.log("✅ 练习1通过！");
console.log(`学生信息: ${student.name}, ${student.age}岁, 成绩: ${student.scores}, ${student.isGraduated ? '已毕业' : '未毕业'}`);
console.log();


// ============================================
// 练习2：计算数组平均值
// ============================================
console.log("练习2：计算数组平均值");

function calculateAverage(numbers: number[]): number {
  // 方法1：使用 for 循环
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;

  // 方法2：使用 for...of 循环（推荐）
  // let sum = 0;
  // for (let num of numbers) {
  //   sum += num;
  // }
  // return sum / numbers.length;

  // 方法3：使用 reduce（高级）
  // return numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
}

const testScores = [85, 90, 78, 92, 88];
const avg = calculateAverage(testScores);
console.log("✅ 练习2通过！");
console.log(`成绩 ${testScores} 的平均值是: ${avg}`);
console.log();


// ============================================
// 练习3：定义星期枚举
// ============================================
console.log("练习3：定义星期枚举");

enum Weekday {
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5,
  Saturday = 6,
  Sunday = 7
}

console.log("✅ 练习3通过！");
console.log(`今天是星期${Weekday.Wednesday}`);
console.log();


// ============================================
// 练习4：生成问候语
// ============================================
console.log("练习4：生成问候语");

function createGreeting(name: string, age: number): string {
  return `你好，${name}！你今年${age}岁了。`;
}

const greeting = createGreeting("张三", 25);
console.log("✅ 练习4通过！");
console.log(greeting);
console.log();


// ============================================
// 练习5：类型判断函数
// ============================================
console.log("练习5：类型判断函数");

function getType(value: number | string | boolean): string {
  // 方法1：使用 if-else
  if (typeof value === "number") {
    return `这是一个数字：${value}`;
  } else if (typeof value === "string") {
    return `这是一个字符串：${value}`;
  } else {
    return `这是一个布尔值：${value}`;
  }

  // 方法2：使用 switch（也可以）
  // switch (typeof value) {
  //   case "number":
  //     return `这是一个数字：${value}`;
  //   case "string":
  //     return `这是一个字符串：${value}`;
  //   case "boolean":
  //     return `这是一个布尔值：${value}`;
  //   default:
  //     return "";
  // }
}

console.log("✅ 练习5通过！");
console.log(getType(123));
console.log(getType("hello"));
console.log(getType(true));
console.log();


// ============================================
// 练习6：数组操作
// ============================================
console.log("练习6：数组操作");

function filterGreaterThan(numbers: number[], threshold: number): number[] {
  // 方法1：使用 for 循环
  let result: number[] = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > threshold) {
      result.push(numbers[i]);
    }
  }
  return result;

  // 方法2：使用 for...of 循环（推荐）
  // let result: number[] = [];
  // for (let num of numbers) {
  //   if (num > threshold) {
  //     result.push(num);
  //   }
  // }
  // return result;

  // 方法3：使用 filter（高级，最简洁）
  // return numbers.filter(num => num > threshold);
}

const testArray = [10, 5, 20, 15, 8, 25];
const result = filterGreaterThan(testArray, 12);
console.log("✅ 练习6通过！");
console.log(`数组 ${testArray} 中大于 12 的元素: ${result}`);
console.log();


// ============================================
// 总结
// ============================================
console.log("=".repeat(50));
console.log("🎉 恭喜！你已经掌握了 TypeScript 基础类型！");
console.log("=".repeat(50));
