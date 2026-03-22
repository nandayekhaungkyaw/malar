'use client'
import React from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { HouseIcon } from '@phosphor-icons/react'

type Link ={
    name:string,
    href:string,
}
type Linkgroup ={
    currentName:string,
    Links?:Link[],
}
const AppBreadcrumb = ({currentName,Links}: Linkgroup) => {
  return (
      <div className=' bg-stone-800'>
        <div className=' container mx-auto  py-4 bg-stone-800 px-4'>
        <Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink className=' text-stone-300' href="/dashboard"><HouseIcon className='mr-2  size-4'/>  </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    {Links?.map((link,index)=>(
      <BreadcrumbItem key={index}>
        <BreadcrumbLink className=' text-stone-300' href={link.href}>
          {link.name}
        </BreadcrumbLink>
         <BreadcrumbSeparator />
      </BreadcrumbItem>
      
    ))}
    <BreadcrumbItem>
      <BreadcrumbPage className=' text-background'>{currentName}</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
     </div>
      </div>
  )
}

export default AppBreadcrumb