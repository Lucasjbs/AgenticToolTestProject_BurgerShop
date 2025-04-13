import CompanyInfo from "../../../components/Card/CompanyInfo"
import Mission from "../../../components/Card/Mission"
import PageTitle from "../../../components/Card/PageTitle"
import Review from "../../../components/Card/Review"
import StoreMap from "../../../components/Dynamic/StoreMap"
import ContactForm from "../../../components/Forms/ContactForm"

import "../../../styles/about.css";

function About() {
  return(
      <>
          <div className="about-page">
          <PageTitle title="About"/>

              <div className="about-grid">
                  <div className="brand-identity">
                      <Mission    headline="Our Mission" 
                                  statement="We make you good burgers lol"/>
                      <CompanyInfo    hoursMF="11am-9pm" 
                                      hoursSat="11am-10pm" 
                                      hoursSun="2pm-6pm"
                                      phone="(555) 555-5555" 
                                      address="1234 Burger Street"
                                      city="Randtown"
                                      state="AA"
                                      zip={55555}/>
                  </div>
                  
                  <ContactForm />

                  <Review name="George L." 
                          evaluation="The burgers and fries are excellent!  Burgers are made to order and not a long wait."
                          stars={5}/>

                  <Review name="Reviewer 2" 
                          evaluation="The burgers and fries are excellent!  Burgers are made to order and not a long wait."
                          stars={5}/>
                  <Review name="Reviewer 3" 
                          evaluation="The burgers and fries are excellent!  Burgers are made to order and not a long wait."
                          stars={5}/>
                  <Review name="Reviewer 4" 
                          evaluation="The burgers and fries are excellent!  Burgers are made to order and not a long wait."
                          stars={5}/>
                  <Review name="Reviewer 5" 
                          evaluation="The burgers and fries are excellent!  Burgers are made to order and not a long wait."
                          stars={5}/>
              </div>

              <StoreMap />
          </div>
      </>
  )
}

export default About