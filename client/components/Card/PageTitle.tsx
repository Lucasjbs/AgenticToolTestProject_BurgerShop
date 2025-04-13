
function PageTitle(pageTitle : {title : string}) {

    return(
        <>
            <div className="page-title">
                <h1>{pageTitle.title}</h1>
            </div>
        </>
    );
}

export default PageTitle