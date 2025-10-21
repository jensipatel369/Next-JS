export default async function comment({ params }) {
    const paramsObj = await params;
    const {blogID, commentID} = paramsObj;

    return (
        <>
            <h1>Hello...</h1>
            <p>Comments No. <i>{commentID}</i> on <b>{blogID}</b> page</p>
        </>
    );
} 