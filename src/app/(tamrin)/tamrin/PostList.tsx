type Post = {
  id: string;
  title: string;
};

export default async function PostList() {
  let posts: Post[] = [];

  try {
    const response = await fetch("https://api.vercel.app/blog", {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Failed to load posts (${response.status}).`);
    }

    const data: unknown = await response.json();

    if (
      Array.isArray(data) &&
      data.every(
        (post) =>
          typeof post === "object" &&
          post !== null &&
          typeof (post as Record<string, unknown>).id === "string" &&
          typeof (post as Record<string, unknown>).title === "string",
      )
    ) {
      posts = data as Post[];
    }
  } catch (error) {
    console.error("Unable to load the demo post list.", error);
  }

  return (
    <div className="my-20">
      {posts.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      ) : (
        <p className="text-slate-600">Posts are temporarily unavailable.</p>
      )}
    </div>
  );
}
