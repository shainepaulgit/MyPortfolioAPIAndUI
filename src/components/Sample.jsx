import { createContext, useContext, useState } from "react";

const CommonData = createContext();
export const useCommonData = () => useContext(CommonData);

export const CommonDataProvider = ({children}) =>{
    const userData = {
        name: "Shaine Paul",
        role: "Developer",
        email: "shainepaulm@gmail.com",
        userName: "shainepaulm"
    }
    const [number, setNumber] = useState(0);
    const countNumber = () =>{
        setNumber(number + 1);
        console.log("Number:", number);
    };
    return(
        <CommonData.Provider value={{userData,countNumber, number}}>
            {children}
        </CommonData.Provider>
    );
}