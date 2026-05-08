'use client';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {useRouter} from "next/navigation";
import {Button} from "@/components/ui/button";
import {LogOut} from "lucide-react";
import NavItems from "@/components/NavItems";
import {signOut} from "@/lib/actions/auth.actions";

const UserDropdown = ({ user, initialStocks }: {user: User, initialStocks: StockWithWatchlistStatus[]}) => {
    const router = useRouter();

    const handleSignOut = async () => {
        await signOut();
        router.push("/sign-in");
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-3 text-gray-4 hover:text-yellow-500">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src="https://instagram.fdel8-2.fna.fbcdn.net/v/t51.82787-19/587783352_17918698839219425_2912051458704975724_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fdel8-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gGsPC5IInk6pQCL-WAEKT-eC4rut7m3pVOQ0E4gCiIJvKvHNBT_fFfDlX_NZsM_A54&_nc_ohc=ZGen6HHDRbQQ7kNvwHpmx4I&_nc_gid=dhiRLkl-HwaHj_jiH1qTfw&edm=ALGbJPMBAAAA&ccb=7-5&oh=00_Af6iTZjGkCyLZzxf1zSs-K8axikq4umGXscgxL94-OVjQQ&oe=6A040BBB&_nc_sid=7d3ac5" />
                        <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                            {user.name[0]}
                        </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:flex flex-col items-start">
                        <span className='text-base font-medium text-gray-400'>
                            {user.name}
                        </span>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="text-gray-400">
                <DropdownMenuLabel>
                    <div className="flex relative items-center gap-3 py-2">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src="https://instagram.fdel8-2.fna.fbcdn.net/v/t51.82787-19/587783352_17918698839219425_2912051458704975724_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fdel8-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gGsPC5IInk6pQCL-WAEKT-eC4rut7m3pVOQ0E4gCiIJvKvHNBT_fFfDlX_NZsM_A54&_nc_ohc=ZGen6HHDRbQQ7kNvwHpmx4I&_nc_gid=dhiRLkl-HwaHj_jiH1qTfw&edm=ALGbJPMBAAAA&ccb=7-5&oh=00_Af6iTZjGkCyLZzxf1zSs-K8axikq4umGXscgxL94-OVjQQ&oe=6A040BBB&_nc_sid=7d3ac5" />
                            <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                                {user.name[0]}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                            <span className='text-base font-medium text-gray-400'>
                                {user.name}
                            </span>
                            <span className="text-sm text-gray-500">{user.email}</span>
                        </div>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-600"/>
                <DropdownMenuItem onClick={handleSignOut} className="text-gray-100 text-md font-medium focus:bg-transparent focus:text-yellow-500 transition-colors cursor-pointer">
                    <LogOut className="h-4 w-4 mr-2 hidden sm:block" />
                    Logout
                </DropdownMenuItem>
                <DropdownMenuSeparator className="hidden sm:block bg-gray-600"/>
                <nav className="sm:hidden">
                    <NavItems initialStocks={initialStocks} />
                </nav>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
export default UserDropdown