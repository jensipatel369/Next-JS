export default async function Comments({ params }) {
    const paramsObj = await params;
    const {blogID} = paramsObj;

    return (
        <>
            <h1>Hello...</h1>
            <p>All Comments on <b>{blogID}</b> page</p>
        </>
    );
} 