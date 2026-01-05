

const HeroSection = () => {
    return <>
        <section className="block-hero if-first-no-space relative overflow-hidden">
            <div className="absolute inset-0 flex justify-center items-center">
                <div className="-rotate-[32deg] md:-rotate-[8deg] partial-cinema-title flex flex-col gap-8 w-full">
                    <div className="cinema-title">
                        <div className="inline-flex gap-4 mx-4 owow-sentence">
                            <div className="flex">
                                <div className="display-2 text-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                    CHAQALLAS&nbsp;

                                    <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                </div>
                                <div className="display-2 text-beige text-outline-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                    GARAM CHAI NARAM BAATIEN &nbsp;

                                </div>
                                <div className="display-2 text-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                    CHAQALLAS&nbsp;

                                    <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                </div>
                                <div className="display-2 text-beige text-outline-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                    ITS'S OUR WAY OF LIFE &nbsp;

                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="cinema-title">
                        <div className="inline-flex gap-4 mx-4 owow-sentence">
                            <div className="flex">
                                <div className="display-2 text-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                    CHAQALLAS&nbsp;

                                    <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                </div>
                                <div className="display-2 text-beige text-outline-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                   GARAM CHAI NARAM BAATIEN&nbsp;

                                </div>
                                <div className="display-2 text-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                    CHAQALLAS&nbsp;

                                    <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                </div>
                                <div className="display-2 text-beige text-outline-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                   ITS'S OUR WAY OF LIFE&nbsp;

                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="cinema-title" data-offset="1">
                        <div className="inline-flex gap-4 mx-4 owow-sentence">
                            <div className="flex">
                                <div className="display-2 text-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                    CHAQALLAS&nbsp;

                                    <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                </div>
                                <div className="display-2 text-beige text-outline-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                    GARAM CHAI NARAM BAATIEN&nbsp;

                                </div>
                                <div className="display-2 text-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                    CHAQALLAS&nbsp;

                                    <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                </div>
                                <div className="display-2 text-beige text-outline-red !text-9xl md:!text-10xl flex items-center whitespace-nowrap">
                                    ITS'S OUR WAY OF LIFE&nbsp;

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="min-h-screen py-24 hero-grid relative grid items-center">
                <div className="hero_image_container col-span-12 md:col-span-8 md:col-start-3 lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3">
                    <h1 className="sr-only">
                        Chaqallas made for friends
                    </h1>
                    <picture className="hero_image img-wrapper overflow-hidden block relative pb-[60%] rounded-full overflow-hidden transition-transform delay-1000 duration-750 after:absolute after:left-0 after:top-0 after:w-full after:h-full after:bg-red after:transition-opacity after:delay-1000 after:duration-750">
                        {/* <img loading="lazy" height="1205" width="1900" alt="" src="images/coffee_banner_new.jpg" className="object-cover w-full !h-full absolute rounded-full object-bottom object-cover"> */}
                        <img src={'https://teafloor.com/blog/wp-content/uploads/2018/07/open-file-1.jpg'}
                            style={{ background: "rgb(251, 194, 30)", padding: "60px" }}
                            alt="Coffee Bottles" height="1205" width="1900" className=" object-cover w-full !h-full absolute rounded-full object-bottom object-cover" />
                    </picture>
                </div>
            </div>
        </section>
    </>
}

export default HeroSection