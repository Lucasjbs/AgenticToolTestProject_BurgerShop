
function StoreMap() {
    return (
        <>
            <section className="map-section">
                <div className="map-container">
                    <iframe className="map-large" src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d771019.7356309647!2d-78.83545193866169!3d36.89306975082374!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89ac522f89a7bd17%3A0xeaab78b98aeff230!2sThe%20burger%20shop.!5e0!3m2!1sen!2sus!4v1743368552342!5m2!1sen!2sus" width="600" height="450" allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                    <iframe className="map-small" src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d771019.7356309647!2d-78.83545193866169!3d36.89306975082374!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89ac522f89a7bd17%3A0xeaab78b98aeff230!2sThe%20burger%20shop.!5e0!3m2!1sen!2sus!4v1743368552342!5m2!1sen!2sus" width="300" height="300" allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </section>
        </>
    );
}

export default StoreMap