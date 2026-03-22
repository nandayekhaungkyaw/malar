import { Login } from '@/service/AuthService';
import { useAuthStore, useProfileStore } from '@/stores/useProfileStore';
import {LoginSchema, LoginType } from '@/types/Authtypes';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react'
import { SubmitHandler, useForm } from 'react-hook-form';
import { setCookie } from 'react-use-cookie';
import { toast } from 'sonner';
import { names } from './../../../.next/dev/server/chunks/ssr/node_modules_next_dist_773f3edf._';


type Props = {}

export const UseLogin = () => {
  const { register, handleSubmit, formState: { errors } } =useForm<LoginType>({
  resolver: zodResolver(LoginSchema)
})
const router=useRouter();
  const redirectUrl = useSearchParams().get("redirect") || "/dashboard"; // fallback

const  setProfile= useProfileStore((state) => 
   state.setProfile,
  
);

  // const onSubmit = async (data: LoginType) => {
  //   try {
  //     const res = await loginRequest(data);

  //     login(res.token);

  //     console.log("Login success");
  //   } catch (error) {
  //     console.error("Login error", error);
  //   }
  // };
const onSubmit: SubmitHandler<LoginType> = async (data) => {
  try {
    const res = await Login(data);
    const respone= await res.json();
    setCookie("token", respone.data.token, { path: "/", days: 7 }); // Expires in 7 days
    setProfile(respone.data.user);
    toast.success("Login successful");
    console.log(data)

    router.push(redirectUrl);
  
    console.log("Login success");
  } catch (error) {
    console.error("Login error", error);
  }
};
 

  return {
    register,
    handleSubmit,
    onSubmit,
    errors
  }
}