/**
 * 第二课练习题 - 参考答案
 *
 * 运行：npx ts-node src/exercises/exercise02-answer.ts
 */

console.log("=== 第二课练习题 - 参考答案 ===\n");

// ============================================
// 练习1：实现带默认参数的函数
// ============================================
console.log("练习1：实现带默认参数的函数");

function calculateArea(width: number, height: number = width): number {
  return width * height;
}

console.log("calculateArea(5) =", calculateArea(5));
console.log("calculateArea(4, 6) =", calculateArea(4, 6));
console.log();


// ============================================
// 练习2：实现剩余参数函数
// ============================================
console.log("练习2：实现剩余参数函数");

function findMax(...numbers: number[]): number {
  // 方法1：使用循环
  let max = numbers[0];
  for (let num of numbers) {
    if (num > max) {
      max = num;
    }
  }
  return max;

  // 方法2：使用 Math.max（更简洁）
  // return Math.max(...numbers);
}

console.log("findMax(1, 5, 3, 9, 2) =", findMax(1, 5, 3, 9, 2));
console.log("findMax(10, 20) =", findMax(10, 20));
console.log();


// ============================================
// 练习3：定义学生接口
// ============================================
console.log("练习3：定义学生接口");

interface Student {
  readonly id: number;
  name: string;
  age: number;
  grade?: string;
  email?: string;
}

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

console.log("学生1 =", student1);
console.log("学生2 =", student2);
console.log();


// ============================================
// 练习4：实现接口继承
// ============================================
console.log("练习4：实现接口继承");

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

console.log("圆形 =", { name: circle.name, color: circle.color, radius: circle.radius });
console.log("圆形面积 =", circle.getArea().toFixed(2));
console.log("矩形 =", { name: rectangle.name, color: rectangle.color, width: rectangle.width, height: rectangle.height });
console.log("矩形面积 =", rectangle.getArea());
console.log();


// ============================================
// 练习5：实现用户管理函数
// ============================================
console.log("练习5：实现用户管理函数");

interface User {
  id: number;
  username: string;
  email: string;
  isActive: boolean;
}

function filterActiveUsers(users: User[]): User[] {
  // 方法1：使用循环
  let result: User[] = [];
  for (let user of users) {
    if (user.isActive) {
      result.push(user);
    }
  }
  return result;

  // 方法2：使用 filter（更简洁）
  // return users.filter(user => user.isActive);
}

function findUserByEmail(users: User[], email: string): User | undefined {
  // 方法1：使用循环
  for (let user of users) {
    if (user.email === email) {
      return user;
    }
  }
  return undefined;

  // 方法2：使用 find（更简洁）
  // return users.find(user => user.email === email);
}

let users: User[] = [
  { id: 1, username: "zhangsan", email: "zhangsan@example.com", isActive: true },
  { id: 2, username: "lisi", email: "lisi@example.com", isActive: false },
  { id: 3, username: "wangwu", email: "wangwu@example.com", isActive: true }
];

console.log("所有用户 =", users);
console.log("活跃用户 =", filterActiveUsers(users));
console.log("查找邮箱 lisi@example.com =", findUserByEmail(users, "lisi@example.com"));
console.log("查找邮箱 notfound@example.com =", findUserByEmail(users, "notfound@example.com"));
console.log();


// ============================================
// 练习6：实现商品统计函数
// ============================================
console.log("练习6：实现商品统计函数");

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

function getTotalValue(products: Product[]): number {
  // 方法1：使用循环
  let total = 0;
  for (let product of products) {
    total += product.price * product.stock;
  }
  return total;

  // 方法2：使用 reduce（更简洁）
  // return products.reduce((total, product) => {
  //   return total + product.price * product.stock;
  // }, 0);
}

function getLowStockProducts(products: Product[], threshold: number): Product[] {
  // 方法1：使用循环
  let result: Product[] = [];
  for (let product of products) {
    if (product.stock < threshold) {
      result.push(product);
    }
  }
  return result;

  // 方法2：使用 filter（更简洁）
  // return products.filter(product => product.stock < threshold);
}

let products: Product[] = [
  { id: 1, name: "笔记本电脑", price: 5999, stock: 10 },
  { id: 2, name: "鼠标", price: 99, stock: 5 },
  { id: 3, name: "键盘", price: 299, stock: 30 },
  { id: 4, name: "显示器", price: 1999, stock: 8 }
];

console.log("所有商品 =", products);
console.log("总价值 =", getTotalValue(products));
console.log("库存 < 10 的商品 =", getLowStockProducts(products, 10));
console.log();


// ============================================
// 总结
// ============================================
console.log("=".repeat(50));
console.log("🎉 恭喜！你已经掌握了函数与接口！");
console.log("=".repeat(50));
