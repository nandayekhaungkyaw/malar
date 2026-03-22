
import { create } from "zustand";
import Cookies from "js-cookie";
import { UserType } from "@/types/UserType";
import { persist } from "zustand/middleware";



type ProfileState={
  profile:UserType | null;
  setProfile:(profile:UserType) => void;
  clearProfile:() => void;
}


export const useProfileStore = create<ProfileState>()(
  persist (
    (set)=>({
      profile:null,
      setProfile:(user:UserType)=>set ({profile:user}),
      clearProfile:()=>{
        set({profile:null});
        Cookies.remove("token");
      }
    }),
    {
      name:"profile-storage",
      partialize:(state)=>({profile:state.profile})
    }
  ))