/**
 * 第四课练习题 - 参考答案
 *
 * 运行：npx ts-node src/exercises/exercise04-answer.ts
 */

console.log("=== 第四课练习题 - 参考答案 ===\n");

// ============================================
// 练习1：泛型函数
// ============================================
console.log("练习1：泛型函数");

function getLastElement<T>(arr: T[]): T | undefined {
  if (arr.length === 0) {
    return undefined;
  }
  return arr[arr.length - 1];
}

console.log("getLastElement([1, 2, 3]):", getLastElement([1, 2, 3]));
console.log("getLastElement(['a', 'b', 'c']):", getLastElement(["a", "b", "c"]));
console.log("getLastElement([]):", getLastElement([]));
console.log();


// ============================================
// 练习2：泛型接口
// ============================================
console.log("练习2：泛型接口");

interface Pair<T, U> {
  first: T;
  second: U;
  swap(): Pair<U, T>;
}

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

console.log("原始 pair:", { first: pair1.first, second: pair1.second });
let swapped = pair1.swap();
console.log("交换后:", { first: swapped.first, second: swapped.second });
console.log();


// ============================================
// 练习3：泛型类 - 队列
// ============================================
console.log("练习3：泛型类 - 队列");

class Queue<T> {
  private items: T[] = [];

  enqueue(item: T): void {
    this.items.push(item);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  peek(): T | undefined {
    return this.items[0];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }
}

let queue = new Queue<number>();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);

console.log("队列大小:", queue.size());
console.log("出队:", queue.dequeue());
console.log("队首元素:", queue.peek());
console.log("队列大小:", queue.size());
console.log();


// ============================================
// 练习4：泛型约束
// ============================================
console.log("练习4：泛型约束");

function merge<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

let merged = merge({ name: "张三" }, { age: 25 });
console.log("合并对象:", merged);

let merged2 = merge({ id: 1, title: "TypeScript" }, { author: "李四", pages: 300 });
console.log("合并对象2:", merged2);
console.log();


// ============================================
// 练习5：泛型工具函数
// ============================================
console.log("练习5：泛型工具函数");

function find<T>(array: T[], predicate: (item: T) => boolean): T | undefined {
  for (let item of array) {
    if (predicate(item)) {
      return item;
    }
  }
  return undefined;
}

console.log("find([1, 2, 3, 4, 5], n => n > 3):", find([1, 2, 3, 4, 5], n => n > 3));
console.log("find(['apple', 'banana', 'cherry'], s => s.startsWith('b')):",
  find(["apple", "banana", "cherry"], s => s.startsWith("b")));
console.log("find([1, 2, 3], n => n > 10):", find([1, 2, 3], n => n > 10));
console.log();


// ============================================
// 总结
// ============================================
console.log("=".repeat(50));
console.log("🎉 恭喜！你已经掌握了泛型！");
console.log("=".repeat(50));
