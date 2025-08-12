import { TbTruckDelivery } from "react-icons/tb"
import SliderMain from "./Slider/SliderMain"
import ImagesLinks from "./ImagesLinks"
import Story from "./Story"
import SliderOfProducts from "./Slider/SliderOfProducts"
import { getAllProducts, getProdbyDiscount } from "../../services/api"
import { useEffect, useState } from "react"
import ImagesBottom from "./ImagesBottom"
import SliderTop from "./Slider/SliderTop"

function Main() {
  const [data, setData] = useState()
  const [data2, setData2] = useState()
  const [data3, setData3] = useState()
  const [data4, setData4] = useState()
  const [data5, setData5] = useState()
  const [data6, setData6] = useState()
  const [data7, setData7] = useState()
  useEffect(() => {
    getProdbyDiscount().then(res => setData(res.products))
    getAllProducts(20, 1).then(res => setData2(res.products))
    getAllProducts(20, 6).then(res => setData3(res.products))
    getAllProducts(20, 52).then(res => setData4(res.products))
    getAllProducts(20, 55).then(res => setData6(res.products))
    getAllProducts(20, 68).then(res => setData5(res.products))
    getAllProducts(20, 20).then(res => setData7(res.products))

  }, [])
  return (
    <div >
      <div className="bg-[#F4F6FA] relative">
        <SliderTop />
        <SliderMain />
        <div className="text-[#02B3C8] text-[14px] flex items-center gap-1 container mx-auto px-4 justify-center">
          <TbTruckDelivery className="text-[20px]" />
          <span>500 Tl üzeri alışverişlerinizde ücretsiz karqo!</span>
        </div>
        <ImagesLinks />
        <SliderOfProducts data={data} img={"https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/683420b0080027000838de94/reco(18).jpg?width=164"} />
        <SliderOfProducts data={data2} img="https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68249ef300145b0008a2dd91/reco1.jpg?width=164" title={'Telefon & Aksesuar'} />
        <Story />
        <SliderOfProducts data={data3} img="https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68376666ad9a7000089aded2/Frame48925.jpg?width=164" title={'Televizyon'} />
        <SliderOfProducts data={data7} img="https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68376666ad9a7000089aded3/Frame48926.jpg?width=164" title={'29 Mayıs Aldın Aldın Ekstra'} />
        <div className="container mx-auto py-2 px-2 sm:px-0">
          <div className="w-full h-[200px] md:h-[300px] ">
            <img className="w-full hidden md:block rounded-xl" src="https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/682c4e004d9f050008a4ff04/web-banner.jpg?width=728" alt="" />
            <img className="w-full block md:hidden rounded-xl" src="https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/682c4e004d9f050008a4feff/mobil.jpg?width=500" alt="" />
          </div>
        </div>
        <SliderOfProducts data={data6} img="https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/682c584286c44d00080c089e/RECO-5.jpg?width=164" title={'Kadın Giyim'} />
        <SliderOfProducts data={data4} img="https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/682c584286c44d00080c089b/RECO-2.jpg?width=164" title={'Kadın Ayakkabı & Terlik'} />
        <SliderOfProducts data={data5} img="https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/682c584286c44d00080c089c/RECO-3.jpg?width=164" title={'Erkek Ayakkabı & Terlik'} />
        <ImagesBottom />
      </div>
    </div>
  )
}

export default Main