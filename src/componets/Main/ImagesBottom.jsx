import { Link } from "react-router-dom";

function ImagesBottom() {
    const imgagesMobile = [
        { id: '31', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68375ff6d9af0f0008f18143/Frame49294.jpg?width=500' },
        { id: '44', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68375ff6d9af0f0008f18142/Frame49293.jpg?width=500' },
        { id: '56', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68375ff6d9af0f0008f18141/Frame49276.jpg?width=500' },
        { id: '1', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662b3cb99eb4a00081c723d/02.mobile-6.jpg?width=500' },
        { id: '2', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662b3cb99eb4a00081c7239/02.mobile-2.jpg?width=500' },
        { id: '7', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662b3cb99eb4a00081c723a/02.mobile-3.jpg?width=500' },
        { id: '30', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662b3cb99eb4a00081c723e/02.mobile-7.jpg?width=500' },
        { id: '8', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662b3cb99eb4a00081c723c/02.mobile-5.jpg?width=500' },
        { id: '99', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662b3cb99eb4a00081c723b/02.mobile-4.jpg?width=500' },
        { id: '103', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662b3cb99eb4a00081c7237/02.mobile.jpg?width=500' },
        { id: '67', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662b3cb99eb4a00081c7238/02.mobile-1.jpg?width=500' },
        { id: '81', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6836cdae678b750008e895a9/mobil(215).jpg?width=500' },
        { id: '27', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/66bf277f94bc180008b3f0f3/mobil2(1).jpg?width=500' },
    ]
    const imagesDesktop = [
        { id: '31', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68376005d9af0f0008f18146/singleSoftBanner-4.jpg?width=976' },
        { id: '44', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68376005d9af0f0008f18145/singleSoftBanner-3.jpg?width=976' },
        { id: '56', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/68376005d9af0f0008f18144/singleSoftBanner-2.jpg?width=976' },
        { id: '1', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662c45c99eb4a00081c7245/singleSoftBanner-6.jpg?width=976' },
        { id: '2', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662c45c99eb4a00081c7241/singleSoftBanner-2.jpg?width=976' },
        { id: '7', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662c45c99eb4a00081c7242/singleSoftBanner-3.jpg?width=976' },
        { id: '30', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662c45c99eb4a00081c7246/singleSoftBanner-7.jpg?width=976' },
        { id: '8', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662c45c99eb4a00081c7244/singleSoftBanner-5.jpg?width=976' },
        { id: '99', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662c45c99eb4a00081c7243/singleSoftBanner-4.jpg?width=976' },
        { id: '103', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662c45c99eb4a00081c723f/singleSoftBanner.jpg?width=976' },
        { id: '67', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6662c45c99eb4a00081c7240/singleSoftBanner-1.jpg?width=976' },
        { id: '81', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6836cdae678b750008e895aa/web(333).jpg?width=976' },
        { id: '27', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/66bf277f94bc180008b3f0f7/web1(1).jpg?width=976' },
        { id: '77', img: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/66bf277f94bc180008b3f0f6/web2(1).jpg?width=976' },
    ]

    return (
        <>
            <div className="container mx-auto flex md:hidden flex-col gap-2 px-3">
                {imgagesMobile.map((item, index) => (
                    <Link
                        to={`/filterPage/${item.id}`}
                        key={index}
                        className="w-full h-[190px] md:h-[220px]"
                    >
                        <img
                            className="rounded-xl w-full h-full object-cover"
                            src={item.img}
                            alt={`img${item.id}`}
                        />
                    </Link>
                ))}
            </div>
            <div className="container mx-auto hidden md:flex flex-col gap-2">
                {imagesDesktop.map((item, index) => (
                    <Link
                        to={`/filterPage/${item.id}`}
                        key={index}
                        className="w-full md:h-[290px]"
                    >
                        <img
                            className="rounded-xl w-full h-full object-cover"
                            src={item.img}
                            alt={`img${item.id}`}
                        />
                    </Link>
                ))}
            </div>
        </>
    );

}

export default ImagesBottom