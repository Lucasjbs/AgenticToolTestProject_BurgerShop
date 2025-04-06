import SocialMedia from "@/components/Card/SocialMedia"
import ImageSlider from "@/components/Dynamic/ImageSlider"
import StoreMap from "@/components/Dynamic/StoreMap"
import UserRating from "@/components/Dynamic/UserRating"
import NewsletterForm from "@/components/Forms/NewsletterForm"

function Home() {
    return(
        <>
            <ImageSlider />
            <StoreMap />
            <UserRating />
            <NewsletterForm />
            <SocialMedia />
        </>
    )
}

export default Home