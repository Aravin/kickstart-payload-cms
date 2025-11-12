import Link from "next/link";

const API_URL =
  process.env.NEXT_PUBLIC_PAYLOAD_API_URL ?? "http://localhost:3001";

interface PayloadDoc<T> {
  docs: T[];
}

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedDate?: string;
  status: string;
}

async function getPosts(): Promise<Post[]> {
  try {
    const res = await fetch(
      `${API_URL}/api/posts?where[status][equals]=published&sort=-publishedDate`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error(`Request failed with ${res.status}`);
    }

    const data = (await res.json()) as PayloadDoc<Post>;
    return data.docs ?? [];
  } catch (error) {
    console.error("Failed to fetch posts", error);
    return [];
  }
}

function formatDate(value?: string) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
  }).format(date);
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-10 px-6 pb-16 pt-24">
      <section className="space-y-4 text-center sm:text-left">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">
          Payload Blog
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Stories powered by Payload CMS
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Create and publish posts from the Payload admin UI. Published
          articles appear here instantly.
        </p>
        <div className="mt-4">
          <Link
            href="http://localhost:3001/admin"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600"
          >
            Open Payload Admin
          </Link>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">Latest posts</h2>
        {posts.length === 0 ? (
          <div className="rounded-lg border border-dashed border-zinc-300 bg-white/60 p-10 text-center text-zinc-500 shadow-sm">
            No published posts yet. Create one in the Payload admin.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.id}
                className="flex h-full flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-wide text-emerald-500">
                    {formatDate(post.publishedDate) ?? "Unpublished"}
                  </p>
                  <h3 className="text-2xl font-semibold">{post.title}</h3>
                  {post.excerpt ? (
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {post.excerpt}
                    </p>
                  ) : null}
                </div>
                <div className="mt-6 text-sm font-medium text-emerald-600">
                  {post.slug}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
