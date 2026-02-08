/**
 * 第二课练习题 - 函数与接口
 *
 * 完成所有练习后，运行：npx ts-node src/exercises/exercise02.ts
 * 对比你的输出和期望结果，如果全部正确就过关！
 */

console.log("=== 第二课练习题 ===\n");

// ============================================
// 练习1：实现带默认参数的函数（10分）
// ============================================
/**
 * 要求：实现一个函数，计算矩形面积
 *
 * 函数签名：
 * function calculateArea(width: number, height: number = width): number
 *
 * 说明：
 * - 如果只传一个参数，默认是正方形（height = width）
 * - 如果传两个参数，计算矩形面积
 *
 * 测试用例：
 * calculateArea(5) 应该返回 25 (5 * 5)
 * calculateArea(4, 6) 应该返回 24 (4 * 6)
 */

// TODO: 在这里实现函数
function calculateArea(width: number, height?: number): number {
  if (!height) {
    return width**2;
  }
  return width*height;
}

console.log("练习1：calculateArea(5) =", calculateArea(5));
console.log("期望结果：25");
console.log("练习1：calculateArea(4, 6) =", calculateArea(4, 6));
console.log("期望结果：24\n");


// ============================================
// 练习2：实现剩余参数函数（15分）
// ============================================
/**
 * 要求：实现一个函数，找出所有参数中的最大值
 *
 * 函数签名：
 * function findMax(...numbers: number[]): number
 *
 * 测试用例：
 * findMax(1, 5, 3, 9, 2) 应该返回 9
 * findMax(10, 20) 应该返回 20
 * findMax(100) 应该返回 100
 *
 * 提示：
 * 1. 假设第一个数是最大值
 * 2. 遍历所有数字，如果发现更大的就更新
 */

// TODO: 在这里实现函数
function findMax(...numbers: number[]): number {
  
  return Math.max(...numbers); // 修改这里
}

console.log("练习2：findMax(1, 5, 3, 9, 2) =", findMax(1, 5, 3, 9, 2));
console.log("期望结果：9");
console.log("练习2：findMax(10, 20) =", findMax(10, 20));
console.log("期望结果：20\n");


// ============================================
// 练习3：定义学生接口（15分）
// ============================================
/**
 * 要求：定义一个学生接口
 *
 * 接口名：Student
 * 属性：
 * - id: number (只读)
 * - name: string
 * - age: number
 * - grade: string (可选)
 * - email: string (可选)
 *
 * 测试用例：
 * 创建一个学生对象，包含 id, name, age
 * 创建另一个学生对象，包含所有属性
 */

// TODO: 在这里定义接口
interface Student {
  readonly id: number,
  name: string,
  age: number,
  grade?: string,
  email?: string
}

// TODO: 创建学生对象
let student1: Student = {
  id: 1,
  name: "张三",
  age: 20
};

let student2: Student = {
  id: 2,
  name: "李四",
  age: 21,
  grade: "大三",
  email: "lisi@example.com"
};

console.log("练习3：学生1 =", student1);
console.log("练习3：学生2 =", student2);
console.log("期望结果：两个对象都能正确创建\n");


// ============================================
// 练习4：实现接口继承（20分）
// ============================================
/**
 * 要求：定义形状接口和具体形状接口
 *
 * 接口1：Shape (基础接口)
 * - name: string
 * - color: string
 *
 * 接口2：Circle (继承 Shape)
 * - radius: number
 * - getArea(): number (方法)
 *
 * 接口3：Rectangle (继承 Shape)
 * - width: number
 * - height: number
 * - getArea(): number (方法)
 *
 * 测试用例：
 * 创建一个圆形对象，半径为 5
 * 创建一个矩形对象，宽 4 高 6
 */

// TODO: 在这里定义接口
interface Shape {
  name: string;
  color: string;
}

interface Circle extends Shape {
  radius: number;
  getArea(): number;
}

interface Rectangle extends Shape {
  width: number;
  height: number;
  getArea(): number;
}

// TODO: 创建对象
let circle: Circle = {
  name: "圆形",
  color: "红色",
  radius: 5,
  getArea() {
    return Math.PI * this.radius * this.radius;
  }
};

let rectangle: Rectangle = {
  name: "矩形",
  color: "蓝色",
  width: 4,
  height: 6,
  getArea() {
    return this.width * this.height;
  }
};

