import { setAllAdminJobs } from '@/redux/jobSlice'
import { JOb_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import  { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetAllAdminjobs = () => {
    const dispatch = useDispatch()
    useEffect(()=>{
        const fetchAllAdminJobs = async ()=>{

            try {
                const res = await axios.get(`${JOb_API_END_POINT}/getadminjobs`,{withCredentials:true})
                if(res.data.success){
                    dispatch(setAllAdminJobs(res.data.jobs))
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchAllAdminJobs()
    },[])
}

export default useGetAllAdminjobs