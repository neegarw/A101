import { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { login as postLoginApi } from "../services/api";
import toast from "react-hot-toast";
import { Cookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

export default function LoginModal({ onClose, openRegister }) {
    const initihalObj = {
        username: '',
        password: ''
    }
    const [obj, setObj] = useState(initihalObj)
    const cook = new Cookies()
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()

    function handleLogin(e) {
        e.preventDefault();
        postLoginApi(obj)
            .then(res=>{
                console.log(res);
                cook.set('token', res.token)
                cook.set('status', res.status)
                navigate('/user')
            })
            .catch(e => {
                if (e.status == 401) {
                    toast.error('Kullanıcı adı ve ya şifre yalnış!')
                } else {
                    toast.error('Beklenilmeyen hata')
                    setObj(initihalObj)

                }
            })
    }

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const [showLoginModal, setShowLoginModal] = useState(false);
    const openLoginModal = () => setShowLoginModal(true);
    const closeLoginModal = () => setShowLoginModal(false);
    return (
        <div
            className="fixed inset-0 flex items-center justify-center z-5000"
            onClick={handleOverlayClick}
        >
            <div className="absolute inset-0 bg-black" style={{ opacity: 0.5 }}></div>

            <div className="bg-white rounded-xl shadow-lg w-[90%] max-w-md p-6 relative z-10">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-600 hover:text-black"
                >
                    <X size={24} />
                </button>

                <h2 className="text-xl font-semibold mb-4 text-center">Giriş Yap</h2>
                <p className="text-sm text-gray-600 text-center mb-6">
                    Kullanıcı adınızı ve şifrenizi giriniz.
                </p>

                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Kullanıcı adı"
                        className="border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={obj.username}
                        onChange={(e) => setObj({ ...obj, username: e.target.value })}
                        required
                    />
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Şifre"
                            className="border border-gray-300 rounded-full px-4 py-2 pr-10 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={obj.password}
                            onChange={(e) => setObj({ ...obj, password: e.target.value })}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    <button
                        type="submit"
                        className="bg-blue-600 text-white rounded-full py-2 font-semibold hover:bg-blue-700"
                    >
                        Giriş Yap
                    </button>
                </form>

                <div className="text-center mt-4 text-sm">
                    Hesabınız yok mu?{" "}
                    <button
                        onClick={() => {
                            onClose();
                            openRegister();
                        }}
                        className="text-blue-600 hover:underline font-medium"
                    >
                        Kayıt Ol
                    </button>
                </div>


            </div>
        </div>
    );
}
