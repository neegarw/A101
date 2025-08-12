import { useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const Footer = () => {
    const sections = [
        {
            title: "Site Haritası",
            links: [
                'Ana Sayfa',
                'Kampanyalar',
                'Hakkımızda',
                'Bilgi Toplumu Hizmetleri',
                'Kişisel Verilerin Korunması',
                'İletişim',
                'İşlem Rehberi'
            ],
        },
        {
            title: "Özel Sayfalar",
            links: [
                'Aldın Aldın',
                'Aldın Aldın Ekstra',
                'Haftanın Yıldızları',
                'Ucuzun da Ucuzu Fiyatlar',
                'Çeyiz Alışverişi',
                'Kamp Alışverişi',
                'Mobilya Alışverişi'

            ],
        },
        {
            title: "Aldın Aldın",
            links: [
                'Elektronik',
                'Ev & Yaşam',
                'Anne & Bebek & Oyuncak',
                'Kozmetik & Kişisel Bakım',
                'Oto Bahçe & Yapı',
                'Giyim & Aksesuar',
                'Kitap & Kırtasiye'
            ],
        },
        {
            title: "En Çok Satanlar",
            links: [
                'Televizyon',
                'Cep Telefonu',
                'Beyaz Eşya',
                'Bilgisayar',
                'Elektrikli Ev Aletleri',
                'Mobilya',
                'Bebek Bezi'
            ],
        },
        {
            title: "Yardım",
            links: [
                'Sipariş Takip',
                'Popüler Sorular',
                'İptal - İade',
                'Kargo & Teslimat',
                'Sipariş',
                'Üyelik',
                'Ödeme',
                'Fatura',
                'Ürün Özellikleri',
                'Hediye Çeki & Kampanya',
                'İletişim',
                'Bize Ulaşın',
                'Müşteri Hizmetleri',
                'Hadi Yanındaki Banka'
            ],
        },
        {
            title: "Sözleşmeler",
            links: [
                'Üyelik Sözleşmesi',
                'Mesafeli Satış Sözleşmesi',
                'Ön Bilgilendirme Formu',
                'Açık Rıza Metni',
                'Kişisel Verilerin Korunması',
                'Aydınlatma Metni',
                'İş Sağlığı ve Güvenliği Politikası',
                'Çevre Politikası',
                'İptal-İade Koşulları',
                'Cayma Hakkı Kullanım Şartları',
                'Müşteri Danışma Hattı Aydınlatma Metni'
            ],
        },
        {
            title: "Popüler Kategoriler",
            links: [
                'Telefon & Aksesuar',
                'Televizyon & Ses Sistemi',
                'Bilgisayar & Tablet',
                'Anne & Bebek & Oyuncak',
                'Kozmetik & Kişisel Bakım',
                'Ev & Yaşam',
                'Giyim & Aksesuar',
                'Oto & Bahçe & Yapı',
                'Mobilya',
                'Mutfak',
                'Spor & Outdoor'
            ],
        },
        {
            title: "Popüler Markalar",
            links: [
                'Apple',
                'Adidas',
                'Arzum',
                'Birkenstock',
                'Braun',
                'Calvin Klein',
                'Crocs',
                'Columbia',
                'Golden Goose',
                'Philips',
                'New Balance',
            ],
        },
    ];

    const [openSections, setOpenSections] = useState([]);

    const toggleSection = (index) => {
        if (openSections.includes(index)) {
            setOpenSections(openSections.filter((i) => i !== index)); 
        } else {
            setOpenSections([...openSections, index]);
        }
    };

    return (
        <footer className="p-6 bg-white border-t border-1 border-gray-200">
            <div className="container mx-auto mb-18">
                {/* Desktop Grid */}
                <div className="hidden md:grid md:grid-cols-4 gap-6">
                    {sections.map((section, index) => (
                        <div key={index} className="flex flex-col space-y-4">
                            <h2 className="text-[14px] cursor-pointer">
                                <span className="text-[#00BAD3]">{section.title}</span>
                            </h2>
                            <div className="flex flex-col space-y-2 text-sm dark:text-gray-600">
                                {section.links.map((link, i) => (
                                    <a key={i} href="#" className="cursor-pointer">
                                        {link}
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile Accordion - Alt-alta */}
                <div className="md:hidden space-y-4">
                    {sections.map((section, index) => (
                        <div key={index} className="border-b border-gray-200 pb-2">
                            <button
                                onClick={() => toggleSection(index)}
                                className="w-full flex justify-between items-center py-2"
                            >
                                <span className="text-[#00BAD3] cursor-pointer">{section.title}</span>
                                <span className="text-[10px]">
                                    {openSections.includes(index) ? <IoIosArrowUp /> : <IoIosArrowDown />}
                                </span>
                            </button>

                            {openSections.includes(index) && (
                                <div className="pl-2 mt-2 flex flex-col space-y-2 text-sm dark:text-gray-600">
                                    {section.links.map((link, i) => (
                                        <a key={i} href="#" className="cursor-pointer">
                                            {link}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-center px-6 pt-12 text-sm">
                    <span className="dark:text-gray-600">
                       © 2025 A101 Ekstra
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
