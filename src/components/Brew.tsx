


const Brew = () => {
    return <div>
        {/* <section className="section-mobile-app ">
            <div className="apply-py" style={{ backgroundColor: '#FBC21E' }}>

                <div className="container relative grid lg:static lg:items-center">
                    <div className="col-span-12 justify-self-left lg:relative lg:col-span-3 lg:col-start-2 lg:self-auto">
                        <h4 className="text-clip-reveal display-4 mr-auto text-red md:mr-[initial] md:w-[initial]">WE
                            BREW IT</h4>
                        <h3 className="text-clip-reveal display-2 mr-auto text-red md:mr-[initial] md:w-[initial]">
                            FRESH!</h3>
                    </div>

                    <article className="col-span-12 mt-24 lg:col-span-7 lg:col-start-5 lg:mt-1">

                        <div className="grid">
                            <div className="col-span-12 xl:col-span-12">
                                <p className="mt-6 text-red">Theka Coffee uses cold brew to make all its coffees, unlike
                                    most other coffees that are made using
                                    espressos. Cold brew is made by steeping coarsely ground coffee in cold water
                                    for 16-36 hours,
                                    resulting in a coffee which is smoother, less acidic and has higher caffeine
                                    content.</p>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section> */}
        <section className="section-mobile-app relative">
            <div
                className="absolute left-0 top-0 m-4 md:m-6 fac_bottle fab_3"
                style={{
                    width: "18%",
                    transform: "rotate(3deg)",
                    left: "-60px",
                    top: "-170px"
                }}
            >
                <picture className="img-wrapper">
                    <img
                        decoding="async"
                        loading="lazy"
                        height={240}
                        width={245}
                        alt=""
                        src="/tea5.png"
                        className="w-full !h-full object-cover"
                    />
                </picture>
            </div>
            <div className="apply-py" style={{ backgroundColor: "#FBC21E" }}>
                <div className="container relative grid lg:static lg:items-center">
                    <div className="col-span-12 justify-self-left lg:relative lg:col-span-3 lg:col-start-2 lg:self-auto">
                        <h4 className="text-clip-reveal display-4 mr-auto text-red md:mr-[initial] md:w-[initial]">
                            We Make It Fresh

                        </h4>
                        <h3 className="text-clip-reveal display-2 mr-auto text-red md:mr-[initial] md:w-[initial]">
                            Always
                        </h3>
                    </div>
                    <article className="col-span-12  lg:col-span-7 lg:col-start-5 lg:mt-1">
                        <div className="grid">
                            <div className="col-span-12 xl:col-span-12">
                                <p className="mt-6 text-red">
                                    At Chaqallas, every cup, every shawarma, every bite is crafted fresh — right when you order it.
                                </p>
                                <p className="mt-6 text-red">
                                    No shortcuts. No reheats. No compromises.

                                </p>
                                <p className="mt-6 text-red">
                                    Just honest flavours, real ingredients, and that warm, homely touch you can taste in every sip.
                                </p>
                                <blockquote className="mt-6 text-red">
                                    Because freshness isn’t a claim for us —
                                    it’s a promise.
                                </blockquote>
                                <p className="mt-6 text-red">
                                    Not carts. Cafés.

                                </p>
                                <p className="mt-6 text-red">
                                    A scalable model with mobility, visibility, and a future-ready chai ecosystem.

                                </p>
                            </div>
                        </div>
                    </article>

                </div>
            </div>
        </section>
    </div>
}

export default Brew