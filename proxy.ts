import { NextRequest, NextResponse } from "next/server";
import { defaultLoginRoute } from "./lib/constants";


export async function proxy(request:NextRequest){
   const token=request.cookies.get("token")?.value;
   if(!token){
    const  LoginUrl=new URL(defaultLoginRoute,request.url);
    LoginUrl.searchParams.set("redirect",request.url);
    return NextResponse.redirect(LoginUrl);
   }
  
   return NextResponse.next();
   }

   export const config={
    matcher:[
        "/dashboard/:path*",]
   }