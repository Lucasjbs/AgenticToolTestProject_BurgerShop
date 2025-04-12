import SocialMedia from "@/components/Card/SocialMedia"
import TopSellers from "@/components/Card/TopSellers"
import ImageSlider from "@/components/Dynamic/ImageSlider"
import StoreMap from "@/components/Dynamic/StoreMap"
import UserRating from "@/components/Dynamic/UserRating"
import NewsletterForm from "@/components/Forms/NewsletterForm"



function Home() {
    return(
        <>
            <div className="home-page">
                <section className="hero-section">
                    <TopSellers />
                    <ImageSlider />
                </section>

                <StoreMap />

                <section className="rate-news-section">
                    <UserRating />
                    <NewsletterForm />
                </section>

                <SocialMedia />
            </div>
        </>
    )
}

export default Home