// Task 2: generic-stack (Medium)
// A stack is a list where the last item goes out first.
//
// - Stack<T> has three functions: push(item: T): void, pop(): T | undefined, size(): number.
// - createStack<T>(): Stack<T> keeps the items in an array.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 2
// 2
// 1
// HI
// undefined

// Write the interface Stack<T> and the function createStack<T>.


// Task 2: generic-stack (Medium)

// Interface
interface Stack<T> {
  push(item: T): void;
  pop(): T | undefined;
  size(): number;
}

// Function
function createStack<T>(): Stack<T> {
  const items: T[] = [];

  return {
    push(item: T): void {
      items.push(item);
    },

    pop(): T | undefined {
      return items.pop();
    },

    size(): number {
      return items.length;
    }
  };
}

const numbers = createStack<number>();
numbers.push(1);
numbers.push(2);
console.log(numbers.size());
console.log(numbers.pop());
console.log(numbers.size());

const words = createStack<string>();
words.push("hi");
console.log(words.pop()?.toUpperCase());
console.log(words.pop());
