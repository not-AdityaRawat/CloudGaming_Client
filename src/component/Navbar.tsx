import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { Sparkles } from 'lucide-react'
const Navbar = () => {
    return (
        <header className="flex justify-between items-center p-4 gap-4 h-16">

            <div className='flex items-center gap-4'>
                <Sparkles className='text-primary' />
            </div>
            <div className='flex items-center gap-4'>

                <Show when="signed-out">
                    <SignInButton />
                    <SignUpButton>
                        <button className="bg-primary text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                            Sign Up
                        </button>
                    </SignUpButton>
                </Show>
                <Show when="signed-in">
                    <UserButton />
                </Show>
            </div>
        </header>
    )
}

export default Navbar