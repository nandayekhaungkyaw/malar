
import { CarProfileIcon, ChartBarIcon, InfinityIcon, PersonIcon, ReceiptIcon, ReceiptXIcon, ShoppingCartIcon, UniteIcon, UserIcon } from '@phosphor-icons/react'
import { Menubar } from 'radix-ui'
import React from 'react'



const ModuleLinkListing = () => {

  const moduleList= [
    {
      groupTitle:"Sale Relations",
      modules:[{
        href:"/sale-relations",
        title:"Sale Relions",
      icon: <ShoppingCartIcon  className='text-orange-500'/>},
      {
        href:"/sale-relations",
        title:"Sale Voucher",
      icon: <ReceiptXIcon  className='text-orange-500'/>},
       {
        href:"/sale-relations",
        title:"Banner",
      icon: <ReceiptIcon  className='text-orange-500'/>},
      
    ],
    
    },
    {
      groupTitle:"Management",
      modules: [
        
          {
        href:"/sale-relations",
        title:"Category",
      icon:<ChartBarIcon  className='text-orange-500'/>},
        
        {
        href:"/sale-relations",
        title:"Menu",
      icon: <UniteIcon  className='text-orange-500'/>},
      {
        href:"/sale-relations",
        title:"Customer",
      icon: <UserIcon className='text-orange-500' />},
      ]
    },
    {
      groupTitle:"User Information",
      modules:[
        
          {
        href:"/user-profile",
        title:"Profile Information",
      icon:<PersonIcon  className='text-orange-500'/>},
      {
        href:"/sale-relations",
        title:"Brand Information",
      icon: <InfinityIcon className='text-orange-500' />},
        
      ]
    }

  ]

  
    

  return (
   <div>
  {moduleList?.map((group, groupIndex) => (
    <div key={groupIndex} className='mb-8'>
      <h1 className='  mb-2'>{group.groupTitle }</h1>

      <ul className='grid grid-cols-3 gap-4'>
        {group.modules?.map((module, moduleIndex) => (
          <div className=' bg-stone-800 p-4 flex gap-2 flex-row justify-start items-center' key={moduleIndex}>
              {module.icon}
            <a href={`/dashboard/${module.href}`}>{module.title}</a>
          </div>
        ))}
      </ul>
    </div>
  ))}
</div>
  )
}

export default ModuleLinkListing