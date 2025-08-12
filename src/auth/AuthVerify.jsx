import { useEffect, useState } from "react"
import { Cookies } from "react-cookie"
import { verifyToken } from "../services/api"

function AuthVerify() {
    const cook = new Cookies()
    const [auth, setAuth] = useState(false)
    useEffect(() => {
        if(cook.get('token')&& cook.get('status')){
            verifyToken().then(res=>{
                setAuth(res.status)
            })
        }
    }, [])
    console.log(auth);
    
    return (
        <>
        </>
    )

}

export default AuthVerify