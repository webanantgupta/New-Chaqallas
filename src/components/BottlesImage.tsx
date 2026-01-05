

const BottlesImage = () => {
    return <div>
        <section className="pb-20 lg:pt-8 xl:pt-0 block-plates relative overflow-x-clip">
            <h2 className="sr-only">
                Menu
            </h2>
            {/* <div className="plate_images_hover">
                        <img src="images/100pure.png">
                    </div> */}

            {/* <plates-effects template-directory-uri="https://thekacafe.com"> */}
            {/* <template v-slot:0=""> */}
            <div className="bottle_container">

                <div className="plate w-full h-full" data-index="0" data-pattern="outline_fill" data-text="" data-image="images/100pure.png">
                    <div className="plate w-full h-full" data-index="0" data-pattern="outline_fill" data-text="100% 
                            PURE KICK">
                        {/* <picture className="img-wrapper plate-target w-full h-full">
                                    <img loading="lazy" height="500" width="500" alt="" src={} className="max-h-full max-w-full object-contain">
                                </picture> */}
                        <picture className="img-wrapper plate-target w-full h-full glass_cup">
                            <img src={'https://i.pinimg.com/736x/e0/2e/42/e02e42dd44485518af86af24e36a22b8.jpg'} alt="yellow bottle" height="500" width="500" className="max-h-full max-w-full object-contain" />
                        </picture>
                    </div>
                </div>
                <div className="pure_image">
                    <img src={'/images/100pure.png'} alt="100% pure" className="plate_image_hover" />
                </div>
                {/* </template>
                        <template v-slot:1=""> */}
                <div className="plate w-full h-full white_cup" data-index="0" data-pattern="outline_fill" data-text="" data-image="images/richgold.png">
                    <div className="plate w-full h-full" data-index="1" data-pattern="outline_fill" data-text="RICH COLD 
                            & STRONG">
                        {/* <picture className="img-wrapper plate-target w-full h-full">
                                    <img loading="lazy" height="500" width="500" alt="Coofee ke Jawani" src="images/Orange-(Iski-Hit-Alag-Hai)-Light.png" className="max-h-full max-w-full object-contain">
                                </picture> */}
                        <picture className="img-wrapper plate-target w-full h-full">
                            <img src={'https://sinfullyspicy.com/wp-content/uploads/2024/04/5.jpg'} alt="orange bottle" height="500" width="500" className="max-h-full max-w-full object-contain" />
                        </picture>
                    </div>
                </div>
            </div>
            {/* </template>
                        <template v-slot:2=""> */}
            <div className="plate w-full h-full blue_bottle" data-index="0" data-pattern="outline_fill" data-text="" data-image="images/pyarboldness.png">
                <div className="plate w-full h-full" data-index="2" data-pattern="outline_fill" >
                    {/* <picture className="img-wrapper plate-target w-full h-full">
                                    <img loading="lazy" height="500" width="500" alt="Next Level" src="images/Blue-(Next-Level)-Medium.png" className="max-h-full max-w-full object-contain">
                                </picture> */}
                    <picture className="img-wrapper plate-target w-full h-full">
                        <img src={'tea5.png'} alt="blue bottle"
                            height="300" width="300" className="max-h-full max-w-full object-contain" />
                    </picture>
                </div>
            </div>
            {/* </template> */}
            {/* </plates-effects> */}

        </section>
    </div>
}

export default BottlesImage