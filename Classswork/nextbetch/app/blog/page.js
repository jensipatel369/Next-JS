import Link from "next/link";

export const metadata = {
    title: 'Blog',
}

export default async function blog() {
    return (
        <>
            <h1>Hello...</h1>
            <h1>Welcome to Blog page</h1>
            <h1>All Blogs</h1>
            <ul>
                <li>Blog 1</li>
                <li>Blog 2</li>
                <li>Blog 3</li>
            </ul>
            <Link href="/">Home</Link>
        </>
    );
} 