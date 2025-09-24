export default function Page({ params, }: { params: Promise<{slug: string}> }) {
    const { slug } = await params;
    const post = await getPost(slug);
    return (
        <div>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
        </div>
    )
}