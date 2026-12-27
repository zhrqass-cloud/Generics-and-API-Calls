// Task 6: blog-report (Hard)
// Use generics, types and requests in one small program.
//
// - Follow the seven steps in the comment.
// - Do not use any.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 10 users, 100 posts
// Leanne Graham: 10 posts
// Ervin Howell: 10 posts
// Clementine Bauch: 10 posts

const API = "https://jsonplaceholder.typicode.com";

// Mini project: a report about the users of a blog.
// Steps:
// 1. Write the interfaces User (id, name) and Post (id, userId, title).
// 2. Write getJson<T>.
// 3. Load "/users" and "/posts" together with Promise.all.
// 4. Write the generic function countBy<T>(items: T[], getKey: (item: T) => number): Record<number, number>
//    It counts how many items have each key.
// 5. Use countBy to count the posts of every user (the key is userId).
// 6. Print the number of users and the number of posts, like: 3 users, 30 posts
// 7. Print one line for each of the first three users, like: Name: 4 posts


// 1. Interfaces
interface User {
  id: number;
  name: string;
}

interface Post {
  id: number;
  userId: number;
  title: string;
}

// 2. Generic getJson function
async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }

  return response.json() as Promise<T>;
}

// 3. Load users and posts together
async function loadReport(): Promise<void> {
  const [users, posts] = await Promise.all([
    getJson<User[]>(API + "/users"),
    getJson<Post[]>(API + "/posts")
  ]);

  // 4. Generic countBy function
  const countBy = <T>(
    items: T[],
    getKey: (item: T) => number
  ): Record<number, number> => {
    const counts: Record<number, number> = {};

    for (const item of items) {
      const key = getKey(item);
      counts[key] = (counts[key] || 0) + 1;
    }

    return counts;
  };

  // 5. Count posts for every user
  const postCounts = countBy(posts, (post) => post.userId);

  // 6. Print total users and posts
  console.log(`${users.length} users, ${posts.length} posts`);

  // 7. Print first three users
  for (const user of users.slice(0, 3)) {
    console.log(
      `${user.name}: ${postCounts[user.id] ?? 0} posts`
    );
  }
}

loadReport();