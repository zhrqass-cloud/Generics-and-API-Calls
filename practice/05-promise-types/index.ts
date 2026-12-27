// Task 5: promise-types (Medium)
// An async function never returns the value itself. It returns a Promise of the value.
//
// - wait returns Promise<void>. Write new Promise<void>(...) too.
// - loadName returns Promise<string>, loadAge returns Promise<number>.
// - The two lines at the bottom are red. Add the missing word so that they wait for the value.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// ANA
// 26

// Add the result type to every function. Then fix the lines at the bottom.

function wait(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function loadName(): Promise<string> {
  await wait(100);
  return "Ana";
}

async function loadAge(): Promise<number> {
  await wait(100);
  return 25;
}

async function main() {
  const userName: string = await loadName();
  const age: number = await loadAge();

  console.log(userName.toUpperCase());
  console.log(age + 1);
}

main();



