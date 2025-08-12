import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import '../../../style/swiperStyle2.css'
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { useEffect, useRef, useState } from 'react';
import { getSlider } from '../../../services/api';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

function SliderMain() {
    const [data, setData] = useState([]);
    const swiperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        getSlider().then(res => setData(res));
    }, []);

    return (
        <div className="container mx-auto px-2 sm:px-0 py-6 text-center">
            <div id='slider' className="flex gap-1 flex-wrap sm:gap-4 md:justify-start relative z-20"
            >
                <button
                    onClick={() => { swiperRef.current?.slideToLoop(0); setActiveIndex(0); }}
                    className={`text-[11px] font-light md:text-base cursor-pointer transition py-2 ${activeIndex === 0 ? 'bg-[#00BAD3] sm:px-[15px] rounded-t-[10px] text-white' : 'text-gray-700 px-[1px]'}`}
                >
                    Kampanyalar
                </button>
                <button
                    onClick={() => { swiperRef.current?.slideToLoop(4); setActiveIndex(4); }}
                    className={`text-[11px] font-light md:text-base cursor-pointer transition py-2 ${activeIndex === 4 ? 'bg-[#00BAD3] sm:px-[15px] rounded-t-[10px] text-white' : 'text-gray-700 px-[1px]'}`}
                >
                    Aldın Aldın
                </button>
                <button
                    onClick={() => { swiperRef.current?.slideToLoop(8); setActiveIndex(8); }}
                    className={`text-[11px] font-light md:text-base cursor-pointer transition py-2 ${activeIndex === 8 ? 'bg-[#00BAD3] sm:px-[15px] rounded-t-[10px] text-white' : 'text-gray-700 px-[1px]'}`}
                >
                    Öne çıkanlar
                </button>
                <button
                    onClick={() => { swiperRef.current?.slideToLoop(12); setActiveIndex(12); }}
                    className={`text-[12px] font-light md:text-base cursor-pointer transition ${activeIndex === 12 ? 'bg-[#00BAD3] sm:px-[15px] rounded-t-[10px] text-white' : 'text-gray-700 px-[1px]'}`}
                >
                    Markalar
                </button>
            </div>
            <div>
                <Swiper
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    loop={true}
                    spaceBetween={30}
                    centeredSlides={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    pagination={{ clickable: true }}
                    navigation={{
                        nextEl: '.swiper-button-next-custom',
                        prevEl: '.swiper-button-prev-custom',
                    }}
                    modules={[Autoplay, Pagination, Navigation]}
                    className="mySwiper relative w-full 
                                h-[90px] xs:h-[120px] sm2:h-[150px] sm:h-[180px] 
                                md2:h-[210px] md:h-[240px] lg2:h-[280px] lg:h-[320px] 
                                xl:h-[369px] rounded-b-[15px] rounded-r-[15px] overflow-hidden"
                >
                    {
                        data.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="w-full h-full relative">
                                    <img
                                        src={item.img}
                                        className="w-full h-full object-cover block rounded-b-[15px] rounded-r-[15px]"
                                        alt=""
                                    />
                                </div>
                            </SwiperSlide>

                        ))
                    }
                    <div className="swiper-button-prev-custom absolute left-[-9px] top-1/2 transform -translate-y-1/2 z-10 w-[35px] h-[56px] bg-[#00BAD3] rounded-r-full flex items-center justify-center text-white text-xl cursor-pointer transition">
                        <IoIosArrowBack />
                    </div>
                    <div className="swiper-button-next-custom absolute right-[-8px] top-1/2 transform -translate-y-1/2 z-10  w-[35px] h-[56px] bg-[#00BAD3] rounded-l-full flex items-center justify-center  text-white text-xl cursor-pointer transition">
                        <IoIosArrowForward />
                    </div>

                </Swiper>
            </div>
        </div>
    );
}
export default SliderMain;
