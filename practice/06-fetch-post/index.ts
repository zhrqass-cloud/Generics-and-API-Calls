// Task 6: fetch-post (Medium)
// Get one post from the server and give it a type.
//
// - Write the interface Post with userId (number), id (number), title (text), body (text).
// - getPost reads API + "/posts/" + id and returns the JSON.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 1
// 1
// 9


// Task 6: fetch-post (Medium)

const API = "https://jsonplaceholder.typicode.com";

// 1. Define the Post interface
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// 2. Fetch one post from the API
async function getPost(id: number): Promise<Post> {
  const response = await fetch(`${API}/posts/${id}`);
  return response.json();
}

// 3. Get post number 1
const post = await getPost(1);

// 4. Display the results
console.log(post.id);
console.log(post.userId);
console.log(post.title.split(" ").length);
