async function blog1({ params }) {
    const { blogID } = await params;

    return (
        <>
            <h1>Hello...</h1>
            <p>Welcome to Blog <b>{blogID}</b> </p>
        </>
    );
} 

export default blog1;