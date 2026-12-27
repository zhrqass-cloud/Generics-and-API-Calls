// Task 4: result-type (Hard)
// Return the error as a value, so the caller cannot forget it.
//
// - Result<T> is a union of two objects: { ok: true; data: T } or { ok: false; error: string }.
// - safeGet<T>(path: string): Promise<Result<T>> never throws.
// - For a bad answer the error is "HTTP " + status. For a network problem (catch) the error is "Network error".
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Ervin Howell
// HTTP 404

const API = "https://jsonplaceholder.typicode.com";

// Write the type Result<T> and the function safeGet<T>.



// User interface
interface User {
  name: string;
}

// 1. Result generic type
type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

// 2. Generic safeGet function
async function safeGet<T>(path: string): Promise<Result<T>> {
  try {
    const response = await fetch(API + path);

    if (!response.ok) {
      return {
        ok: false,
        error: "HTTP " + response.status
      };
    }

    const data: T = await response.json();

    return {
      ok: true,
      data: data
    };

  } catch {
    return {
      ok: false,
      error: "Network error"
    };
  }
}

// 3. Show function
async function show(path: string): Promise<void> {
  const result = await safeGet<User>(path);

  if (result.ok) {
    console.log(result.data.name);
  } else {
    console.log(result.error);
  }
}

await show("/users/2");
await show("/users/999");
await show("/users/2");
await show("/users/999");