console.log("练习4：圆形 =", { name: circle.name, color: circle.color, radius: circle.radius });
console.log("练习4：圆形面积 =", circle.getArea().toFixed(2));
console.log("期望结果：78.54");
console.log("练习4：矩形 =", { name: rectangle.name, color: rectangle.color, width: rectangle.width, height: rectangle.height });
console.log("练习4：矩形面积 =", rectangle.getArea());
console.log("期望结果：24\n");


// ============================================
// 练习5：实现用户管理函数（20分）
// ============================================
/**
 * 要求：基于 User 接口实现用户管理函数
 *
 * 接口已定义：
 * interface User {
 *   id: number;
 *   username: string;
 *   email: string;
 *   isActive: boolean;
 * }
 *
 * 函数1：filterActiveUsers
 * - 参数：users (User[])
 * - 返回：User[] (只返回 isActive 为 true 的用户)
 *
 * 函数2：findUserByEmail
 * - 参数：users (User[]), email (string)
 * - 返回：User | undefined (找到返回用户，找不到返回 undefined)
 *
 * 测试用例：见下方
 */

interface User {
  id: number;
  username: string;
  email: string;
  isActive: boolean;
}

// TODO: 实现函数
function filterActiveUsers(users: User[]): User[] {
  let res: User[] = [];
  for (let user of users) {
    if (user.isActive === true){
      res.push(user);
    }
  }
  return res; // 修改这里
}

function findUserByEmail(users: User[], email: string): User | undefined {
  for (let user of users) {
    if (user.email === email){
      return user;
    }
  }
  return undefined; // 修改这里
}

// 测试数据
let users: User[] = [
  { id: 1, username: "zhangsan", email: "zhangsan@example.com", isActive: true },
  { id: 2, username: "lisi", email: "lisi@example.com", isActive: false },
  { id: 3, username: "wangwu", email: "wangwu@example.com", isActive: true }
];

// console.log("练习5：所有用户 =", users);
console.log("练习5：活跃用户 =", filterActiveUsers(users));
console.log("期望结果：[zhangsan, wangwu]");
console.log("练习5：查找邮箱 lisi@example.com =", findUserByEmail(users, "lisi@example.com"));
console.log("期望结果：{ id: 2, username: 'lisi', ... }");
console.log("练习5：查找邮箱 notfound@example.com =", findUserByEmail(users, "notfound@example.com"));
console.log("期望结果：undefined\n");


// ============================================
// 练习6：实现商品统计函数（20分）
// ============================================
/**
 * 要求：基于 Product 接口实现商品统计函数
 *
 * 接口已定义：
 * interface Product {
 *   id: number;
 *   name: string;
 *   price: number;
 *   stock: number;
 * }
 *
 * 函数1：getTotalValue
 * - 参数：products (Product[])
 * - 返回：number (所有商品的总价值 = price * stock 的总和)
 *
 * 函数2：getLowStockProducts
 * - 参数：products (Product[]), threshold (number)
 * - 返回：Product[] (返回库存小于 threshold 的商品)
 *
 * 测试用例：见下方
 */

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

// TODO: 实现函数
function getTotalValue(products: Product[]): number {
  let res: number = 0;
  for (let product of products) {
    res+=product.price*product.stock;
  }
  return res; // 修改这里
}

function getLowStockProducts(products: Product[], threshold: number): Product[] {
  return []; // 修改这里
}

// 测试数据
let products: Product[] = [
  { id: 1, name: "笔记本电脑", price: 5999, stock: 10 },
  { id: 2, name: "鼠标", price: 99, stock: 5 },
  { id: 3, name: "键盘", price: 299, stock: 30 },
  { id: 4, name: "显示器", price: 1999, stock: 8 }
];

console.log("练习6：所有商品 =", products);
console.log("练习6：总价值 =", getTotalValue(products));
console.log("期望结果：85852");
console.log("练习6：库存 < 10 的商品 =", getLowStockProducts(products, 10));
console.log("期望结果：[鼠标, 显示器]\n");


// ============================================
// 总结
// ============================================
console.log("=".repeat(50));
console.log("完成所有练习后，对比你的输出和期望结果");
console.log("如果全部正确，恭喜你完成第二课！🎉");
console.log("=".repeat(50));
