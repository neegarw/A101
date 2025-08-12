import { Link } from "react-router-dom"

const dataDesktop = [
    { id: '1', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/65c1607b54cce800084efa5d/aaa.png?width=300' },
    { id: '2', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/665969109a216f00085028a0/web.png?width=300' },
    { id: '3', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/65c1607b54cce800084efa5f/hy.png?width=300' },
    { id: '4', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/65c1607b54cce800084efa5c/10tl.png?width=300' }
]
const dataMobile = [
    { id: '1', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/65ce14d50578ec0008e88c08/aldin-aldin.png?width=300' },
    { id: '2', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/66598a9594872c0008e8f507/1(1).png?width=300' },
    { id: '3', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/65ce14d50578ec0008e88c0a/haftanin-yildizlari.png?width=300' },
    { id: '4', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/65ce14d50578ec0008e88c07/10TL-ve-uzeri.png?width=300' }
]
function ImagesLinks() {
    return (
        <>
            <div className="container mx-auto flex justify-around items-center md:hidden pt-[25px]">
                {
                    dataMobile.map(item => (
                        <Link key={item.id} className="w-[20%] h-[70px]">
                            <img src={item.img} alt="" />
                        </Link>
                    ))
                }
            </div>
            <div className="container mx-auto md:flex justify-between items-center hidden py-[25px]">
                {
                    dataDesktop.map(item => (
                        <Link key={item.id} className="w-[20%] h-[70px]">
                            <img src={item.img} alt="" />
                        </Link>
                    ))
                }
            </div>
        </>
    )
}

export default ImagesLinks