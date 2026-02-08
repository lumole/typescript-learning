/**
 * 第三课练习题 - 参考答案
 *
 * 运行：npx ts-node src/exercises/exercise03-answer.ts
 */

console.log("=== 第三课练习题 - 参考答案 ===\n");

// ============================================
// 练习1：创建基本类
// ============================================
console.log("练习1：创建基本类");

class Book {
  private price: number;

  constructor(
    public title: string,
    public author: string,
    price: number,
    public pages: number
  ) {
    this.price = price;
  }

  getPrice(): number {
    return this.price;
  }

  setPrice(price: number): void {
    if (price > 0) {
      this.price = price;
    }
  }

  getInfo(): string {
    return `《${this.title}》 by ${this.author}, ${this.price}元, ${this.pages}页`;
  }
}

let book = new Book("TypeScript 入门", "张三", 59.9, 300);
console.log(book.getInfo());
book.setPrice(69.9);
console.log("修改价格后:", book.getInfo());
console.log();


// ============================================
// 练习2：使用 Getter 和 Setter
// ============================================
console.log("练习2：使用 Getter 和 Setter");

class Temperature {
  private _celsius: number;

  constructor(celsius: number) {
    this._celsius = celsius;
  }

  get celsius(): number {
    return this._celsius;
  }

  set celsius(value: number) {
    this._celsius = value;
  }

  get fahrenheit(): number {
    return this._celsius * 9 / 5 + 32;
  }

  set fahrenheit(value: number) {
    this._celsius = (value - 32) * 5 / 9;
  }
}

let temp = new Temperature(25);
console.log("摄氏度:", temp.celsius);
console.log("华氏度:", temp.fahrenheit);
temp.fahrenheit = 86;
console.log("设置华氏度为86后，摄氏度:", temp.celsius);
console.log();


// ============================================
// 练习3：继承
// ============================================
console.log("练习3：继承");

class Animal {
  constructor(public name: string) {}

  makeSound(): void {
    console.log(`${this.name} 发出声音`);
  }

  move(distance: number): void {
    console.log(`${this.name} 移动了 ${distance} 米`);
  }
}

class Bird extends Animal {
  constructor(name: string, public canFly: boolean) {
    super(name);
  }

  makeSound(): void {
    console.log("叽叽喳喳！");
  }

  move(distance: number): void {
    if (this.canFly) {
      console.log(`${this.name} 飞行了 ${distance} 米`);
    } else {
      super.move(distance);
    }
  }
}

let sparrow = new Bird("麻雀", true);
sparrow.makeSound();
sparrow.move(10);

let penguin = new Bird("企鹅", false);
penguin.makeSound();
penguin.move(5);
console.log();


// ============================================
// 练习4：抽象类
// ============================================
console.log("练习4：抽象类");

abstract class Payment {
  constructor(public amount: number) {}

  abstract processPayment(): void;

  getAmount(): number {
    return this.amount;
  }
}

class CreditCardPayment extends Payment {
  constructor(amount: number, private cardNumber: string) {
    super(amount);
  }

  processPayment(): void {
    console.log(`使用信用卡支付 ${this.amount} 元，卡号：${this.cardNumber}`);
  }
}

class AlipayPayment extends Payment {
  constructor(amount: number, private account: string) {
    super(amount);
  }

  processPayment(): void {
    console.log(`使用支付宝支付 ${this.amount} 元，账号：${this.account}`);
  }
}

let creditCard = new CreditCardPayment(100, "1234-5678-9012-3456");
creditCard.processPayment();

let alipay = new AlipayPayment(200, "zhangsan@example.com");
alipay.processPayment();
console.log();


// ============================================
// 练习5：静态成员
// ============================================
console.log("练习5：静态成员");

class Counter {
  static count: number = 0;
  private id: number;

  constructor() {
    Counter.count++;
    this.id = Counter.count;
  }

  static getCount(): number {
    return Counter.count;
  }

  static reset(): void {
    Counter.count = 0;
  }

  getId(): number {
    return this.id;
  }
}

let counter1 = new Counter();
let counter2 = new Counter();
let counter3 = new Counter();

console.log("counter1.id:", counter1.getId());
console.log("counter2.id:", counter2.getId());
console.log("counter3.id:", counter3.getId());
console.log("总计数:", Counter.getCount());
console.log();


// ============================================
// 总结
// ============================================
console.log("=".repeat(50));
console.log("🎉 恭喜！你已经掌握了类与面向对象！");
console.log("=".repeat(50));
