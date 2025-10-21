import Link from "next/link"

export default function services() {
    return (
        <>
            <h1>Hello...!</h1>
            <h1>All Services</h1>
            <p>
                <Link href="/services/app-dev">App Development</Link>
            </p>
            <p>
                <Link href="/services/web-dev">Web Development</Link>
            </p>
            <p>
                <Link href="/services/seo">SEO</Link>
            </p>
            <p>
                <Link href="/services/web-app-design">App/Web Design</Link>
            </p>
        </>
    )
}