function IframePage() {
    return (
        <div style={{ height: "100vh", width: "100%", overflow: "hidden" }}>
            <iframe
                src="https://ht.myindiabazar.com/cart/1000104201"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
                title="Cart Page"
                style={{ width: "100%", height: "100vh", border: "none" }}
            />
        </div>
    );
}

export default IframePage;
