/**
 * 第二课：函数与接口
 *
 * 运行方式：npx ts-node src/lessons/lesson02.ts
 */

console.log("=== 第二课：函数与接口 ===\n");

// ============================================
// 1. 函数的多种写法
// ============================================
console.log("=== 1. 函数的多种写法 ===");

// 普通函数声明
function add(a: number, b: number): number {
  return a + b;
}

// 函数表达式
const subtract = function(a: number, b: number): number {
  return a - b;
};

// 箭头函数
const multiply = (a: number, b: number): number => {
  return a * b;
};

// 箭头函数简写
const divide = (a: number, b: number): number => a / b;

console.log("5 + 3 =", add(5, 3));
console.log("5 - 3 =", subtract(5, 3));
console.log("5 * 3 =", multiply(5, 3));
console.log("6 / 3 =", divide(6, 3));


// ============================================
// 2. 可选参数
// ============================================
console.log("\n=== 2. 可选参数 ===");

function greet(name: string, title?: string): string {
  if (title) {
    return `你好，${title} ${name}`;
  }
  return `你好，${name}`;
}

console.log(greet("张三"));
console.log(greet("张三", "教授"));


// ============================================
// 3. 默认参数
// ============================================
console.log("\n=== 3. 默认参数 ===");

function createUser(name: string, age: number = 18, country: string = "中国"): string {
  return `${name}, ${age}岁, 来自${country}`;
}

console.log(createUser("李四"));
console.log(createUser("王五", 25));
console.log(createUser("赵六", 30, "美国"));


// ============================================
// 4. 剩余参数
// ============================================
console.log("\n=== 4. 剩余参数 ===");

function sum(...numbers: number[]): number {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

console.log("sum(1, 2, 3) =", sum(1, 2, 3));
console.log("sum(1, 2, 3, 4, 5) =", sum(1, 2, 3, 4, 5));
console.log("sum(10, 20) =", sum(10, 20));


// ============================================
// 5. 接口定义对象结构
// ============================================
console.log("\n=== 5. 接口定义对象结构 ===");

interface Person {
  name: string;
  age: number;
  email: string;
}

let user: Person = {
  name: "张三",
  age: 25,
  email: "zhangsan@example.com"
};

console.log("用户信息:", user);


// ============================================
// 6. 可选属性
// ============================================
console.log("\n=== 6. 可选属性 ===");

interface Book {
  title: string;
  author: string;
  isbn?: string;
  publishYear?: number;
}

let book1: Book = {
  title: "TypeScript 入门",
  author: "张三"
};

let book2: Book = {
  title: "JavaScript 高级",
  author: "李四",
  isbn: "978-1234567890",
  publishYear: 2023
};

console.log("书籍1:", book1);
console.log("书籍2:", book2);


// ============================================
// 7. 只读属性
// ============================================
console.log("\n=== 7. 只读属性 ===");

interface Config {
  readonly apiUrl: string;
  readonly timeout: number;
  retries?: number;
}

let config: Config = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  retries: 3
};

console.log("配置:", config);
// config.apiUrl = "xxx"; // ❌ 错误：不能修改只读属性


// ============================================
// 8. 接口继承
// ============================================
console.log("\n=== 8. 接口继承 ===");

interface Animal {
  name: string;
  age: number;
}

interface Dog extends Animal {
  breed: string;
  bark(): void;
}

let myDog: Dog = {
  name: "旺财",
  age: 3,
  breed: "金毛",
  bark() {
    console.log("汪汪汪！");
  }
};

console.log("狗狗信息:", { name: myDog.name, age: myDog.age, breed: myDog.breed });
myDog.bark();


// ============================================
// 9. 函数类型接口
// ============================================
console.log("\n=== 9. 函数类型接口 ===");

interface MathOperation {
  (a: number, b: number): number;
}

let addOp: MathOperation = (x, y) => x + y;
let subtractOp: MathOperation = (x, y) => x - y;
let multiplyOp: MathOperation = (x, y) => x * y;

console.log("addOp(10, 5) =", addOp(10, 5));
console.log("subtractOp(10, 5) =", subtractOp(10, 5));
console.log("multiplyOp(10, 5) =", multiplyOp(10, 5));


// ============================================
// 10. 实战示例：用户管理
// ============================================
console.log("\n=== 10. 实战示例：用户管理 ===");

interface User {
  id: number;
  username: string;
  email: string;
  isActive?: boolean;
}

function createNewUser(username: string, email: string): User {
  return {
    id: Date.now(),
    username,
    email,
    isActive: true
  };
}

function getUserInfo(user: User): string {
  const status = user.isActive ? "活跃" : "未激活";
  return `用户：${user.username}，邮箱：${user.email}，状态：${status}`;
}

let newUser = createNewUser("zhangsan", "zhangsan@example.com");
console.log(getUserInfo(newUser));


// ============================================
// 11. 实战示例：商品管理
// ============================================
console.log("\n=== 11. 实战示例：商品管理 ===");

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

let products: Product[] = [
  { id: 1, name: "笔记本电脑", price: 5999, stock: 10 },
  { id: 2, name: "鼠标", price: 99, stock: 50 },
  { id: 3, name: "键盘", price: 299, stock: 30 }
];

function calculateTotal(products: Product[]): number {
  let total = 0;
  for (let product of products) {
    total += product.price * product.stock;
  }
  return total;
}

function findExpensiveProducts(products: Product[], minPrice: number): Product[] {
  let result: Product[] = [];
  for (let product of products) {
    if (product.price >= minPrice) {
      result.push(product);
    }
  }
  return result;
}

console.log("商品列表:", products);
console.log("总价值:", calculateTotal(products));
console.log("价格 >= 200 的商品:", findExpensiveProducts(products, 200));


console.log("\n=== 第二课完成！===");
