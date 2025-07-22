
// const Sidebar = () => {
//     return (
//         <div className="gap-3 ">
//             <div>home</div>
//             <div>profile</div>
//             <div>login</div>
//             <div>contect</div>

//             <div className="p-4">
//                 <h3 className=" font-bold tracking-tighter text-gray-600 md:text-4xl">Every developer deserves to be a great engineer, a <span className="font-extrabold ">100xEngineer!</span>
//                 </h3>
//             </div>
//             <div className="pl-4"><button className="justify-center mt-4  bg-gray-300 text-sm     h-11 rounded-md px-8 flex w-full items-center gap-2 md:w-fit font-medium">Join Now</button></div>






//         </div>



//     )
// }

// export default Sidebar



export default function Sidebar() {
    return (
        <div>
            <div className="flex flex-col p-4  m-2 text-xl gap-3 outline-0 bg-gray-200 items-center">
                <h2 className="font-bold">hello in <span className="font-extrabold text-2xl">InstaHub</span></h2>
                <input className='rounded-sm p-2' type="text" />
                <input className='p-2 rounded-sm' type="password" />
                <div className="flex gap-4">
                    <button className="justify-center mt-4  bg-gray-300 text-sm     h-11 rounded-md px-8 flex w-full items-center gap-2 md:w-fit font-medium">Join Now</button><button className="justify-center mt-4  bg-gray-300 text-sm     h-11 rounded-md px-8 flex w-full items-center gap-2 md:w-fit font-medium">login</button>
                </div>
            </div>
        </div>
    )
}
