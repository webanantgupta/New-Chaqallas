import React from "react";
import { motion } from "framer-motion"

// const IsOpen: React.FC = () => {
//     return (
//         <div className="mt-2 text-sm text-green-600 font-medium">
//             Open now
//         </div>
//     );
// };

interface LocationCardProps {
    title: string;
    address: string;
    mapLink: string;
}

const LocationCard: React.FC<LocationCardProps> = ({
    title,
    address,
}) => {
    return (
        <div className="xl:gap-6 grid w-full grid-cols-12 gap-2">
            <div className="col-span-12 lg:col-span-5 xl:col-span-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.8 }}
                >

                <img
                    src="https://iheartumami.com/wp-content/uploads/2024/11/Royal-milk-tea-recipe.jpg"
                    alt={title}
                    loading="lazy" style={{ objectFit: "cover", height: "250px" }}
                    className="h-[5vw] md:h-[43vw] lg:h-[26vw] xl:h-full w-full rounded-xl object-cover"
                />
                </motion.div>

            </div>

            <div className="col-span-12 lg:col-span-7 xl:col-span-8 flex flex-col gap-y-6 rounded-xl bg-beige-light p-6 xl:p-8">
                <h3 className="h4 text-red">{title}</h3>

                {/* <IsOpen /> */}

                <p>{address}</p>

                {/* <div className="flex flex-wrap gap-2">
                    <a
                        href="tel:+919699999985"
                        className="btn btn-primary w-full md:w-auto"
                    >
                        Call Now
                    </a>

                    <a
                        href={mapLink}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary w-full md:w-auto"
                    >
                        Get Direction
                    </a>
                </div> */}
            </div>
        </div>
    );
};

const Locations: React.FC = () => {
    return (
        <main id="main">
            <section className="location_container apply-py md:overflow-hidden ">
                <div className="container">
                    <h2 className="display-3  text-red md:text-center">
                        Our locations
                        {/* <span className="ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-red text-white">

                        </span> */}
                    </h2>

                    <h3 className="h2 mt-12 text-red">Lucknow</h3>

                    <div className="flex flex-col gap-10 mt-6">
                        <LocationCard
                            title="Lazeez Gali Rumi Gate Lucknow"
                            address="COMING SOON"
                            mapLink="#"
                        />



                        <LocationCard
                            title="ALIGANJ - LUCKNOW"
                            address="COMING SOON"
                            mapLink="#"
                        />
                    <h3 className="h2 mt-12 text-red">GURUGRAM</h3>

                        <LocationCard
                            title="COMING SOON"
                            address=""
                            mapLink="#"
                        />
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Locations;
