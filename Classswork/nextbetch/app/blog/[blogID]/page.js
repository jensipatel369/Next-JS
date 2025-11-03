export async function generateMetadata({ params }) {
    const { blogID } = params;
    return {
        title: `Blog ${blogID}`,
    };
}

export default async function blog1({ params }) {
    const { blogID } = await params;

    return (
        <>
            <p>Welcome to Blog <b>{blogID}</b> </p>
        </>
    );
} 