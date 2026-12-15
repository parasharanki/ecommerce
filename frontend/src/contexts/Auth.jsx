import { useEffect,useState,createContext,useContext } from "react";
import instance from "../axios";


const authContext =createContext();

function Auth ({ children}){

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(
        () =>{
            checkLoginStatus();
        },
        []
    );

    async function checkLoginStatus(){
        try{
            const response = await instance.get("/auth/me");
            if (response.status === 200) 
                setIsLoggedIn(true);
        }
        catch (error){

            setIsLoggedIn(false)

        }
    }
async function handleLogout(){
    try{
        await instance.post("/auth/logout",{
            withCredentials: true,
        })
        setIsLoggedIn(false);
        windows.location.href = "/";
    }
    catch(error){
        console.log(error.message)
    }


}

    return(
        <authContext.Provider value={{isLoggedIn,checkLoginStatus}}>
{children}
        </authContext.Provider>
    )

}
export function useAuth(){
    return useContext(authContext)
}

export default Auth;