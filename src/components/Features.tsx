import aajtak from "../assets/Aj-Tak.png"
import sharktank from "../assets/Shark-Tank.png"
import indianExpress from "../assets/Indian-Epress.png"
import yourStory from "../assets/Your-Story.png"

const Features = () => {
    return <div>
        <section className="block-red-record overflow-hidden">
            <div className="container grid relative z-10 mt-48 mb-8 lg:my-30">
                <div className="col-span-12 text-red lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3">
                    <h2 className="text-clip-reveal display-4 text-center text-red" style={{ color: 'rgb(22 81 94)' }}>
                        WE STARTED IN 2017 TO REVOLUTIONISE<br />THE COFFEE INDUSTRY
                    </h2>

                    <div className="grid">
                        <div className="col-span-12 md:col-span-10 md:col-start-2 xl:col-span-8 xl:col-start-3">
                            <div className="h5 mt-4 text-center text-red md:mt-8 xl:mt-12">
                                <p>AS SEEN ON</p>

                            </div>
                        </div>
                    </div>
                    <div className="mt-2 flex flex-wrap justify-center align-item-center gap-x-8 gap-y-2">

                        {/* <a className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4" href="#" title="" target="_blank">
                                <img className="m-auto table w-full object-center" style={{width: '100%'}} src={} alt="">
                            </a> */}
                        <img src={aajtak} alt="aajtak" />
                        {/* <a className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4" href="#" title="" target="_blank">
                                <img className="m-auto table w-full object-center" style={{width: '100%'}} src="images/Shark-Tank.png" alt="">
                            </a> */}
                        <img src={sharktank} alt="sharktank" />
                        {/* <a className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4" href="#" title="" target="_blank">
                                <img className="m-auto table w-full object-center" style={{width: '100%'}} src="images/Indian-Epress.png" alt="">
                            </a> */}
                        <img src={indianExpress} alt="indianexpress" />
                        {/* <a className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4" href="#" title="" target="_blank">
                                <img className="m-auto table w-full object-center" style={{width: '100%'}} src="images/Your-Story.png" alt="">
                            </a> */}
                        <img src={yourStory} alt="yourstory" />
                    </div>
                </div>
            </div>
            <div className="mob_videos relative justify-center align-item-center">
                <div className="relative col-span-6 col-start-3 lg:col-span-3 lg:col-start-auto">
                    <div className="video-wrap  w-full">
                        {/* <video autoPlay="" muted="" loop="" className="aspect-[9/16] rounded-lg disable-play-button">
                                        <source src="images/video1.mp4" type="video/mp4">
                                      </video> */}
                    </div>
                </div>
                <div className="relative col-span-6 col-start-3 lg:col-span-3 lg:col-start-auto">
                    <div className="video-wrap w-full">
                        {/* <video autoPlay="" muted="" loop="" className="aspect-[9/16] rounded-lg disable-play-button">
                                        <source src="images/video3.mp4" type="video/mp4">
                                      </video> */}
                    </div>
                </div>
            </div>
            <div className="scroll-container gutenberg-auto-height relative">
                <div className="h-screen">
                    <div className="relative">
                        <div className="absolute top-1/2 -translate-y-1/2 max-w-full">
                            <div className=" partial-cinema-title flex flex-col gap-8 w-full">
                                <div className="cinema-title">
                                    <div className="inline-flex gap-4 mx-4 owow-sentence">
                                        <div className="flex">
                                            <div className="display-2 text-red !text-9xl flex items-center whitespace-nowrap">
                                                COFFEE&nbsp;

                                            </div>
                                            <div className="display-2 text-beige text-outline-red !text-9xl flex items-center whitespace-nowrap">
                                                KI JAWANI&nbsp;
                                                <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                            </div>
                                            <div className="display-2 text-red !text-9xl flex items-center whitespace-nowrap">
                                                NEXT&nbsp;

                                            </div>
                                            <div className="display-2 text-beige text-outline-red !text-9xl flex items-center whitespace-nowrap">
                                                LEVEL&nbsp;
                                                <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                            </div>
                                            <div className="display-2 text-red !text-9xl flex items-center whitespace-nowrap">
                                                PALANG&nbsp;

                                            </div>
                                            <div className="display-2 text-beige text-outline-red !text-9xl flex items-center whitespace-nowrap">
                                                TOD&nbsp;
                                                <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="cinema-title">
                                    <div className="inline-flex gap-4 mx-4 owow-sentence">
                                        <div className="flex">
                                            <div className="display-2 text-red !text-9xl flex items-center whitespace-nowrap">
                                                COFFEE&nbsp;

                                            </div>
                                            <div className="display-2 text-beige text-outline-red !text-9xl flex items-center whitespace-nowrap">
                                                KI JAWANI&nbsp;
                                                <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                            </div>
                                            <div className="display-2 text-red !text-9xl flex items-center whitespace-nowrap">
                                                NEXT&nbsp;

                                            </div>
                                            <div className="display-2 text-beige text-outline-red !text-9xl flex items-center whitespace-nowrap">
                                                LEVEL&nbsp;
                                                <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                            </div>
                                            <div className="display-2 text-red !text-9xl flex items-center whitespace-nowrap">
                                                PALANG&nbsp;

                                            </div>
                                            <div className="display-2 text-beige text-outline-red !text-9xl flex items-center whitespace-nowrap">
                                                TOD&nbsp;
                                                <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="cinema-title" data-offset="1">
                                    <div className="inline-flex gap-4 mx-4 owow-sentence">
                                        <div className="flex">
                                            <div className="display-2 text-red !text-9xl flex items-center whitespace-nowrap">
                                                COFFEE&nbsp;

                                            </div>
                                            <div className="display-2 text-beige text-outline-red !text-9xl flex items-center whitespace-nowrap">
                                                KI JAWANI&nbsp;
                                                <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                            </div>
                                            <div className="display-2 text-red !text-9xl flex items-center whitespace-nowrap">
                                                NEXT&nbsp;

                                            </div>
                                            <div className="display-2 text-beige text-outline-red !text-9xl flex items-center whitespace-nowrap">
                                                LEVEL&nbsp;
                                                <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                            </div>
                                            <div className="display-2 text-red !text-9xl flex items-center whitespace-nowrap">
                                                PALANG&nbsp;

                                            </div>
                                            <div className="display-2 text-beige text-outline-red !text-9xl flex items-center whitespace-nowrap">
                                                TOD&nbsp;
                                                <div className="h-4 w-4 rounded-full bg-red"></div>&nbsp;
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="container grid h-screen items-center">
                            <div className="relative col-span-12 md:col-span-6 md:col-start-4 md:py-12 lg:col-span-12 lg:col-start-1">
                                <div className="grid items-center">
                                    <div className="order-2 col-span-12 lg:col-span-6">
                                        <div className="img-wrap relative m-auto table h-auto w-full lg:w-3/4">
                                            <div className="circle-mask absolute top-1/2 left-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ backgroundColor: '#FBC21E' }}>
                                            </div>
                                            {/* 
                                                <img decoding="async" fetchpriority="high" src="images/rotate_bottle_new.png" alt="Red record" className="red-record relative h-auto" width="800" height="800" style={{margin: '0 auto'}}> */}
                                        </div>
                                    </div>

                                    <div className="order-1 hidden lg:block relative col-span-8 col-start-3 lg:col-span-3 lg:col-start-auto">
                                        <div className="video-wrap  w-full">
                                            {/* <vimeo-player
                                                    className="player-1 aspect-[9/16] rounded-lg disable-play-button"
                                                    autoPlay="true" loop="true" muted=""
                                                    url="https://player.vimeo.com/video/898143551">
                                                </vimeo-player> */}
                                            {/* <video autoPlay="" muted="" loop="" className="player-1 aspect-[9/16] rounded-lg disable-play-button">
                                                    <source src="images/video1.mp4" type="video/mp4">
                                                  </video> */}
                                        </div>
                                    </div>
                                    <div className="order-3 hidden lg:block relative col-span-8 col-start-3 lg:col-span-3 lg:col-start-auto">
                                        <div className="video-wrap -translate-y-[41vw] md:-translate-y-[20vw] lg:translate-y-0 absolute lg:relative top-0 left-1/2 lg:left-0 -translate-x-1/2 lg:-translate-x-0 w-full">
                                            {/* <vimeo-player
                                                    className="player-2 aspect-[9/16] rounded-lg disable-play-button"
                                                    autoPlay="true" loop="true" muted=""
                                                    url="https://player.vimeo.com/video/898143810">
                                                </vimeo-player> */}
                                            {/* <video autoPlay="" muted="" loop="" className="player-2 aspect-[9/16] rounded-lg disable-play-button">
                                                    <source src="images/video3.mp4" type="video/mp4">
                                                  </video> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
}

export default Features