import React from 'react'

import { profile_image } from '@/lib/constants'
import { LogIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import LogoutButton from '../LogoutButton'

export const DashboardHeader = () => {
  return (
    <div className=' flex flex-row justify-between  bg-neutral-900 p-6 items-center'>
        <div className='flex flex-row gap-2 items-center'>
    <img className='size-10 ' src="/apple-touch-icon.png" alt="" />
    <p className=' text-orange-500'> Zhangliang_Mala_Pos</p>
        </div>
        <div className='flex flex-row gap-4 items-center '>
            <div className=' flex flex-row items-start gap-2'>
                <img className=' rounded-full  size-12' src={profile_image} alt="" />
                   <div className='flex flex-col  items-center'>
                       <p>John Doe</p>
                       <p>john@gmail.com</p>
                    </div>

            </div>
            <LogoutButton/>
        </div>
    </div>
  )
}
