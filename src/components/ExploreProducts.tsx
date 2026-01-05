// import signautreCoffee from "../assets/signature_coffee_home.png"
// import flavouredCoffee from "../assets/flavoured_coffee_home.png"
// import magicCoffee from "../assets/magical_milkshake_home.png"
// import { Link } from "react-router-dom"


const ExploreProducts = () => {
    return <div>
        <section id="signature">
            <div className="container apply-py">
                <h2 className="display-4 text-red text-center">
                    Explore Products
                </h2>

                <div className="grid grid-cols-12 mt-12 explore_images">
                    {[
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2LMh2virU7wuMmAaIddjouQqNDcG1jnv5yQ&s",
                        "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Receipes/herbal_tea.webp",
                        "https://t3.ftcdn.net/jpg/02/18/53/26/360_F_218532663_Meqbe06Mqr4X7DV3vfM4usMkfML47thJ.jpg",
                    ].map((img) => (
                        <div
                            key={img}
                            className="col-span-12 lg:col-span-4 py-8 flex justify-center"
                        >
                            <img
                                src={`${img}`}
                                alt=""
                                className="object-cover explore_image"
                                loading="lazy"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
        {/* <section className="block-text">
            <div className="apply-py">
                <div className="container grid">
                    <h2 className="display-3 col-span-12 mb-12 self-center text-center text-red lg:col-span-8 lg:col-start-3">
                        Explore Products</h2>
                </div>

                <div className="flex flex-wrap justify-center align-item-center gap-x-8 gap-y-2">

                    <Link to="/products" target="" className="group justify-center rounded-lg py-8 col-span-6 lg:col-span-3  w-[35vw]">
                        <div className="w-full">
                            <picture className="img-wrapper ">
                                    <img loading="lazy" height="105" width="350" alt="" src="images/signature_coffee_home.png" className="object-cover"/>
                                </picture>
                            <picture className="img-wrapper">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2LMh2virU7wuMmAaIddjouQqNDcG1jnv5yQ&s" alt="coffee" height="105" width="350" />
                            </picture>
                        </div>
                    </Link>

                    <Link to="/products" target="" className="group justify-center rounded-lg py-8 col-span-6 lg:col-span-3  w-[35vw]">

                        <div className="w-full">
                            <picture className="img-wrapper ">
                                    <img loading="lazy" height="79" width="350" alt="" src="images/flavoured_coffee_home.png" className="object-cover"/>
                                </picture>
                            <picture className="img-wrapper ">
                                <img src="https://t3.ftcdn.net/jpg/02/18/53/26/360_F_218532663_Meqbe06Mqr4X7DV3vfM4usMkfML47thJ.jpg" alt="coffee" height="79" width="350" />
                            </picture>
                        </div>
                    </Link>

                    <Link to="products" target="" className="group justify-center rounded-lg py-8 col-span-6 lg:col-span-3  w-[35vw]">

                        <div className="w-full">
                            <picture className="img-wrapper ">
                                    <img loading="lazy" height="101" width="350" alt="" src="images/magical_milkshake_home.png" className="object-cover"/>
                                </picture>
                            <picture className="img-wrapper ">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt3bj7FvM5tMTiOP2oi1iP44gaXGrPWLM40Q&s" alt="coffee" height="101" width="350" />
                            </picture>
                        </div>
                    </Link>

                </div>
            </div>
        </section> */}
    </div>
}

export default ExploreProducts