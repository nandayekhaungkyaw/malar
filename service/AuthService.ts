import { LoginType, RegisterType } from "@/types/authtypes";
import { getCookie } from "react-use-cookie";

export const authApiUrl = process.env.NEXT_PUBLIC_API_URL
export function Login(payload:LoginType):Promise<Response>{
    return fetch(`${authApiUrl}/login`,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    })
}

export const Register = async (payload: RegisterType) => {
    return fetch(`${authApiUrl}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  }

  export const Logout = async () => {
    return fetch(`${authApiUrl}/dashboard/user-profile/logout`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getCookie("token")}`,
      },
    });
  }