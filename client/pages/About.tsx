import CompanyInfo from "@/components/Card/CompanyInfo"
import Mission from "@/components/Card/Mission"
import PageTitle from "@/components/Card/PageTitle"
import Review from "@/components/Card/Review"
import StoreMap from "@/components/Dynamic/StoreMap"
import ContactForm from "@/components/Forms/ContactForm"

function About() {
    return(
        <>
            <PageTitle title="Menu"/>
            <Mission    headline="Our Mission" 
                        statement="We make you good burgers lol"/>
            <ContactForm />
            <CompanyInfo    hoursMF="11am-9pm" 
                            hoursSat="11am-10pm" 
                            hoursSun="2pm-6pm"
                            phone="555-555-5555" 
                            address="1234 Burger Street Randtown, AA, 55555"/>
            <Review name="George L." 
                    evaluation="The burgers and fries are excellent!  Burgers are made to order and not a long wait."
                    stars={5}/>

            <StoreMap />
        </>
    )
}

export default About