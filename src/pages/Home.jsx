export const Home = () => {
    return (
        <>
        <main>
            <section className="section-hero">
                <div className="container grid grid-two-cols">
                    <div className="hero-content">
                        <p>We are the World Best IT Comoany</p>
                        <h1>Welcome to AtShee</h1>
                        <p>Are you ready to take your business to the next level with cutting-edge IT silutions? Look no further! At AtShee, we soecialize in providing innovative IT services and solutions tailored to meet your unique needs.</p>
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
                        <img src="/images/home.png" alt="" width="500" height="500"/>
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
                        <img src="/images/network.png" alt="" width="500" height="500"/>
                    </div>

                    <div className="hero-content">
                        <p>We are the World Best IT Comoany</p>
                        <h1>Welcome to AtShee</h1>
                        <p>Are you ready to take your business to the next level with cutting-edge IT silutions? Look no further! At AtShee, we soecialize in providing innovative IT services and solutions tailored to meet your unique needs.</p>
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