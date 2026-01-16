import React, { useEffect} from 'react'
import Header from '../Components/Header'
import { Outlet, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { BASE_URL } from '../utils/constant'
import { useDispatch, useSelector } from 'react-redux'
import { addUser, removeUser } from '../utils/userSlice'

const AppLayout = () => {
  const{user}=useSelector((state)=>state.user)
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const fetchUser=async()=>{
    if(user)return;
    try {
       const res=await axios.get(BASE_URL+"user/view",{withCredentials:true});
       dispatch(addUser(res.data.data))
    } catch (error) {
      if(error.status===401){
      navigate("/auth")}
       dispatch(removeUser());
       console.error(error.message)
    }
  }
  useEffect(()=>{
    fetchUser()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])
  return (
    <div className="min-h-screen">
      <Header />
      <main className="flex-1 mt-8 min-h-screen">
        <Outlet />
      </main>
      <div className="p-10 mt-10 bg-gray-800 text-slate-100 text-center">
        ❤️Made by Debasis
      </div>
    </div>
  )
}

export default AppLayout