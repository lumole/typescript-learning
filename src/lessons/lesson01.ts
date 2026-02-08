/**
 * 第一课：TypeScript 基础类型
 *
 * 学习目标：
 * 1. 理解 TypeScript 的类型系统
 * 2. 掌握基本类型的使用
 * 3. 学会变量声明和类型注解
 */

// ============================================
// 1. 变量声明：let vs const
// ============================================

// let：可以重新赋值（类似 Java 普通变量）
let age: number = 25;
age = 26; // ✅ 可以修改

// const：不能重新赋值（类似 Java final）
const PI: number = 3.14159;
// PI = 3.14; // ❌ 错误：不能修改常量

console.log("=== 1. 变量声明 ===");
console.log("年龄:", age);
console.log("圆周率:", PI);


// ============================================
// 2. 基本类型
// ============================================

console.log("\n=== 2. 基本类型 ===");

// 数字类型
let decimal: number = 100;
let hex: number = 0xff;        // 十六进制 255
let binary: number = 0b1010;   // 二进制 10
console.log("十进制:", decimal);
console.log("十六进制:", hex);
console.log("二进制:", binary);

// 字符串类型
let firstName: string = "张";
let lastName: string = "三";
let fullName: string = `${firstName}${lastName}`; // 模板字符串
console.log("全名:", fullName);

// 布尔类型
let isStudent: boolean = true;
let hasJob: boolean = false;
console.log("是学生:", isStudent);
console.log("有工作:", hasJob);


// ============================================
// 3. 数组
// ============================================

console.log("\n=== 3. 数组 ===");

// 数字数组
let scores: number[] = [85, 90, 78, 92];
console.log("成绩:", scores);
console.log("第一门成绩:", scores[0]);

// 字符串数组
let fruits: string[] = ["苹果", "香蕉", "橙子"];
console.log("水果:", fruits);

// 泛型数组写法（和上面等价）
let colors: Array<string> = ["红色", "绿色", "蓝色"];
console.log("颜色:", colors);


// ============================================
// 4. 元组 (Tuple)
// ============================================

console.log("\n=== 4. 元组 ===");

// 元组：固定长度和类型的数组
let person: [string, number, boolean] = ["李四", 30, true];
console.log("姓名:", person[0]);
console.log("年龄:", person[1]);
console.log("已婚:", person[2]);

// 解构赋值（类似 Python）
let [name, personAge, isMarried] = person;
console.log(`${name}今年${personAge}岁，${isMarried ? "已婚" : "未婚"}`);


// ============================================
// 5. 枚举 (Enum)
// ============================================

console.log("\n=== 5. 枚举 ===");

// 定义枚举（类似 Java enum）
enum Direction {
  Up,      // 0
  Down,    // 1
  Left,    // 2
  Right    // 3
}

let playerDirection: Direction = Direction.Up;
console.log("玩家方向:", playerDirection); // 输出：0

// 自定义枚举值
enum HttpStatus {
  OK = 200,
  NotFound = 404,
  ServerError = 500
}

let responseStatus: HttpStatus = HttpStatus.OK;
console.log("响应状态:", responseStatus); // 输出：200

// 字符串枚举
enum LogLevel {
  ERROR = "ERROR",
  WARN = "WARN",
  INFO = "INFO",
  DEBUG = "DEBUG"
}

let currentLogLevel: LogLevel = LogLevel.INFO;
console.log("日志级别:", currentLogLevel); // 输出：INFO


// ============================================
// 6. 函数类型注解
// ============================================

console.log("\n=== 6. 函数 ===");

// 函数参数和返回值类型注解
function add(a: number, b: number): number {
  return a + b;
}

console.log("5 + 3 =", add(5, 3));

// 无返回值函数
function greet(name: string): void {
  console.log(`你好，${name}！`);
}

greet("王五");

// 箭头函数（类似 Java Lambda）
const multiply = (a: number, b: number): number => {
  return a * b;
};

console.log("4 * 6 =", multiply(4, 6));

// 简写形式
const divide = (a: number, b: number): number => a / b;
console.log("10 / 2 =", divide(10, 2));


// ============================================
// 7. 联合类型 (Union Types)
// ============================================

console.log("\n=== 7. 联合类型 ===");

// 变量可以是多种类型之一
let id: number | string;
id = 123;           // ✅ 可以是数字
console.log("ID:", id);
id = "ABC123";      // ✅ 也可以是字符串
console.log("ID:", id);

// 函数参数使用联合类型
function printId(id: number | string): void {
  console.log("你的 ID 是:", id);
}

printId(456);
printId("XYZ789");


// ============================================
// 8. 类型别名 (Type Alias)
// ============================================

console.log("\n=== 8. 类型别名 ===");

// 定义类型别名（类似 Java typedef）
type ID = number | string;
type Point = {
  x: number;
  y: number;
};

let userId: ID = 100;
let productId: ID = "PROD-001";

let point: Point = { x: 10, y: 20 };
console.log("坐标点:", point);


// ============================================
// 练习题
// ============================================

console.log("\n=== 练习题 ===");

/**
 * 练习1：定义一个学生对象
 * 要求：
 * - 姓名（字符串）
 * - 年龄（数字）
 * - 成绩数组（数字数组）
 * - 是否毕业（布尔值）
 */

// TODO: 在这里完成练习1
// let student = ...


/**
 * 练习2：创建一个函数计算数组平均值
 * 函数名：calculateAverage
 * 参数：numbers (number[])
 * 返回值：number
 */

// TODO: 在这里完成练习2
// function calculateAverage(numbers: number[]): number {
//   ...
// }


/**
 * 练习3：定义一个枚举表示星期
 * 枚举名：Weekday
 * 值：Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday
 */

// TODO: 在这里完成练习3
// enum Weekday {
//   ...
// }


/**
 * 练习4：创建一个函数，接受姓名和年龄，返回问候语
 * 函数名：createGreeting
 * 参数：name (string), age (number)
 * 返回值：string
 * 示例：createGreeting("张三", 25) => "你好，张三！你今年25岁了。"
 */

// TODO: 在这里完成练习4
// function createGreeting(name: string, age: number): string {
//   ...
// }


console.log("\n完成练习后，运行 npm run dev 查看结果！");
