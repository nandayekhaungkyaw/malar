import { Register } from '@/service/AuthService';
import { useProfileStore } from '@/stores/useProfileStore';
import { RegisterSchema, RegisterType } from '@/types/Authtypes';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';

import React from 'react'
import { SubmitHandler, useForm } from 'react-hook-form';
import { setCookie } from 'react-use-cookie';
import { toast } from 'sonner';


const UseRegister = () => {
  const router = useRouter();
  const setProfile=useProfileStore((state)=>state.setProfile);
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterType>({
    resolver: zodResolver(RegisterSchema)
  });

  const onSubmit: SubmitHandler<RegisterType> = async (data) => {
    try {
      // Call your registration API here with the form data
      const res = await Register(data);
      const result = await res.json();
      setCookie("token", result.data.token, { path: "/", days: 7 }); // Expires in 7 days
      setProfile(result.data.user);
      console.log(result);
      toast.success("Registration successful");
      console.log("Registration successful");
      if(data.direct_login==true){
        router.push("/dashboard");
        
        
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Registration failed");
      console.error("Registration error", error);
    }
    // console.log(data.email);
    // console.log(data.password);
    // console.log(data.password_confirmation);
    // console.log(data.name);
    // console.log(data.remember);
  };

  return (
    {
      register,
      handleSubmit,
      onSubmit,
      errors
    }
  )
}

export default UseRegister