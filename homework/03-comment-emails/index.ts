// Task 3: comment-emails (Medium)
// Write a typed request from the start.
//
// - The path is "/posts/1/comments". One comment has id, name, email and body.
// - Call the interface PostComment. The name Comment is already used by the browser.
// - Write your own getJson<T> like in the class. Check response.ok.
// - Print the number of comments. Then print every email with toLowerCase(), one on a line.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 5
// eliseo@gardner.biz
// jayne_kuhic@sydney.com
// nikita@garfield.biz
// lew@alysha.tv
// hayden@althea.biz

const API = "https://jsonplaceholder.typicode.com";

// Write the interface PostComment, the function getJson<T> and load the comments of post 1.
// Then print: how many comments there are, and every email in small letters.



// 1. Interface
interface PostComment {
  id: number;
  name: string;
  email: string;
  body: string;
}

// 2. Generic function
async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  return response.json() as Promise<T>;
}

// 3. Load comments
async function loadComments(): Promise<void> {
  const comments = await getJson<PostComment[]>(
    API + "/posts/1/comments"
  );

  // 4. Print number of comments
  console.log(comments.length);

  // 5. Print emails in lowercase
  for (const comment of comments) {
    console.log(comment.email.toLowerCase());
  }
}

loadComments();