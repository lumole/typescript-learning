/**
 * 第四课：泛型（Generics）
 *
 * 运行方式：npx ts-node src/lessons/lesson04.ts
 */

console.log("=== 第四课：泛型 ===\n");

// ============================================
// 1. 为什么需要泛型
// ============================================
console.log("=== 1. 为什么需要泛型 ===");

// 没有泛型：需要为每种类型写函数
function getNumberArray(value: number): number[] {
  return [value];
}

function getStringArray(value: string): string[] {
  return [value];
}

// 使用泛型：一个函数适用所有类型
function getGenericArray<T>(value: T): T[] {
  return [value];
}

let numbers = getGenericArray<number>(123);
let strings = getGenericArray<string>("hello");
let booleans = getGenericArray(true);  // 类型推断

console.log("数字数组:", numbers);
console.log("字符串数组:", strings);
console.log("布尔数组:", booleans);


// ============================================
// 2. 泛型函数
// ============================================
console.log("\n=== 2. 泛型函数 ===");

function identity<T>(arg: T): T {
  return arg;
}

console.log("identity(123):", identity(123));
console.log("identity('hello'):", identity("hello"));

function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

console.log("第一个元素:", getFirstElement([1, 2, 3]));
console.log("第一个元素:", getFirstElement(["a", "b", "c"]));


// ============================================
// 3. 多个类型参数
// ============================================
console.log("\n=== 3. 多个类型参数 ===");

function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

let p1 = pair<string, number>("age", 25);
let p2 = pair("name", true);

console.log("配对1:", p1);
console.log("配对2:", p2);

function swap<T, U>(tuple: [T, U]): [U, T] {
  return [tuple[1], tuple[0]];
}

console.log("交换前:", p1);
console.log("交换后:", swap(p1));


// ============================================
// 4. 泛型接口
// ============================================
console.log("\n=== 4. 泛型接口 ===");

interface Box<T> {
  value: T;
  getValue(): T;
  setValue(value: T): void;
}

let numberBox: Box<number> = {
  value: 123,
  getValue() {
    return this.value;
  },
  setValue(value: number) {
    this.value = value;
  }
};

console.log("数字盒子:", numberBox.getValue());
numberBox.setValue(456);
console.log("修改后:", numberBox.getValue());


// ============================================
// 5. 泛型类
// ============================================
console.log("\n=== 5. 泛型类 ===");

class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }

  toString(): string {
    return `[${this.items.join(", ")}]`;
  }
}

let numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
numberStack.push(3);
console.log("数字栈:", numberStack.toString());
console.log("弹出:", numberStack.pop());
console.log("栈顶:", numberStack.peek());
console.log("栈大小:", numberStack.size());

let stringStack = new Stack<string>();
stringStack.push("hello");
stringStack.push("world");
console.log("字符串栈:", stringStack.toString());


// ============================================
// 6. 泛型约束
// ============================================
console.log("\n=== 6. 泛型约束 ===");

interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(arg: T): void {
  console.log(`长度: ${arg.length}`);
}

logLength("hello");
logLength([1, 2, 3, 4, 5]);
logLength({ length: 10, value: "test" });

// 使用 keyof 约束
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

let person = { name: "张三", age: 25, city: "北京" };
console.log("姓名:", getProperty(person, "name"));
console.log("年龄:", getProperty(person, "age"));


// ============================================
// 7. 实战：API 响应包装器
// ============================================
console.log("\n=== 7. 实战：API 响应包装器 ===");

interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

interface User {
  id: number;
  username: string;
  email: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

function fetchUser(): ApiResponse<User> {
  return {
    code: 200,
    message: "success",
    data: {
      id: 1,
      username: "zhangsan",
      email: "zhangsan@example.com"
    }
  };
}

function fetchProducts(): ApiResponse<Product[]> {
  return {
    code: 200,
    message: "success",
    data: [
      { id: 1, name: "笔记本", price: 5999 },
      { id: 2, name: "鼠标", price: 99 }
    ]
  };
}

let userResponse = fetchUser();
console.log("用户响应:", userResponse);

let productsResponse = fetchProducts();
console.log("商品响应:", productsResponse);


// ============================================
// 8. 实战：键值对存储
// ============================================
console.log("\n=== 8. 实战：键值对存储 ===");

class KeyValueStore<K, V> {
  private store: Map<K, V> = new Map();

  set(key: K, value: V): void {
    this.store.set(key, value);
  }

  get(key: K): V | undefined {
    return this.store.get(key);
  }

  has(key: K): boolean {
    return this.store.has(key);
  }

  delete(key: K): boolean {
    return this.store.delete(key);
  }

  size(): number {
    return this.store.size;
  }

  keys(): K[] {
    return Array.from(this.store.keys());
  }
}

let userCache = new KeyValueStore<number, User>();
userCache.set(1, { id: 1, username: "zhangsan", email: "zhangsan@example.com" });
userCache.set(2, { id: 2, username: "lisi", email: "lisi@example.com" });

console.log("用户1:", userCache.get(1));
console.log("用户2:", userCache.get(2));
console.log("缓存大小:", userCache.size());
console.log("所有键:", userCache.keys());


// ============================================
// 9. 实战：数组工具函数
// ============================================
console.log("\n=== 9. 实战：数组工具函数 ===");

function filter<T>(array: T[], predicate: (item: T) => boolean): T[] {
  let result: T[] = [];
  for (let item of array) {
    if (predicate(item)) {
      result.push(item);
    }
  }
  return result;
}

function map<T, U>(array: T[], transform: (item: T) => U): U[] {
  let result: U[] = [];
  for (let item of array) {
    result.push(transform(item));
  }
  return result;
}

let nums = [1, 2, 3, 4, 5, 6];
let evenNumbers = filter(nums, n => n % 2 === 0);
let doubled = map(nums, n => n * 2);
let squared = map(nums, n => n * n);

console.log("原数组:", nums);
console.log("偶数:", evenNumbers);
console.log("翻倍:", doubled);
console.log("平方:", squared);

let words = ["hello", "world", "typescript"];
let lengths = map(words, w => w.length);
let uppercase = map(words, w => w.toUpperCase());

console.log("单词:", words);
console.log("长度:", lengths);
console.log("大写:", uppercase);


// ============================================
// 10. 泛型工具类型
// ============================================
console.log("\n=== 10. 泛型工具类型 ===");

interface UserInfo {
  name: string;
  age: number;
  email: string;
}

// Partial：所有属性可选
let partialUser: Partial<UserInfo> = { name: "张三" };
console.log("部分用户:", partialUser);

// Readonly：所有属性只读
let readonlyUser: Readonly<UserInfo> = {
  name: "李四",
  age: 30,
  email: "lisi@example.com"
};
console.log("只读用户:", readonlyUser);

// Pick：选择部分属性
type UserPreview = Pick<UserInfo, "name" | "email">;
let preview: UserPreview = { name: "王五", email: "wangwu@example.com" };
console.log("用户预览:", preview);

// Omit：排除部分属性
type UserWithoutEmail = Omit<UserInfo, "email">;
let userNoEmail: UserWithoutEmail = { name: "赵六", age: 28 };
console.log("无邮箱用户:", userNoEmail);


console.log("\n=== 第四课完成！===");
