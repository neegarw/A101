import { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { register as postRegisterApi } from "../services/api";
import { Cookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function RegisterModal({ onClose, openLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const cook = new Cookies();
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();

        if (password.length < 8) {
            toast.error("Şifre en az 8 karakterden oluşmalıdır.");
            return;
        }

        const user = {
            username,
            password,
            role: "USER",
        };

        postRegisterApi(user)
            .then(res => {
                cook.set('token', res.token);
                cook.set('status', res.status);
                toast.success("Kayıt başarılı! Giriş yapılıyor...");
                navigate('/user');
            })
            .catch(e => {
                const errorMessage = e?.response?.data?.message;

                if (errorMessage?.includes("Username already exists")) {
                    toast.error("Bu kullanıcı adı zaten mevcut.");
                } else {
                    toast.error("Beklenmeyen bir hata oluştu.");
                }
            });
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center z-5000">
            <div className="absolute inset-0 bg-black" style={{ opacity: 0.5 }}></div>

            <div className="bg-white rounded-xl shadow-lg w-[90%] max-w-md p-6 relative z-10">
                <button onClick={onClose} className="absolute top-3 right-3 text-gray-600 hover:text-black">
                    <X size={24} />
                </button>

                <h2 className="text-xl font-semibold mb-4 text-center">Kayıt Ol</h2>
                <p className="text-sm text-gray-600 text-center mb-6">Yeni bir hesap oluşturun.</p>

                <form onSubmit={handleRegister} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Kullanıcı adı"
                        className="border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Şifre (En az 8 karakter)"
                            className="border border-gray-300 rounded-full px-4 py-2 pr-10 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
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
                        className="bg-green-600 text-white rounded-full py-2 font-semibold hover:bg-green-700"
                    >
                        Kayıt Ol
                    </button>
                </form>

                <div className="text-center mt-4 text-sm">
                    Zaten bir hesabınız var mı?{" "}
                    <button
                        onClick={() => {
                            onClose();
                            openLogin();
                        }}
                        className="text-blue-600 hover:underline font-medium"
                    >
                        Giriş Yap
                    </button>
                </div>
            </div>
        </div>
    );
}
