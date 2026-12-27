// Task 8: get-json (Medium)
// Write the request code once and reuse it with different types.
//
// - getJson reads API + path, throws new Error("HTTP " + status) when response.ok is false, and returns the JSON.
// - Do not change the code under the function.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Leanne Graham
// 10

const API = "https://jsonplaceholder.typicode.com";

interface User { id: number; name: string; }
interface Post { id: number; title: string; }

// Write the generic function getJson<T>(path: string): Promise<T>

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(API + path);

  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }

  return response.json();
}



const user = await getJson<User>("/users/1");
const posts = await getJson<Post[]>("/users/1/posts");

console.log(user.name);
console.log(posts.length);
