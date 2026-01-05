import deliveryboy from "../assets/delivery_boy.png"
import zomato from "../assets/zomato.png"
import circletext from "../assets/circle_text.png"
import swiggy from "../assets/swiggy.png"

const DeliveryPartner = () =>{
    return <div>
<section className=" overflow-hidden">
                <div className="apply-py bg-red text-white" style={{backgroundColor: '#FBC21E'}}>
                    <div className="container">
                        <div className="grid grid-cols-12">
                            <div className="col-span-12 lg:col-span-8 lg:col-start-3">
                                <div>
                                    <div id="takeout-scroll-section" className="pointer-events-none">
                                        <div className="images relative p-[11.5%] flex">
                                            {/* <picture className="img-wrapper dp__menu_index">
                                                <img loading="lazy" height="1000" width="1000" alt="" src="images/delivery_boy.png" className="rounded-full object-cover w-full aspect-square object-cover">
                                            </picture> */}
                                            <picture className="img-wrapper dp__menu_index">
                                            <img src={deliveryboy} alt="deliveryboy"  height="1000" width="1000" className="rounded-full object-cover w-full aspect-square object-cover"/>
                                            </picture>
                                            {/* <picture className="img-wrapper ">
                                                <img loading="lazy" height="1000" width="1000" alt="" src="images/circle_text.png" className="absolute top-0 left-0 w-full aspect-square circle-text-spin object-cover">
                                            </picture> */}
                                            <picture className="img-wrapper ">
                                            <img src={circletext} alt="circletext" height="1000" width="1000" className="absolute top-0 left-0 w-full aspect-square circle-text-spin object-cover"/>
                                            </picture>
                                        </div>
                                    </div>

                                    <div className="mt-8 flex flex-wrap justify-center gap-x-2 gap-y-2 md:mt-12">

                                        {/* <a className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4" href="https://www.zomato.com/ahmedabad/theka-mani-nagar" title="" target="_blank">
                                            <img className="m-auto table h-full w-full object-center" style={{width: '100%'}} src="images/zomato.png" alt="">
                                        </a> */}
                                        <a href="" className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4">
<img src={zomato} alt="zomato" />
                                        </a>
                                        {/* <a className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4" href="https://www.swiggy.com/restaurants/theka-jagabhai-park-maninagar-ahmedabad-216701" title="" target="_blank">
                                            <img className="m-auto table h-full w-full object-center" style={{width: '100%'}} src="images/swiggy.png" alt="">
                                        </a> */}
                                        <a href="" className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4" >
<img src={swiggy} alt="swiggy" />

                                        </a>
                                    </div>

                                    <div className="mt-4 flex justify-center md:mt-6">
                                        <span className="h5 text-center font-heading text-lg text-red">Pick your favorite
                                            Delivery Partner</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
    </div>
}


export default DeliveryPartner