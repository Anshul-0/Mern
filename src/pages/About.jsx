import { useState } from "react";
import {useAuth} from "../store/auth";



export const About = () => {


    const [username, setUsername] = useState({
        username: "",
      });
    
      const [userData, setUserData ] = useState(true);
    
      const { user } = useAuth();
    
      if(userData && user){
        setUsername({
          username: user.username,
        });
    
        setUserData(false);
      }
    


    return (
        <>
        <main>
            <section className="section-hero">
                <div className="container grid grid-two-cols">
                    <div className="hero-content">
                        <p>Hiiiii........{username.username}</p>
                        <h1>Welcome to AtShee</h1>
                        <p>Welcome to AtShee, your partner in harnessing the power of technology to drive business success.</p>
                        <p>We understand that in today's fast-paced digital world, staying ahead requires more than just good ideas—it demands cutting-edge IT solutions. That's exactly what we deliver. At AtShee, we specialize in providing innovative IT services and solutions tailored to meet your unique needs.</p>
                        <h1>Our Mission</h1>
                        <p>Our core mission is simple: to help businesses like yours take the next level. We achieve this by offering specialized, innovative, and reliable technology solutions that solve real-world problems and create tangible business value.

We believe that technology should be an asset, not a burden. We're committed to making complex IT manageable, efficient, and a true catalyst for your growth.</p>


                        <div className="btn btn-group">
                            <a href="/contact">
                                <button className="btn">connect now</button>
                            </a>
                            <a href="/service">
                                <button className="btn secondary-btn">learn more</button>
                            </a>
                        </div>
                    </div>

                    <div className="hero-images">
                        <img src="/images/about.png" alt="" width="500" height="500"/>
                    </div>

                </div>
            </section>
        </main>


        {/*2nd section*/}

        <section className="section-analytics">
            <div className="container grid grid-four-cols">
                <div className="div1">
                    <h2>50+</h2>
                    <p>registered companies</p>
                </div>
                <div className="div1">
                    <h2>1000+</h2>
                    <p>happy clients</p>
                </div>
                <div className="div1">
                    <h2>50+</h2>
                    <p>well known developers</p>
                </div>
                <div className="div1">
                    <h2>24/7</h2>
                    <p>services</p>
                </div>
            </div>

        </section>

        {/*3rd section*/}

        <section className="section-hero">
                <div className="container grid grid-two-cols">

                    <div className="hero-images">
                        <img src="/images/info.png" alt="" width="500" height="500"/>
                    </div>

                    <div className="hero-content">
                        <h2>✨ Why Choose AtShee?</h2>
                        <p>Customized Solutions: We don't believe in one-size-fits-all. Every solution we develop is tailored to address your specific challenges and goals.

                        Innovation at the Core: We stay at the forefront of technology, ensuring you always receive the most cutting-edge and effective services.

                        Partnership Approach: We work with you, treating your business as our own. Your success is our ultimate measure of achievement.
                        </p>
                        <div className="btn btn-group">
                            <a href="/contact">
                                <button className="btn">connect now</button>
                            </a>
                            <a href="/service">
                                <button className="btn secondary-btn">learn more</button>
                            </a>
                        </div>
                    </div>

                    

                </div>
            </section>


        </>
    )
};