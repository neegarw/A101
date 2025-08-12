
const socialPlatforms = [
  {
    name: 'WhatsApp',
    iconSrc: 'https://icon2.cleanpng.com/20240205/zze/transparent-whatsapp-logo-green-circle-with-white-arrow-and-whatsapp-1710885812944.webp',
    getUrl: (message, shareLink) => `https://wa.me/?text=${encodeURIComponent(message)}`
  },
  {
    name: 'Telegram',
    iconSrc: 'https://toppng.com/uploads/preview/telegram-logo-png-transparent-images-116615512527bijxvwcdq.png',
    getUrl: (message, shareLink) => `https://t.me/share/url?url=${encodeURIComponent(shareLink)}&text=${encodeURIComponent(message)}`
  },
  {
    name: 'Facebook',
    iconSrc: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Facebook_Logo_2023.png',
    getUrl: (message, shareLink) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareLink)}`
  },
  {
    name: 'Instagram',
    iconSrc: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Instagram_icon.png/2048px-Instagram_icon.png',
    getUrl: () => `https://www.instagram.com/`
  },
];

export default function ShareModal({ message, shareLink, onClose }) {
  return (
    <>
      <div
        className="fixed inset-0 bg-black opacity-50 z-4000000"
        onClick={onClose}
      />
      <div className="fixed bottom-0 left-0 w-full bg-white rounded-t-2xl p-4 z-5000000 flex flex-col items-center">
        <hr className="w-12 h-1 bg-gray-300 rounded mb-4" />
        <h2 className="text-lg font-semibold mb-4">Paylaş</h2>
        <div className="flex gap-6">
          {socialPlatforms.map(({ name, iconSrc, getUrl }) => (
            <a
              key={name}
              href={getUrl(message, shareLink)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center"
            >
              <img src={iconSrc} alt={name} className="w-6 h-6" />
              <span className="text-sm mt-1">{name}</span>
            </a>
          ))}
        </div>
        <button onClick={onClose} className="mt-4 text-red-500">Kapat</button>
      </div>
    </>
  );
}
