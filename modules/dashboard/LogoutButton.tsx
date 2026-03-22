import { Button } from '@/components/ui/button'
import { Logout } from '@/service/AuthService'
import { useProfileStore } from '@/stores/useProfileStore'
import { LogIcon } from '@phosphor-icons/react'
import { useRouter } from 'next/navigation'
import React from 'react'
import reactUseCookie from 'react-use-cookie'
import { Spinner } from '@/components/ui/spinner'


import { toast } from 'sonner'


const LogoutButton = () => {
 const router = useRouter();
  const [token, setToken, removeToken] = reactUseCookie('token');
    
    const {clearProfile}=useProfileStore()
const handleLogout =async () => {
    const res=await Logout();
    const json=await res.json();
   
    // Implement your logout logic here, such as clearing authentication tokens and redirecting to the login page.
    console.log('Logout button clicked');
    try {      // Clear authentication tokens (e.g., localStorage, cookies)
      clearProfile();
        removeToken();
        router.push('/'); // Redirect to the login page
      toast.success('Logout successful'); // Example: Remove token from localStorage  
    } catch (error) {
        console.error('Error during logout:', error);
        toast.error('An error occurred during logout. Please try again.');
    }
  }

  return (
    <div>
        <Button onClick={handleLogout} variant='outline'  className=' bg-neutral-900   flex flex-row gap-2  items-center  ml-4  px-4 py-4 rounded-md text-sm'>   <span><LogIcon size={16} /></span><span>Logout</span></Button>
    </div>
  )
}

export default LogoutButton