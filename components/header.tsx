
import Link from 'next/link';


const Header = () => {
 return (
   <header className="bg-brown text-soft-brown py-4 sticky top-0 bg-green-500 font-semibold text-black">
     <nav className="container mx-auto flex justify-between items-center">
       <Link href="/" className="text-2xl font-bold">
          MyPortfolio
       </Link>
       <ul className="flex space-x-20">
         <li>
           <Link href="/" className="">
             Home
           </Link>
         </li>
         <li>
           <Link href="/portofolio" className="">
             Portfolio 
           </Link>
         </li>
         <li> 
           <Link href="/blog" className="">
             Blog
           </Link>
         </li>
       </ul>
     </nav>
   </header>
 );
};


export default Header;

