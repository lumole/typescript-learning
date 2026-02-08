/**
 * 第四课练习题 - 泛型
 *
 * 完成所有练习后，运行：npx ts-node src/exercises/exercise04.ts
 * 对比你的输出和期望结果，如果全部正确就过关！
 */

console.log("=== 第四课练习题 ===\n");

// ============================================
// 练习1：泛型函数（15分）
// ============================================
/**
 * 要求：实现一个泛型函数，返回数组的最后一个元素
 *
 * 函数签名：
 * function getLastElement<T>(arr: T[]): T | undefined
 *
 * 测试用例：
 * getLastElement([1, 2, 3]) 应该返回 3
 * getLastElement(["a", "b", "c"]) 应该返回 "c"
 * getLastElement([]) 应该返回 undefined
 */

// TODO: 在这里实现函数
function getLastElement<T>(arr: T[]): T | undefined {
  return arr[arr.length-1]; // 修改这里
}

console.log("练习1：getLastElement([1, 2, 3]) =", getLastElement([1, 2, 3]));
console.log("期望结果：3");
console.log("练习1：getLastElement(['a', 'b', 'c']) =", getLastElement(["a", "b", "c"]));
console.log("期望结果：c");
console.log("练习1：getLastElement([]) =", getLastElement([]));
console.log("期望结果：undefined\n");


// ============================================
// 练习2：泛型接口（20分）
// ============================================
/**
 * 要求：定义一个泛型接口 Pair，表示一对值
 *
 * 接口定义：
 * interface Pair<T, U> {
 *   first: T;
 *   second: U;
 *   swap(): Pair<U, T>;
 * }
 *
 * 测试用例：
 * 创建一个 Pair<string, number>，first="age", second=25
 * 调用 swap() 方法交换
 */

// TODO: 在这里定义接口
interface Pair<T, U> {
  first: T;
  second: U;
  swap(): Pair<U, T>;
}

// TODO: 创建对象
let pair1: Pair<string, number> = {
  first: "age",
  second: 25,
  swap() {
    return {
      first: this.second,
      second: this.first,
      swap() {
        return pair1;
      }
    };
  }
};

console.log("练习2：原始 pair =", { first: pair1.first, second: pair1.second });
console.log("期望结果：{ first: 'age', second: 25 }");
let swapped = pair1.swap();
console.log("练习2：交换后 =", { first: swapped.first, second: swapped.second });
console.log("期望结果：{ first: 25, second: 'age' }\n");


// ============================================
// 练习3：泛型类 - 队列（25分）
// ============================================
/**
 * 要求：实现一个泛型队列类 Queue<T>
 *
 * 方法：
 * - enqueue(item: T): void - 入队
 * - dequeue(): T | undefined - 出队
 * - peek(): T | undefined - 查看队首元素
 * - isEmpty(): boolean - 是否为空
 * - size(): number - 队列大小
 *
 * 测试用例：
 * 创建一个数字队列，依次入队 1, 2, 3
 * 出队一个元素
 * 查看队首元素
 */

// TODO: 在这里实现 Queue 类
class Queue<T> {
  private items: T[] = [];

  enqueue(item: T): void {
    // 在这里填写
  }

  dequeue(): T | undefined {
    return undefined; // 修改这里
  }

  peek(): T | undefined {
    return undefined; // 修改这里
  }

  isEmpty(): boolean {
    return true; // 修改这里
  }

  size(): number {
    return 0; // 修改这里
  }
}

// TODO: 测试
let queue = new Queue<number>();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);

console.log("练习3：队列大小 =", queue.size());
console.log("期望结果：3");
console.log("练习3：出队 =", queue.dequeue());
console.log("期望结果：1");
console.log("练习3：队首元素 =", queue.peek());
console.log("期望结果：2");
console.log("练习3：队列大小 =", queue.size());
console.log("期望结果：2\n");


// ============================================
// 练习4：泛型约束（20分）
// ============================================
/**
 * 要求：实现一个函数，合并两个对象
 *
 * 函数签名：
 * function merge<T, U>(obj1: T, obj2: U): T & U
 *
 * 说明：T & U 表示交叉类型，包含两个对象的所有属性
 *
 * 测试用例：
 * merge({ name: "张三" }, { age: 25 }) 应该返回 { name: "张三", age: 25 }
 */

// TODO: 在这里实现函数
function merge<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

let merged = merge({ name: "张三" }, { age: 25 });
console.log("练习4：合并对象 =", merged);
console.log("期望结果：{ name: '张三', age: 25 }");

let merged2 = merge({ id: 1, title: "TypeScript" }, { author: "李四", pages: 300 });
console.log("练习4：合并对象2 =", merged2);
console.log("期望结果：{ id: 1, title: 'TypeScript', author: '李四', pages: 300 }\n");


// ============================================
// 练习5：泛型工具函数（20分）
// ============================================
/**
 * 要求：实现一个泛型函数，查找数组中第一个满足条件的元素
 *
 * 函数签名：
 * function find<T>(array: T[], predicate: (item: T) => boolean): T | undefined
 *
 * 测试用例：
 * find([1, 2, 3, 4, 5], n => n > 3) 应该返回 4
 * find(["apple", "banana", "cherry"], s => s.startsWith("b")) 应该返回 "banana"
 * find([1, 2, 3], n => n > 10) 应该返回 undefined
 */

// TODO: 在这里实现函数
function find<T>(array: T[], predicate: (item: T) => boolean): T | undefined {
  for (let item of array) {
    if (predicate(item)) {
      return item;
    }
  }
}

console.log("练习5：find([1, 2, 3, 4, 5], n => n > 3) =", find([1, 2, 3, 4, 5], n => n > 3));
console.log("期望结果：4");
console.log("练习5：find(['apple', 'banana', 'cherry'], s => s.startsWith('b')) =",
  find(["apple", "banana", "cherry"], s => s.startsWith("b")));
console.log("期望结果：banana");
console.log("练习5：find([1, 2, 3], n => n > 10) =", find([1, 2, 3], n => n > 10));
console.log("期望结果：undefined\n");


// ============================================
// 总结
// ============================================
console.log("=".repeat(50));
console.log("完成所有练习后，对比你的输出和期望结果");
console.log("如果全部正确，恭喜你完成第四课！🎉");
console.log("=".repeat(50));
