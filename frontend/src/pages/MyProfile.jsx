import React from 'react'
import { assets } from '../assets/assets.js'
import { useContext,useEffect} from 'react'
import { AppContext } from '../context/AppContext.jsx'
import axios from 'axios'
import { toast } from 'react-toastify'


const MyProfile = () => {

  const { userProfile,setUserProfile,token,loadUserProfileData,backendUrl} = useContext(AppContext);

  const [image,setImage] = React.useState(null);

  //date format conversion function to convert dd-mm-yyyy to yyyy-mm-dd for input type date
  const toInputDate = (value = '') => {
        const s = value.trim();
        const m = s.match(/^(\d{2})-(\d{2})-(\d{4})$/); // dd-mm-yyyy
        if (m) return `${m[3]}-${m[2]}-${m[1]}`;
      return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
    };

  const updateUserProfileData = async () => {

    try{

          const formData = new FormData();
          formData.append('name', userProfile.name);
          formData.append('phone', userProfile.phone);
          formData.append('address', JSON.stringify(userProfile.address || {}));
          formData.append('gender', userProfile.gender);
          formData.append('dob', userProfile.dob);

          if(image){
            formData.append('image', image);
          }

          const response = await axios.post(`${backendUrl}/api/user/update-profile`, formData, {
            headers: {
              'Authorization': `Bearer ${token}`, 
            }
          });
              if (response.data.success) {
                await loadUserProfileData();
                setImage(null); 
                setIsEdit(false);
                toast.success(response.data.message || 'User profile updated successfully');
              }else{
                toast.error(response.data.message);
              }

      }catch(error){
        console.log(error);
        toast.error(error.response?.data?.message || 'Failed to update user profile');
      }
    }


  useEffect(() => {
        if(token){
          loadUserProfileData();
        }else{
          setUserProfile(null);
        }
      }, [token]);
  
  const [isEdit, setIsEdit] = React.useState(false);
  // const [userData, setUserData] = React.useState({
  //   name: 'John Doe',
  //   image: assets.profile_pic,
  //   email: 'john.doe@example.com',
  //   phone: '123-456-7890',
  //   address: {
  //     line1: '57th Street,NY 10001',
  //     line2: 'circle 2, New York, NY 10001'
  //   },
  //   gender: 'Male',
  //   dob: '1990-01-01',
  // });
  return userProfile && (
    <div className="max-w-lg flex flex-col gap-2 mx-auto  text-sm border border-gray-200 rounded-lg p-4">
      {
        isEdit
        ? <label htmlFor="image" className="cursor-pointer">
          <div className="inline-block relative curser-pointer">
            <img className="w-36 rounded opacity-75" src={image ? URL.createObjectURL(image) : userProfile.image} alt="" />
            <img  className="w-10 absolute bottom-10 right-12" src={image ? "" : assets.upload_icon} alt="" />
          </div>
          <input type="file" id="image" hidden onChange={(e)=>setImage(e.target.files[0])} />
        </label>
        : <img className="w-32 h-32 rounded-full" src={userProfile.image} alt="Profile" />
      }
      {
        isEdit
          ? <input className="bg-gray-50 text-3xl font-medium max-w-60 mt-4" type="text" value={userProfile.name} onChange={(e) => setUserProfile((prev) => ({ ...prev, name: e.target.value }))} />
          : <span className="text-3xl font-medium mt-4 text-neutral-800">{userProfile.name}</span>
      }
      <hr className="bg-gray-200 h-[1px] border-0" />
      <div>
        <p className="text-neutral-500 underline mt-3">CONTACT INFORMATION</p>
        <div className="grid grid-cols-2 gap-2 mt-3 text-neutral-700">
          <p className="font-medium">Email:</p>
          <p className="text-blue-500">{userProfile.email}</p>
          <p className="font-medium">Phone:</p>
          {
            isEdit
              ? <input className="bg-gray-100 max-w-52" type="text" value={userProfile.phone} onChange={(e) => setUserProfile((prev) => ({ ...prev, phone: e.target.value }))} />
              : <p className="text-blue-500">{userProfile.phone}</p>
          }
          <p className="font-medium">Address:</p>
          {
            isEdit
              ? <p>
                <input  className="bg-gray-50" type="text" value={userProfile.address.line1} onChange={(e) => setUserProfile((prev) => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} />
                <br />
                <input className="bg-gray-50" type="text" value={userProfile.address.line2} onChange={(e) => setUserProfile((prev) => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} />
              </p>
              :
              <p className="text-gray-500">{userProfile.address.line1}<br />{userProfile.address.line2}</p>
          }
        </div>
      </div>
      <div>
        <p className="text-neutral-500 underline mt-3">BASIC INFORMATION</p>
        <div className="grid grid-cols-2 gap-2 mt-3 text-neutral-700">
          <p className="font-medium">Gender:</p>
          {
            isEdit ?
              <select className='max-w-20 bg-gray-100' value={userProfile.gender} onChange={(e) => setUserProfile((prev) => ({ ...prev, gender: e.target.value }))}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              :
              <p className="text-gray-400">{userProfile.gender}</p>
          }
          <p className="font-medium">Date of Birth:</p>
          {
            isEdit ?
              <input className="bg-gray-100 max-w-28" type="date" value={toInputDate(userProfile.dob)} onChange={(e) => setUserProfile((prev) => ({ ...prev, dob: e.target.value }))} />
              :
              <p className="text-gray-400">{userProfile.dob}</p>
          }
        </div>
      </div>
      <div className="mt-10">
        {
          isEdit
            ? <button className="border border-[#5f6fff] font-medium py-2 px-8 rounded-full hover:bg-[#5f6fff] hover:text-white transition duration-300" onClick={() => updateUserProfileData()}>Save Information</button>
            : <button className="border border-[#5f6fff] font-medium py-2 px-8 rounded-full hover:bg-[#5f6fff] hover:text-white transition duration-300" onClick={() => setIsEdit(true)}>Edit</button>
        }
      </div>
    </div>
  )
}


export default MyProfile
