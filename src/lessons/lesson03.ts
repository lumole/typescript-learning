/**
 * 第三课：类与面向对象
 *
 * 运行方式：npx ts-node src/lessons/lesson03.ts
 */

console.log("=== 第三课：类与面向对象 ===\n");

// ============================================
// 1. 基本类定义
// ============================================
console.log("=== 1. 基本类定义 ===");

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet(): string {
    return `你好，我是${this.name}，今年${this.age}岁`;
  }
}

let person = new Person("张三", 25);
console.log(person.greet());


// ============================================
// 2. 访问修饰符
// ============================================
console.log("\n=== 2. 访问修饰符 ===");

class BankAccount {
  public accountNumber: string;
  private balance: number;
  protected owner: string;

  constructor(accountNumber: string, owner: string, balance: number) {
    this.accountNumber = accountNumber;
    this.owner = owner;
    this.balance = balance;
  }

  public deposit(amount: number): void {
    this.balance += amount;
    console.log(`存入 ${amount} 元，当前余额：${this.balance} 元`);
  }

  public withdraw(amount: number): boolean {
    if (amount > this.balance) {
      console.log("余额不足");
      return false;
    }
    this.balance -= amount;
    console.log(`取出 ${amount} 元，当前余额：${this.balance} 元`);
    return true;
  }

  public getBalance(): number {
    return this.balance;
  }
}

let account = new BankAccount("123456", "张三", 1000);
console.log("账号:", account.accountNumber);
account.deposit(500);
account.withdraw(300);
console.log("余额:", account.getBalance());


// ============================================
// 3. 简化构造函数
// ============================================
console.log("\n=== 3. 简化构造函数 ===");

class User {
  constructor(
    public username: string,
    private password: string,
    public email: string
  ) {}

  login(inputPassword: string): boolean {
    return this.password === inputPassword;
  }

  changePassword(oldPassword: string, newPassword: string): boolean {
    if (this.password === oldPassword) {
      this.password = newPassword;
      return true;
    }
    return false;
  }
}

let user = new User("zhangsan", "123456", "zhangsan@example.com");
console.log("用户名:", user.username);
console.log("邮箱:", user.email);
console.log("登录成功:", user.login("123456"));
console.log("登录失败:", user.login("wrong"));


// ============================================
// 4. Getter 和 Setter
// ============================================
console.log("\n=== 4. Getter 和 Setter ===");

class Employee {
  private _salary: number;

  constructor(public name: string, salary: number) {
    this._salary = salary;
  }

  get salary(): number {
    return this._salary;
  }

  set salary(value: number) {
    if (value < 0) {
      console.log("错误：工资不能为负数");
      return;
    }
    this._salary = value;
  }

  raiseSalary(percentage: number): void {
    this.salary = this.salary * (1 + percentage / 100);
  }
}

let emp = new Employee("李四", 5000);
console.log(`${emp.name} 的工资: ${emp.salary}`);
emp.salary = 6000;
console.log(`调整后工资: ${emp.salary}`);
emp.raiseSalary(10);
console.log(`涨薪10%后: ${emp.salary}`);


// ============================================
// 5. 继承
// ============================================
console.log("\n=== 5. 继承 ===");

class Animal {
  constructor(public name: string) {}

  move(distance: number): void {
    console.log(`${this.name} 移动了 ${distance} 米`);
  }

  makeSound(): void {
    console.log(`${this.name} 发出声音`);
  }
}

class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name);
  }

  bark(): void {
    console.log("汪汪汪！");
  }

  makeSound(): void {
    this.bark();
  }

  move(distance: number): void {
    console.log("狗狗跑步中...");
    super.move(distance);
  }
}

class Cat extends Animal {
  constructor(name: string, public color: string) {
    super(name);
  }

  meow(): void {
    console.log("喵喵喵！");
  }

  makeSound(): void {
    this.meow();
  }
}

