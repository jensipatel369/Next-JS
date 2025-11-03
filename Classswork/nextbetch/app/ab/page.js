import Link from "next/link";

export const metadata = {
    title: 'About',
}

export default function blog() {
    return (
        <>
            <h1>Hello...</h1>
            <h1>Welcome to About page</h1>
            <Link href="/">Home</Link>
        </>
    );
} 