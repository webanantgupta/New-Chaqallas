// import coffeeRevolution from "../assets/Franchise_image.png"


const CoffeeRevolution = () => {
    return <div>
        <section className="section-mobile-app">
            <div className="bg-red" style={{ backgroundColor: '#FBC21F', paddingTop: '70px', paddingBottom: "70px" }}>

                <div className="container relative grid lg:static lg:items-center">
                    <div className="col-span-12 justify-self-center lg:relative lg:col-span-6 lg:col-start-1 lg:self-auto">
                        <picture className="img-wrapper xl:mx-5">
                            <img src='/images/Franchise_image.png' alt="coffee" height="1196" width="662" className="w-full h-full relative z-10 object-cover" />
                        </picture>
                    </div>
                    <article className="col-span-12 mt-24 lg:col-span-6 lg:col-start-6 lg:mt-0 mb-8">
                        <h3 className="text-clip-reveal display-3 mr-auto text-red md:mr-[initial] md:w-[initial]">Start Your Chaqallas
                            <br /><span className="text-outline-red text-transparent">Journey</span>
                        </h3>

                        <div className="grid">
                            <div className="col-span-12 xl:col-span-12">
                                <p className="mt-6 text-red">Every great story begins with a cup of chai — and yours could start here.
                                    Chaqallas invites passionate entrepreneurs to build cafés that feel like home, carry the charm of Lucknowi tehzeeb, and serve chai that brings people together.
                                </p> <br />
                                <p className="mt-6 text-red">Apply for a franchise and create a space where conversations, community, and culture thrive.</p>
                            </div>
                        </div>

                        <a className="btn btn-light btn-icon mt-4 w-full md:block md:w-fit lg:w-fit xl:mt-12" href="franchise.html" target="" title="Explore our saucial club">Apply for Franchise</a>
                    </article>
                    {/* <article className="col-span-12 mt-24 lg:col-span-6 lg:col-start-6 lg:mt-0 mb-8">
                        <h3 className="text-clip-reveal display-3 mr-auto text-red md:mr-[initial] md:w-[initial]">Be a
                            part of the <br /><span className="text-outline-red text-transparent">Coffee Revolution</span>
                        </h3>

                        <div className="grid">
                            <div className="col-span-12 xl:col-span-12">
                                <p className="mt-6 text-red">Embark on a journey of expansion with Theka Coffee Cart,
                                    witnessing daily growth and an ever-expanding footprint.
                                    The cart's exceptional mobility guarantees a 10x boost in visibility, all while
                                    maintaining low operating and capital costs.
                                    This model strikes the perfect balance between simplicity and scalability,
                                    enabling you to seamlessly relocate your coffee
                                    business based on demand.</p>
                            </div>
                        </div>

                        <a className="btn btn-light btn-icon mt-4 w-full md:block md:w-fit lg:w-fit xl:mt-12" href="franchise.html" target="" title="Explore our saucial club">Apply for Franchise</a>
                    </article> */}
                </div>
            </div>
        </section>
    </div>
}

export default CoffeeRevolution