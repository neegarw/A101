import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import '../../../style/swiperStyle.css'
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Link } from 'react-router-dom';



function SliderTop() {
    const slider = [
        { id: '48', ad: 'Mobilya Alışverişi', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/67988346f1eea8000841b380/200x200px(11).jpg?width=80' },
        { id: '2', ad: 'Beyaz Eşya', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/679375d71c954e00082eb00d/dfg.jpg?width=80' },
        { id: '21', ad: 'Klima', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6704d5ec6ba3a100086ecde4/klima.jpg?width=80' },
        { id: '1', ad: 'Cep Telefonu', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6568dde59dd930000891ea1a/CepTelefonu.jpeg?width=80' },
        { id: '27', ad: 'Elektronik', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6568dde59dd930000891ea1b/Elektronik.jpeg?width=80' },
        { id: '18', ad: 'Elektrikli Ev Aletleri', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6568dde59dd930000891ea21/K%C3%BC%C3%A7%C3%BCkEvAletleri.jpeg?width=80' },
        { id: '30', ad: 'Mutfak', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6568dde5cdf7e600094844d2/Mutfak.jpeg?width=80' },
        { id: '66', ad: 'Kadın Spor Ayakkabı', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6568dde59dd930000891ea20/Kad%C4%B1nSporAyakkab%C4%B1.jpeg?width=80' },
        { id: '77', ad: 'Kozmetik & Kişisel Bakım', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6568dde59dd930000891ea1e/Frame48700.jpeg?width=80' },
        { id: '69', ad: 'Erkek Spor Ayakkabı', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6568dde59dd930000891ea1c/ErkekSporAyakkab%C4%B1.jpeg?width=80' },
        { id: '130', ad: 'Kitap & Kırtasiye', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6568dde59dd930000891ea1f/Frame48701.jpeg?width=80' },
        { id: '85', ad: 'Çanta & Valiz', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6568dde59dd930000891ea19/Bavul.jpeg?width=80' },
        { id: '110', ad: 'Anne & Bebek & Oyuncak', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6568dde59dd930000891ea18/AnneBebek.jpeg?width=80' },
        { id: '29', ad: 'Teknoloji Seninle', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68343d2b0d57bc0008c0ab90/200x200px.jpg?width=80' },
        { id: '95', ad: 'Tüm Ürünlerde Vade Farkın...', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/681af5d090d9ce000935142f/200x200.jpg?width=80' },
        { id: '43', ad: 'Hadi ile 1.000 TL Kazan!', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6810adc0e855770008d866a6/200x200.jpg?width=80' },
        { id: '32', ad: 'Kahve ve Kahve Makinelerinde...', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6830cf3d976cef0008b89f5b/200x200px.jpg?width=80' },
        { id: '72', ad: 'Maxi Puan Kampanyası', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68126e9b6cf03e0008588189/200x200px.jpg?width=80' },
        { id: '87', ad: 'A101 ile Hep Ucuz', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/67dd1a8621c39f000812e0e7/1(76).jpg?width=80' },
        { id: '99', ad: 'Hadi ile 750 TL', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/67cff34ef414b10008d4a546/200x200px.jpg?width=80' },
        { id: '100', ad: 'Kamp Alışverişi', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/66868cdfd481d80008881cbe/200x200px.jpg?width=80' },
    ];
    const [swiperRef, setSwiperRef] = useState(null);

    let appendNumber = 4;
    let prependNumber = 1;

    const prepend2 = () => {
        swiperRef.prependSlide([
            '<div class="swiper-slide">Slide ' + --prependNumber + '</div>',
            '<div class="swiper-slide">Slide ' + --prependNumber + '</div>',
        ]);
    };

    const prepend = () => {
        swiperRef.prependSlide(
            '<div class="swiper-slide">Slide ' + --prependNumber + '</div>'
        );
    };

    const append = () => {
        swiperRef.appendSlide(
            '<div class="swiper-slide">Slide ' + ++appendNumber + '</div>'
        );
    };

    const append2 = () => {
        swiperRef.appendSlide([
            '<div class="swiper-slide">Slide ' + ++appendNumber + '</div>',
            '<div class="swiper-slide">Slide ' + ++appendNumber + '</div>',
        ]);
    };
    return (
        <>
            <div className="relative z-10 container mx-auto py-3">
                <div className="absolute left-0 top-0 w-10 h-full z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #f4f6fa, rgba(244, 246, 250, 0.7), transparent)' }}></div>
                <div className="absolute right-0 top-0 w-10 h-full z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #f4f6fa, rgba(244, 246, 250, 0.7), transparent)' }}></div>

                <Swiper
                    onSwiper={setSwiperRef}
                    slidesPerView={6}
                    spaceBetween={20}
                    loop={true}
                    centeredSlides={false}
                    navigation={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}

                    modules={[Autoplay, Pagination, Navigation]}
                    className="mySwiper1 w-full h-[130px]"
                    breakpoints={{
                        290: { slidesPerView: 3, spaceBetween: 10 },
                        320: { slidesPerView: 4, spaceBetween: 10 },
                        768: { slidesPerView: 7, spaceBetween: 15 },
                        1280: { slidesPerView: 10, spaceBetween: 25 },
                        1536: { slidesPerView: 10, spaceBetween: 30 },
                    }}

                >
                    {slider.map((item) => (
                        <SwiperSlide key={item.id}>
                            <Link
                                to={`filterPage/${item.id}`}
                                className="flex flex-col items-center gap-2 cursor-pointer"
                            >
                                <img
                                    src={item.img}
                                    className="w-[90px] h-[90px] object-contain rounded-[14px]"
                                    alt={item.ad}
                                />
                                <span className="text-xs font-medium whitespace-normal text-center w-[90px]">{item.ad}</span>
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </>
    )
}

export default SliderTop