import coffeebean from "../assets/coffeebean image.png"

const CoffeeBrand = () => {
    return <div>
        <section className="section-mobile-app ">
            <div className="apply-py gabru_bg" style={{ backgroundImage: 'url(images/gabru_back.png)' }}>

                <div className="container relative grid lg:static lg:items-center">
                    <div className="col-span-12 justify-self-center lg:relative lg:col-span-6 lg:col-start-1 lg:self-auto">
                        <img src={coffeebean} alt="coffee bean image" />
                    </div>

                    <article className="col-span-12 mt-24 lg:col-span-5 lg:col-start-6 lg:mt-0">
                        <h3 className="text-clip-reveal display-2 mr-auto text-red md:mr-[initial] md:w-[initial]" style={{ color: "#16515E" }}>
                            India's Fav Tea Brand</h3>

                        <div className="grid">
                            <div className="col-span-12 xl:col-span-12">
                                <p className="mt-6 text-red" style={{ fontSize: '20px' }}>
                                    Our menu brings together India’s beloved chai, signature blends, fresh shawarmas, and snacks inspired by childhood cravings — all served with old-school hospitality and new-age vibe.
                                </p>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    </div>
}

export default CoffeeBrand