let dog = new Dog("旺财", "金毛");
console.log(`狗狗: ${dog.name}, 品种: ${dog.breed}`);
dog.makeSound();
dog.move(10);

let cat = new Cat("咪咪", "白色");
console.log(`猫咪: ${cat.name}, 颜色: ${cat.color}`);
cat.makeSound();
cat.move(5);


// ============================================
// 6. 多态
// ============================================
console.log("\n=== 6. 多态 ===");

class Shape {
  constructor(public name: string) {}

  getArea(): number {
    return 0;
  }

  describe(): void {
    console.log(`这是一个${this.name}，面积为 ${this.getArea().toFixed(2)}`);
  }
}

class Circle extends Shape {
  constructor(public radius: number) {
    super("圆形");
  }

  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(public width: number, public height: number) {
    super("矩形");
  }

  getArea(): number {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  constructor(public base: number, public height: number) {
    super("三角形");
  }

  getArea(): number {
    return (this.base * this.height) / 2;
  }
}

let shapes: Shape[] = [
  new Circle(5),
  new Rectangle(4, 6),
  new Triangle(3, 4)
];

console.log("所有形状:");
for (let shape of shapes) {
  shape.describe();
}


// ============================================
// 7. 抽象类
// ============================================
console.log("\n=== 7. 抽象类 ===");

abstract class Vehicle {
  constructor(public brand: string, public model: string) {}

  abstract start(): void;
  abstract stop(): void;

  honk(): void {
    console.log("嘀嘀！");
  }

  getInfo(): string {
    return `${this.brand} ${this.model}`;
  }
}

class Car extends Vehicle {
  constructor(brand: string, model: string, public seats: number) {
    super(brand, model);
  }

  start(): void {
    console.log(`${this.getInfo()} 启动了（${this.seats}座）`);
  }

  stop(): void {
    console.log(`${this.getInfo()} 停止了`);
  }
}

class Motorcycle extends Vehicle {
  constructor(brand: string, model: string, public engineSize: number) {
    super(brand, model);
  }

  start(): void {
    console.log(`${this.getInfo()} 启动了（${this.engineSize}cc）`);
  }

  stop(): void {
    console.log(`${this.getInfo()} 停止了`);
  }
}

let car = new Car("丰田", "卡罗拉", 5);
car.start();
car.honk();
car.stop();

let motorcycle = new Motorcycle("本田", "CBR", 600);
motorcycle.start();
motorcycle.stop();


// ============================================
// 8. 静态成员
// ============================================
console.log("\n=== 8. 静态成员 ===");

class MathUtil {
  static PI: number = 3.14159;

  static calculateCircleArea(radius: number): number {
    return MathUtil.PI * radius * radius;
  }

  static calculateRectangleArea(width: number, height: number): number {
    return width * height;
  }

  static max(a: number, b: number): number {
    return a > b ? a : b;
  }

  static min(a: number, b: number): number {
    return a < b ? a : b;
  }
}

console.log("PI:", MathUtil.PI);
console.log("圆形面积(r=5):", MathUtil.calculateCircleArea(5));
console.log("矩形面积(4x6):", MathUtil.calculateRectangleArea(4, 6));
console.log("max(10, 20):", MathUtil.max(10, 20));
console.log("min(10, 20):", MathUtil.min(10, 20));


// ============================================
// 9. 类实现接口
// ============================================
console.log("\n=== 9. 类实现接口 ===");

interface Printable {
  print(): void;
}

interface Saveable {
  save(): void;
}

class Document implements Printable, Saveable {
  constructor(public title: string, public content: string) {}

  print(): void {
    console.log(`打印文档: ${this.title}`);
    console.log(`内容: ${this.content}`);
  }

  save(): void {
    console.log(`保存文档: ${this.title}`);
  }
}

let doc = new Document("TypeScript 教程", "这是一篇关于 TypeScript 的教程");
doc.print();
doc.save();


console.log("\n=== 第三课完成！===");
