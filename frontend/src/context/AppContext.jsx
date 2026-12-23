import { createContext, useState,useEffect } from 'react'
import {doctors} from '../assets/assets.js'
import axios from 'axios'
import { toast } from 'react-toastify'


export const AppContext = createContext()

const AppContextProvider = (props) => {  
    
    const currencySymbol = '$'
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [doctors,setDoctors] = useState([])
    const [token,SetToken] = useState(localStorage.getItem('token') || null)
    const [userProfile,setUserProfile] = useState(null);

    const getDoctors =async() => {
        try{
            const response = await axios.post(`${backendUrl}/api/doctor/get-all-doctors`)
            if(response.data.success){
                setDoctors(response.data.doctors)
            }
        }catch(error){
            toast.error(response.data.message || 'Failed to fetch doctors');
        }
    }


    const loadUserProfileData = async () => {
        try {
            const response = await axios.get(`${backendUrl}/api/user/get-profile`, {    
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.data.success) {
                setUserProfile(response.data.user);
            }
        } catch (error) {
            toast.error(response.data.message || 'Failed to fetch user profile');
        }
    };


    const value = {
        doctors,
        currencySymbol,
        backendUrl,
        token,
        SetToken,
        setDoctors,
        getDoctors,
        loadUserProfileData,
        userProfile,
        setUserProfile
    }


 

    
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
export default AppContextProvider

