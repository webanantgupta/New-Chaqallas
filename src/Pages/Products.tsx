import * as motion from "motion/react-client"




const Products = () => {
    return (
        <>
            <main id="main">
                <section className="overflow-hidden">
                    <div className="container grid text-center">
                        <div className="col-span-10 col-start-2 md:col-span-6 md:col-start-4">
                            {/* <made-for-friends-scene template-directory-uri="https://thekacafe.com" /> */}
                        </div>
                    </div>
                </section>

                {/* <section className="overflow-hidden">
                    <div className="container text-center">
                        <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-4">
                            {[
                                { name: "SIGNATURE COFFEE", link: "#signature" },
                                { name: "FLAVOURED COFFEE", link: "#flavoured" },
                                { name: "MAGICAL MILKSHAKES", link: "#magical" },
                            ].map((item) => (
                                <a
                                    key={item.name}
                                    href={item.link}
                                    className="w-[28vw] rounded-lg bg-white py-3 px-2 border sm:w-38 md:py-4"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </div>
                </section> */}

                <section id="signature">
                    <div className="product_section container apply-py products_container">
                        <h2 className="display-3 text-red text-center">
                           Products
                        </h2>

                        <div className="products_container grid grid-cols-12 mt-12">
                            {[
                                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2LMh2virU7wuMmAaIddjouQqNDcG1jnv5yQ&s",
                                "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Receipes/herbal_tea.webp",
                                "https://t3.ftcdn.net/jpg/02/18/53/26/360_F_218532663_Meqbe06Mqr4X7DV3vfM4usMkfML47thJ.jpg",
                                "https://media.istockphoto.com/id/523166811/photo/cup-of-tea.jpg?s=612x612&w=0&k=20&c=EvCNsbnJ3PmpdSPcwP7lYeenwdbtPt2hXCnqZEaMUBM=",
                                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt3bj7FvM5tMTiOP2oi1iP44gaXGrPWLM40Q&s",
                                "https://satopradhan.com/cdn/shop/articles/1_fdcd4995-1023-4dfa-9ceb-dc054c0f0815.jpg?v=1749366056"
                            ].map((img) => (
                                <div
                                    key={img}
                                    className="col-span-12 lg:col-span-4 py-8 flex justify-center"
                                >
                                    <motion.div
                                     whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.8 }}
                                        style={{width:"100%"}}

                                    >

                                    <img
                                        src={`${img}`}
                                        alt=""
                                        className=" product_image"
                                        loading="lazy"
                                    />
                                    </motion.div>

                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* <section id="flavoured" className="apply-pt">
                    <div className="container">
                        <h2 className="display-4 text-red text-center">
                            FLAVOURED COFFEE
                        </h2>

                        <div className="grid grid-cols-12 mt-12">
                            {[
                                "Yellow-(Pataka-Popcorn)-Dark-new.png",
                                "Orange-(Desi-Santra)-Light-new.png",
                                "Orange-(Minto-Rani)-Light-new.png",
                                "Blue-(Nutt-Khatt)-Medium-new.png",
                            ].map((img) => (
                                <div
                                    key={img}
                                    className="col-span-12 lg:col-span-4 py-8 flex justify-center"
                                >
                                    <img
                                        src={`images/${img}`}
                                        alt=""
                                        className="object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="magical" className="apply-pt">
                    <div className="container">
                        <h2 className="display-4 text-red text-center">
                            MAGICAL MILKSHAKES
                        </h2>

                        <div className="grid grid-cols-12 mt-12">
                            {[
                                "Pink-(Berry-Piya)-new.png",
                                "Green-(Choco-Patola)-new.png",
                                "Green-(Boom-Boom-Shake)-new.png",
                                "Green-(Popeye-Shake)-new.png",
                            ].map((img) => (
                                <div
                                    key={img}
                                    className="col-span-12 lg:col-span-4 py-8 flex justify-center"
                                >
                                    <img
                                        src={`images/${img}`}
                                        alt=""
                                        className="object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section> */}
            </main>

        </>
    )
}

export default Products
