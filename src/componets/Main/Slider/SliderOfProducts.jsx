import { Swiper, SwiperSlide } from 'swiper/react';
import '../../../style/swiperStyle3.css'
import { IoIosArrowForward } from "react-icons/io";

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Navigation } from 'swiper/modules';
import Card from '../../Card/Card';
import { Link } from 'react-router-dom';

function Slider2({data, img, title}) {
    return (
        <>
            <div className="container mx-auto">
                <div className="flex justify-between py-2 px-[10px]">
                    <span className="text-[#333]">{title}</span>
                    <span className="flex items-center text-[#00BAD3]">
                        <Link>Tümünü gör</Link>
                        <span><IoIosArrowForward /></span>
                    </span>
                </div>
                <div className='flex lg:hidden px-[10px] justify-between'>
                    <Swiper
                        spaceBetween={8}
                        centeredSlides={false}
                        navigation={true}
                        modules={[Pagination, Navigation]}
                        className="mySwiper3 rounded-[15px]"
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                            },
                            320: {
                                slidesPerView: 2,
                            },
                            480: {
                                slidesPerView: 2,
                            },
                            640: {
                                slidesPerView: 3, 
                            },
                            768: {
                                slidesPerView: 4,
                            },
                            1024: {
                                slidesPerView: 5,
                            },
                            1280: {
                                slidesPerView: 6,
                            },
                        }}

                    >
                        <SwiperSlide>
                            <div className='w-[160px] p-0'>
                                <img
                                    className='w-full h-[340px] object-cover rounded-[15px]'
                                    src={img}
                                    alt=""
                                />
                            </div>
                        </SwiperSlide>

                        {data?.map((item) => (
                            <SwiperSlide className='w-[160px] mx-auto' key={item.id}>
                                <Card {...item} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <div className='container mx-auto gap-5 hidden lg:flex'>
                    <div className='w-[200px]'>
                        <img className='w-full h-[340px] object-cover rounded-[15px]' src={img} alt="" />
                    </div>
                    <Swiper
                        spaceBetween={10}
                        centeredSlides={false}
                        navigation={true}
                        modules={[Pagination, Navigation]}
                        className="mySwiper3 w-full xl:w-[1130px] lg:w-[940px] mx-[10px] rounded-[15px]"
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                            },
                            320: {
                                slidesPerView: 2,
                            },
                            480: {
                                slidesPerView: 2,
                            },
                            640: {
                                slidesPerView: 3, 
                            },
                            768: {
                                slidesPerView: 4,
                            },
                            1024: {
                                slidesPerView: 5,
                            },
                            1280: {
                                slidesPerView: 6,
                            },
                        }}

                    >
                        {data?.map((item) => (
                            <SwiperSlide key={item.id}>
                                <Card {...item} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </>
    );
}
export default Slider2
