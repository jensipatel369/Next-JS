import Link from "next/link";

export default async function Home() {
  return (
    <>
      <h1> Welcome to Next JS...!</h1>
      <h1>Technical Agency</h1>
      <p>
        <Link href="/ab">About</Link>
      </p>
      <p>
        <Link href="/blog">Blog</Link>
      </p>
      <p>
        <Link href="/services">Services</Link>
      </p>
      <p>
        <Link href="/files">Files</Link>
      </p>
    </>
  );
} 
