/**
 * 第三课练习题 - 类与面向对象
 *
 * 完成所有练习后，运行：npx ts-node src/exercises/exercise03.ts
 * 对比你的输出和期望结果，如果全部正确就过关！
 */

console.log("=== 第三课练习题 ===\n");

// ============================================
// 练习1：创建基本类（15分）
// ============================================
/**
 * 要求：创建一个 Book 类
 *
 * 属性：
 * - title: string (公开)
 * - author: string (公开)
 * - price: number (私有)
 * - pages: number (公开)
 *
 * 方法：
 * - getPrice(): number (返回价格)
 * - setPrice(price: number): void (设置价格，价格必须 > 0)
 * - getInfo(): string (返回格式："《书名》 by 作者, 价格元, 页数页")
 *
 * 测试用例：
 * 创建一本书：《TypeScript 入门》，作者：张三，价格：59.9，页数：300
 */

// TODO: 在这里定义 Book 类
class Book {
  constructor(
    public title: string,
    public author: string,
    private price: number,
    public pages: number
  ) {
  }

  getPrice(): number {
    return this.price;
  }

  setPrice(price: number): void {
    this.price = price;
  }

  getInfo(): string {
    return `《${this.title}》 by ${this.author}, ${this.price}元, ${this.pages}页`; // 修改这里
  }
}

// TODO: 创建实例并测试
let book = new Book("TypeScript 入门", "张三", 59.9, 300);
console.log("练习1：", book.getInfo());
console.log("期望结果：《TypeScript 入门》 by 张三, 59.9元, 300页");
book.setPrice(69.9);
console.log("练习1：修改价格后", book.getInfo());
console.log("期望结果：《TypeScript 入门》 by 张三, 69.9元, 300页\n");


// ============================================
// 练习2：使用 Getter 和 Setter（15分）
// ============================================
/**
 * 要求：创建一个 Temperature 类
 *
 * 属性：
 * - _celsius: number (私有，摄氏度)
 *
 * 构造函数：
 * - constructor(celsius: number)
 *
 * Getter/Setter：
 * - get celsius(): number (返回摄氏度)
 * - set celsius(value: number) (设置摄氏度)
 * - get fahrenheit(): number (返回华氏度，公式：celsius * 9/5 + 32)
 * - set fahrenheit(value: number) (设置华氏度，公式：(fahrenheit - 32) * 5/9)
 *
 * 测试用例：
 * 创建温度对象，初始值 25°C
 * 读取摄氏度和华氏度
 * 设置华氏度为 86，读取摄氏度
 */

// TODO: 在这里定义 Temperature 类
class Temperature {
  private _celsius: number;

  constructor(celsius: number) {
    this._celsius = celsius;
  }

  get celsius(): number {
    return this._celsius; // 修改这里
  }

  set celsius(value: number) {
    this._celsius=value;
  }

  get fahrenheit(): number {
    return this._celsius * 9/5 + 32; // 修改这里
  }

  set fahrenheit(value: number) {
    this._celsius=(value - 32) * 5/9// 在这里填写
  }
}

// TODO: 创建实例并测试
let temp = new Temperature(25);
console.log("练习2：摄氏度 =", temp.celsius);
console.log("期望结果：25");
console.log("练习2：华氏度 =", temp.fahrenheit);
console.log("期望结果：77");
temp.fahrenheit = 86;
console.log("练习2：设置华氏度为86后，摄氏度 =", temp.celsius);
console.log("期望结果：30\n");


// ============================================
// 练习3：继承（20分）
// ============================================
/**
 * 要求：创建动物类层次结构
 *
 * 父类：Animal
 * - 属性：name (string, 公开)
 * - 构造函数：constructor(name: string)
 * - 方法：makeSound(): void (输出 "{name} 发出声音")
 * - 方法：move(distance: number): void (输出 "{name} 移动了 {distance} 米")
 *
 * 子类：Bird (继承 Animal)
 * - 属性：canFly (boolean, 公开)
 * - 构造函数：constructor(name: string, canFly: boolean)
 * - 重写 makeSound(): void (输出 "叽叽喳喳！")
 * - 重写 move(distance: number): void (如果 canFly 为 true，输出 "{name} 飞行了 {distance} 米"，否则调用父类 move)
 *
 * 测试用例：
 * 创建一只会飞的鸟：麻雀
 * 创建一只不会飞的鸟：企鹅
 */

// TODO: 在这里定义 Animal 类
class Animal {
  constructor(public name: string) {}

  makeSound(): void {
    console.log(`${this.name} 发出声音`)
  }

  move(distance: number): void {
    console.log(`${this.name} 移动了 ${distance} 米`)
  }
}

// TODO: 在这里定义 Bird 类
class Bird extends Animal {
  constructor(name: string, public canFly: boolean) {
    super(name);
  }

  makeSound(): void {
    console.log(`叽叽喳喳！`)
  }

  move(distance: number): void {
    if (this.canFly) {
      console.log(`${this.name} 飞行了 ${distance} 米`)
    }
    super.move(distance);
  }
}

// TODO: 创建实例并测试
let sparrow = new Bird("麻雀", true);
console.log("练习3：");
sparrow.makeSound();
console.log("期望结果：叽叽喳喳！");
sparrow.move(10);
console.log("期望结果：麻雀 飞行了 10 米");

let penguin = new Bird("企鹅", false);
console.log("练习3：");
penguin.makeSound();
console.log("期望结果：叽叽喳喳！");
penguin.move(5);
console.log("期望结果：企鹅 移动了 5 米\n");


// ============================================
// 练习4：抽象类（25分）
// ============================================
/**
 * 要求：创建支付系统
 *
 * 抽象类：Payment
 * - 属性：amount (number, 公开)
 * - 构造函数：constructor(amount: number)
 * - 抽象方法：processPayment(): void
 * - 普通方法：getAmount(): number (返回金额)
 *
 * 子类1：CreditCardPayment (继承 Payment)
 * - 属性：cardNumber (string, 私有)
 * - 构造函数：constructor(amount: number, cardNumber: string)
 * - 实现 processPayment(): void (输出 "使用信用卡支付 {amount} 元，卡号：{cardNumber}")
 *
 * 子类2：AlipayPayment (继承 Payment)
 * - 属性：account (string, 私有)
 * - 构造函数：constructor(amount: number, account: string)
 * - 实现 processPayment(): void (输出 "使用支付宝支付 {amount} 元，账号：{account}")
 *
 * 测试用例：
 * 创建信用卡支付：100元，卡号 1234-5678-9012-3456
 * 创建支付宝支付：200元，账号 zhangsan@example.com
 */

// TODO: 在这里定义 Payment 抽象类
abstract class Payment {
  constructor(public amount: number) {}

  abstract processPayment(): void;

  getAmount(): number {
    return this.amount; // 修改这里
  }
}

// TODO: 在这里定义 CreditCardPayment 类
class CreditCardPayment extends Payment {
  constructor(amount: number, private cardNumber: string) {
    super(amount);
  }

  processPayment(): void {
    console.log(`使用信用卡支付 ${this.amount} 元，卡号：${this.cardNumber}`);
  }
}

// TODO: 在这里定义 AlipayPayment 类
class AlipayPayment extends Payment {
  constructor(amount: number, private account: string) {
    super(amount);
  }

  processPayment(): void {
        console.log(`使用支付宝支付 ${this.amount} 元，账号：${this.account}`);
  }
}

// TODO: 创建实例并测试
let creditCard = new CreditCardPayment(100, "1234-5678-9012-3456");
console.log("练习4：");
creditCard.processPayment();
console.log("期望结果：使用信用卡支付 100 元，卡号：1234-5678-9012-3456");

let alipay = new AlipayPayment(200, "zhangsan@example.com");
console.log("练习4：");
alipay.processPayment();
console.log("期望结果：使用支付宝支付 200 元，账号：zhangsan@example.com\n");


// ============================================
// 练习5：静态成员（25分）
// ============================================
/**
 * 要求：创建一个 Counter 类
 *
 * 静态属性：
 * - count: number (初始值 0)
 *
 * 实例属性：
 * - id: number (每个实例的唯一 ID)
 *
 * 构造函数：
 * - 每次创建实例时，count 自增 1
 * - 将当前 count 值赋给实例的 id
 *
 * 静态方法：
 * - getCount(): number (返回当前 count 值)
 * - reset(): void (将 count 重置为 0)
 *
 * 实例方法：
 * - getId(): number (返回实例的 id)
 *
 * 测试用例：
 * 创建 3 个 Counter 实例
 * 查看每个实例的 id
 * 查看总计数
 */

// TODO: 在这里定义 Counter 类
class Counter {
  static count: number = 0;
  private id: number;

  constructor() {
    // 在这里填写
    this.id = Counter.count;
    Counter.count++;
  }

  static getCount(): number {
    return Counter.count; // 修改这里
  }

  static reset(): void {
    Counter.count=0;
  }

  getId(): number {
    return this.id; // 修改这里
  }
}

// TODO: 创建实例并测试
let counter1 = new Counter();
let counter2 = new Counter();
let counter3 = new Counter();

console.log("练习5：counter1.id =", counter1.getId());
console.log("期望结果：1");
console.log("练习5：counter2.id =", counter2.getId());
console.log("期望结果：2");
console.log("练习5：counter3.id =", counter3.getId());
console.log("期望结果：3");
console.log("练习5：总计数 =", Counter.getCount());
console.log("期望结果：3\n");


// ============================================
// 总结
// ============================================
console.log("=".repeat(50));
console.log("完成所有练习后，对比你的输出和期望结果");
console.log("如果全部正确，恭喜你完成第三课！🎉");
console.log("=".repeat(50));
