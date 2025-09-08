
import './App.css'
import Post from './components/Post'
// import Sidebar from './components/Sidebar'

// function App() {
//   return(

//    <div className='flex'>
//     <div className='h-screen w-0  md:w-96 transition-all delay-1000 ease-in-out duration-200'><Sidebar/></div>
//     <div className='bg-green-500 h-screen flex-1'>Content</div>
//    </div>
//   )
// }

// export default App


// import { useState } from "react"
// import Stopwatch from './components/Stopwatch'

// export default function ProductDetail() {
//   const [selectedImage, setSelectedImage] = useState(0)
//   const [quantity, setQuantity] = useState(1)
//   const [selectedSize, setSelectedSize] = useState("M")
//   const [selectedColor, setSelectedColor] = useState("Black")

//   const productImages = [
//     "https://images.unsplash.com/photo-1663550910338-7aec96f8b58e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
//     "https://images.unsplash.com/photo-1663550910415-9e7fc1f7eb2b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
//     "https://images.unsplash.com/photo-1663550910447-e87c1d55d0ca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
//     "https://images.unsplash.com/photo-1663550910374-a9c0a9f8b455?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D",
//   ]

//   const increaseQuantity = () => {
//     if (quantity < 10) {
//       setQuantity(quantity + 1)
//     }
//   }

//   const decreaseQuantity = () => {
//     if (quantity > 1) {
//       setQuantity(quantity - 1)
//     }
//   }

//   return (



//     <div className="bg-black min-h-screen">
//       <  Stopwatch/>
//       {/* Breadcrumb Navigation */}
//       <div className="bg-gray-900 py-4">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <nav className="flex items-center space-x-2 text-sm text-gray-400">
//             <a href="#" className="hover:text-red-400 transition-colors duration-300">
//               Home
//             </a>
//             <span>/</span>
//             <a href="#" className="hover:text-red-400 transition-colors duration-300">
//               shorts
//             </a>
//             <span>/</span>
//             <a href="#" className="hover:text-red-400 transition-colors duration-300">
//               tshirt
//             </a>
//             <span>/</span>
//             <span className="text-white">Premium white Top</span>
//           </nav>
//         </div>
//       </div>

//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
//           {/* Product Images */}
//           <div className="space-y-4">
//             {/* Main Image */}
//             <div className="relative bg-gray-900 rounded-2xl overflow-hidden group">
//               <img
//                 src={productImages[selectedImage] || "/placeholder.svg"}
//                 alt="Premium Wireless Headphones Pro"
//                 className="w-full h-96 sm:h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

//               {/* Sale Badge */}
//               <div className="absolute top-4 left-4">
//                 <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
//                   30% OFF
//                 </span>
//               </div>

//               {/* Wishlist Button */}
//               <button className="absolute top-4 right-4 bg-black/50 hover:bg-red-500 text-white p-3 rounded-full transition-all duration-300">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
//                   />
//                 </svg>
//               </button>
//             </div>

//             {/* Thumbnail Images */}
//             <div className="grid md:grid-cols-4 gap-4  ">
//               <button
//                 onClick={() => setSelectedImage(0)}
//                 className={
//                   selectedImage === 0
//                     ? "bg-gray-800 rounded-lg overflow-hidden border-2 border-red-500"
//                     : "bg-gray-800 rounded-lg overflow-hidden border-2 border-transparent hover:border-gray-600 transition-colors duration-300"
//                 }
//               >
//                 <img
//                   src={productImages[0] || "/placeholder.svg"}
//                   alt="Main view"
//                   className="w-full h-32 object-cover "
//                 />
//               </button>
//               <button
//                 onClick={() => setSelectedImage(1)}
//                 className={
//                   selectedImage === 1
//                     ? "bg-gray-800 rounded-lg overflow-hidden border-2 border-red-500"
//                     : "bg-gray-800 rounded-lg overflow-hidden border-2 border-transparent hover:border-gray-600 transition-colors duration-300"
//                 }
//               >
//                 <img
//                   src={productImages[1] || "/placeholder.svg"}
//                   alt="Side view"
//                   className="w-full  h-32 object-cover"
//                 />
//               </button>
//               <button
//                 onClick={() => setSelectedImage(2)}
//                 className={
//                   selectedImage === 2
//                     ? "bg-gray-800 rounded-lg overflow-hidden border-2 border-red-500"
//                     : "bg-gray-800 rounded-lg overflow-hidden border-2 border-transparent hover:border-gray-600 transition-colors duration-300"
//                 }
//               >
//                 <img
//                   src={productImages[2] || "/placeholder.svg"}
//                   alt="Back view"
//                   className="w-full h-32 object-cover"
//                 />
//               </button>
//               <button
//                 onClick={() => setSelectedImage(3)}
//                 className={
//                   selectedImage === 3
//                     ? "bg-gray-800 rounded-lg overflow-hidden border-2 border-red-500"
//                     : "bg-gray-800 rounded-lg overflow-hidden border-2 border-transparent hover:border-gray-600 transition-colors duration-300"
//                 }
//               >
//                 <img
//                   src={productImages[3] || "/placeholder.svg"}
//                   alt="Detail view"
//                   className="w-full h-32 object-cover"
//                 />
//               </button>
//             </div>
//           </div>

//           {/* Product Information */}
//           <div className="space-y-6">
//             {/* Product Title and Rating */}
//             <div>
//               <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Premium white top</h1>

//               {/* Rating and Reviews */}
//               <div className="flex items-center space-x-4 mb-4">
//                 <div className="flex items-center">
//                   <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                   </svg>

//                   <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                   </svg>
//                   <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                   </svg>
//                   <span className="text-white font-semibold ml-2">4.8</span>
//                 </div>
//                 <span className="text-gray-400">|</span>
//                 <a href="#reviews" className="text-gray-400 hover:text-red-400 transition-colors duration-300">
//                   283 Reviews
//                 </a>
//                 <span className="text-gray-400">|</span>
//                 <span className="text-emerald-400 font-semibold">In Stock</span>
//               </div>

//               {/* Stock Status */}
//               <div className="flex items-center space-x-2 mb-6">
//                 <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
//                 <span className="text-gray-300">Only 12 left in stock - order soon</span>
//               </div>
//             </div>

//             {/* Price */}
//             <div className="bg-gray-900 rounded-xl p-6">
//               <div className="flex items-center space-x-4 mb-4">
//                 <span className="text-4xl font-bold text-white">$299.99</span>
//                 <span className="text-2xl text-gray-500 line-through">$399.99</span>
//                 <span className="bg-gradient-to-r from-red-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
//                   Save $100
//                 </span>
//               </div>
//               <div className="text-gray-400 text-sm">Free shipping on orders over $50 • 30-day return policy</div>
//             </div>

//             {/* Product Description */}
//             <div>
//               <h3 className="text-xl font-semibold text-white mb-3">Description</h3>
//               <p className="text-gray-300 leading-relaxed">
//                 Experience premium audio quality with our flagship wireless headphones. Featuring advanced noise
//                 cancellation technology, premium drivers, and up to 30 hours of battery life. Perfect for music lovers,
//                 professionals, and anyone who demands exceptional sound quality. The ergonomic design ensures comfort
//                 during extended listening sessions, while the premium materials provide durability and style.
//               </p>
//             </div>

//             {/* Key Features */}
//             <div>
//               <h3 className="text-xl font-semibold text-white mb-3">Key Features</h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-2 h-2 bg-red-400 rounded-full"></div>
//                   <span className="text-gray-300">Active Noise Cancellation</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-2 h-2 bg-red-400 rounded-full"></div>
//                   <span className="text-gray-300">30-Hour Battery Life</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-2 h-2 bg-red-400 rounded-full"></div>
//                   <span className="text-gray-300">Premium Hi-Fi Sound</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-2 h-2 bg-red-400 rounded-full"></div>
//                   <span className="text-gray-300">Wireless & Wired Modes</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-2 h-2 bg-red-400 rounded-full"></div>
//                   <span className="text-gray-300">Quick Charge Technology</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-2 h-2 bg-red-400 rounded-full"></div>
//                   <span className="text-gray-300">Comfortable Over-Ear Design</span>
//                 </div>
//               </div>
//             </div>

//             {/* Color Selection */}
//             <div>
//               <h3 className="text-lg font-semibold text-white mb-3">Color</h3>
//               <div className="flex space-x-3">
//                 <button
//                   onClick={() => setSelectedColor("Black")}
//                   className={
//                     selectedColor === "Black"
//                       ? "w-12 h-12 bg-black rounded-full border-2 border-red-500 relative"
//                       : "w-12 h-12 bg-black rounded-full border-2 border-gray-600 hover:border-gray-400 transition-colors duration-300"
//                   }
//                 >
//                   {selectedColor === "Black" && (
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
//                         <path
//                           fillRule="evenodd"
//                           d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                           clipRule="evenodd"
//                         />
//                       </svg>
//                     </div>
//                   )}
//                 </button>
//                 <button
//                   onClick={() => setSelectedColor("White")}
//                   className={
//                     selectedColor === "White"
//                       ? "w-12 h-12 bg-white rounded-full border-2 border-red-500 relative"
//                       : "w-12 h-12 bg-white rounded-full border-2 border-gray-600 hover:border-gray-400 transition-colors duration-300"
//                   }
//                 >
//                   {selectedColor === "White" && (
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
//                         <path
//                           fillRule="evenodd"
//                           d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                           clipRule="evenodd"
//                         />
//                       </svg>
//                     </div>
//                   )}
//                 </button>
//                 <button
//                   onClick={() => setSelectedColor("Silver")}
//                   className={
//                     selectedColor === "Silver"
//                       ? "w-12 h-12 bg-gray-400 rounded-full border-2 border-red-500 relative"
//                       : "w-12 h-12 bg-gray-400 rounded-full border-2 border-gray-600 hover:border-gray-400 transition-colors duration-300"
//                   }
//                 >
//                   {selectedColor === "Silver" && (
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
//                         <path
//                           fillRule="evenodd"
//                           d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                           clipRule="evenodd"
//                         />
//                       </svg>
//                     </div>
//                   )}
//                 </button>
//               </div>
//               <p className="text-gray-400 text-sm mt-2">Selected: {selectedColor}</p>
//             </div>

//             {/* Quantity Selection */}
//             <div>
//               <h3 className="text-lg font-semibold text-white mb-3">Quantity</h3>
//               <div className="flex items-center space-x-4">
//                 <div className="flex items-center bg-gray-900 rounded-lg">
//                   <button
//                     onClick={decreaseQuantity}
//                     className="p-3 text-gray-400 hover:text-white transition-colors duration-300"
//                   >
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
//                     </svg>
//                   </button>
//                   <span className="px-4 py-3 text-white font-semibold">{quantity}</span>
//                   <button
//                     onClick={increaseQuantity}
//                     className="p-3 text-gray-400 hover:text-white transition-colors duration-300"
//                   >
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M12 6v6m0 0v6m0-6h6m-6 0H6"
//                       />
//                     </svg>
//                   </button>
//                 </div>
//                 <span className="text-gray-400">Maximum 10 per order</span>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="space-y-4">
//               <button className="w-full bg-gradient-to-r from-red-500 to-red-500 hover:from-red-600 hover:to-red-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/25">
//                 Add to Cart - 299$
//               </button>
//               <button className="w-full border-2 border-red-500 hover:bg-red-500 text-red-500 hover:text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300">
//                 Buy Now
//               </button>
//             </div>

//             {/* Trust Indicators */}
//             <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-800">
//               <div className="text-center">
//                 <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-2">
//                   <svg className="w-6 h-6 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path
//                       fillRule="evenodd"
//                       d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                 </div>
//                 <p className="text-xs text-gray-400">Secure Payment</p>
//               </div>
//               <div className="text-center">
//                 <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-2">
//                   <svg className="w-6 h-6 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
//                     <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1V8a1 1 0 00-1-1h-3z" />
//                   </svg>
//                 </div>
//                 <p className="text-xs text-gray-400">Free Shipping</p>
//               </div>
//               <div className="text-center">
//                 <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-2">
//                   <svg className="w-6 h-6 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path
//                       fillRule="evenodd"
//                       d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                 </div>
//                 <p className="text-xs text-gray-400">30-Day Returns</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Product Specifications */}
//         <div className="mt-16">
//           <h2 className="text-2xl font-bold text-white mb-8">Technical Specifications</h2>
//           <div className="bg-gray-900 rounded-2xl p-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div className="space-y-4">
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Brand</span>
//                   <span className="text-white font-semibold">AudioTech Pro</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Model</span>
//                   <span className="text-white font-semibold">ATP-WH1000XM5</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Type</span>
//                   <span className="text-white font-semibold">Over-Ear Wireless</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Driver Size</span>
//                   <span className="text-white font-semibold">40mm Dynamic</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Frequency Response</span>
//                   <span className="text-white font-semibold">4Hz - 40kHz</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Impedance</span>
//                   <span className="text-white font-semibold">47 Ohms</span>
//                 </div>
//               </div>
//               <div className="space-y-4">
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Battery Life</span>
//                   <span className="text-white font-semibold">30 Hours (ANC On)</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Charging Time</span>
//                   <span className="text-white font-semibold">3 Hours (Full)</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Quick Charge</span>
//                   <span className="text-white font-semibold">10 min = 5 hours</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Connectivity</span>
//                   <span className="text-white font-semibold">Bluetooth 5.2, 3.5mm</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Weight</span>
//                   <span className="text-white font-semibold">254g</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-gray-800">
//                   <span className="text-gray-400">Warranty</span>
//                   <span className="text-white font-semibold">2 Years</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* What's in the Box */}
//         <div className="mt-16">
//           <h2 className="text-2xl font-bold text-white mb-8">What's in the Box</h2>
//           <div className="bg-gray-900 rounded-2xl p-8">
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <svg className="w-8 h-8 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
//                   </svg>
//                 </div>
//                 <h3 className="text-white font-semibold mb-2">Headphones</h3>
//                 <p className="text-gray-400 text-sm">Premium Wireless Headphones Pro</p>
//               </div>
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <svg className="w-8 h-8 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path
//                       fillRule="evenodd"
//                       d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                 </div>
//                 <h3 className="text-white font-semibold mb-2">USB-C Cable</h3>
//                 <p className="text-gray-400 text-sm">Fast charging cable (1.2m)</p>
//               </div>
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <svg className="w-8 h-8 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path
//                       fillRule="evenodd"
//                       d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                 </div>
//                 <h3 className="text-white font-semibold mb-2">Audio Cable</h3>
//                 <p className="text-gray-400 text-sm">3.5mm auxiliary cable (1.2m)</p>
//               </div>
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <svg className="w-8 h-8 text-red-400" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                   </svg>
//                 </div>
//                 <h3 className="text-white font-semibold mb-2">Carrying Case</h3>
//                 <p className="text-gray-400 text-sm">Premium travel case</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }


// const App = () => {
//   const posts = [
//     {
//       id: 1,
//       name: "shiva",
//       imageUrl: "https://plus.unsplash.com/premium_photo-1689298475447-e867da043066?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8",
//       time: "2min",
//       followers: "20 followers",
//       title: "How to make this component more generic and does it look good?",
//       mainImg: "https://plus.unsplash.com/premium_photo-1692439063134-6abb6df786b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDg1fHx8ZW58MHx8fHx8"
//     },
//     {
//       id: 2,
//       name: "anisha",
//       imageUrl: "https://plus.unsplash.com/premium_photo-1661395149583-9e52d8f1f831?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIyfHx8ZW58MHx8fHx8",
//       time: "5min",
//       followers: "219 followers",
//       title: "anisha: How to make this component more generic? omponent more generic and does it look ",
//       mainImg: "https://plus.unsplash.com/premium_photo-1692441526946-3a72c3e3ec2f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D"
//     },
//     {
//       id: 3,
//       name: "sanjana",
//       imageUrl: "https://plus.unsplash.com/premium_photo-1692441578349-5d1d81450d5e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQ1fHx8ZW58MHx8fHx8",

//       followers: "5 followers",
//       title: "sanjana: Does this look good? omponent more generic and does it look ",
//       mainImg:"https://plus.unsplash.com/premium_photo-1661423890404-72d55a5b854a?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//     },
//     {
//       id: 4,
//       name: "khusbyu",
//       imageUrl: "https://plus.unsplash.com/premium_photo-1692439063134-6abb6df786b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDg1fHx8ZW58MHx8fHx8",

//       followers: "3 followers",
//       title: "khusbu: Does this look good? omponent more generic and does it look ",
//       mainImg:"https://plus.unsplash.com/premium_photo-1692441578458-8195a5edfd50?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D"
//     },
//   ];
//   return (
//     <>
//       <div className='grid grid-cols-1 h-screen md:grid-cols-2 gap-4 p-4 xl:grid-cols-4  bg-gray-500'>
//         {
//           posts.map((post) => (
//             <Post
//               key={post.id}
//               imageUrl={post.imageUrl}
//               name={post.name}
//               title={post.title}
//               time={post.time}
//               followers={post.followers}
//               mainImg={post.mainImg}
//             />
//           ))
//         }
//       </div>
//     </>
//   )
// }

// export default App

// import React, { useState, useEffect } from 'react';
// import { ShoppingBag, Heart, Star, Gift, Users, Clock, Shield, ArrowRight, Menu, X, Search, ChevronDown, MapPin, Truck, Phone, Mail, Award, ChevronLeft, ChevronRight, Filter, Grid, List, Percent, Mic } from 'lucide-react';

// const GiftingLandingPage: React.FC = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
//   const [currentHeroSlide, setCurrentHeroSlide] = useState<number>(0);
//   const [currentTestimonial, setCurrentTestimonial] = useState<number>(0);

//   // Hero Carousel Data with Unsplash images
//   const heroSlides = [
//     {
//       title: "Birthday Gifts & Plants",
//       subtitle: "Something for everyone, everything for someone special",
//       image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=400&fit=crop",
//       cta: "Shop Now"
//     },
//     {
//       title: "Fresh Flowers & Bouquets",
//       subtitle: "Express your feelings with beautiful fresh flowers",
//       image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=400&fit=crop",
//       cta: "Order Flowers"
//     },
//     {
//       title: "Same Day Delivery",
//       subtitle: "Get your gifts delivered within hours",
//       image: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=800&h=400&fit=crop",
//       cta: "Explore"
//     }
//   ];

//   // Main Categories matching FNP
//   const mainCategories = [
//     {
//       id: 'birthday',
//       name: 'Birthday',
//       image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=150&h=150&fit=crop',
//       count: '2000+'
//     },
//     {
//       id: 'flowers',
//       name: 'Flowers',
//       image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=150&h=150&fit=crop',
//       count: '1500+'
//     },
//     {
//       id: 'photography',
//       name: 'Photography',
//       image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=150&h=150&fit=crop',
//       count: '500+'
//     },
//     {
//       id: 'same-day',
//       name: 'Same Day',
//       image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=150&h=150&fit=crop',
//       count: '800+'
//     },
//     {
//       id: 'plants',
//       name: 'Plants',
//       image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=150&h=150&fit=crop',
//       count: '600+'
//     }
//   ];

//   // Birthday Gifts That Wow
//   const birthdayGifts = [
//     {
//       name: 'Cakes',
//       image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=200&fit=crop'
//     },
//     {
//       name: 'Flowers',
//       image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=200&h=200&fit=crop'
//     },
//     {
//       name: 'Personalised',
//       image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=200&h=200&fit=crop'
//     },
//     {
//       name: 'Experiences',
//       image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=200&h=200&fit=crop'
//     }
//   ];

//   // Popular in Gifting
//   const popularGifting = [
//     {
//       name: 'Get Well Soon',
//       image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop'
//     },
//     {
//       name: 'Midnight Delivery',
//       image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=200&h=200&fit=crop'
//     },
//     {
//       name: 'Just Because',
//       image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=200&h=200&fit=crop'
//     },
//     {
//       name: 'Send Wishes',
//       image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=200&h=200&fit=crop'
//     },
//     {
//       name: 'Send Love',
//       image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=200&h=200&fit=crop'
//     }
//   ];

//   // Occasions
//   const occasions = [
//     {
//       name: 'Birthday',
//       image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=150&h=150&fit=crop'
//     },
//     {
//       name: 'Anniversary',
//       image: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?w=150&h=150&fit=crop'
//     },
//     {
//       name: 'Love N Romance',
//       image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=150&h=150&fit=crop'
//     },
//     {
//       name: 'Congratulations',
//       image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=150&h=150&fit=crop'
//     }
//   ];

//   // Bottom categories
//   const bottomCategories = [
//     {
//       name: 'Plants',
//       image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=150&h=150&fit=crop'
//     },
//     {
//       name: 'Indoor Plants',
//       image: 'https://images.unsplash.com/photo-1493934558415-9d19f0b2b4d2?w=150&h=150&fit=crop'
//     },
//     {
//       name: 'Flowering Plants',
//       image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=150&h=150&fit=crop'
//     },
//     {
//       name: 'Garden Plants',
//       image: 'https://images.unsplash.com/photo-1565011523534-747a8601f10a?w=150&h=150&fit=crop'
//     }
//   ];

//   // Featured Products
//   const featuredProducts = [
//     {
//       id: 1,
//       name: "Red Roses Bouquet",
//       price: "₹1,299",
//       originalPrice: "₹1,699",
//       rating: 4.8,
//       reviews: 2456,
//       image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=300&h=300&fit=crop",
//       badge: "Bestseller",
//       discount: "24% OFF"
//     },
//     {
//       id: 2,
//       name: "Chocolate Birthday Cake",
//       price: "₹849",
//       originalPrice: "₹1,099",
//       rating: 4.9,
//       reviews: 1823,
//       image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop",
//       badge: "Top Rated",
//       discount: "23% OFF"
//     },
//     {
//       id: 3,
//       name: "Money Plant with Pot",
//       price: "₹599",
//       originalPrice: "₹799",
//       rating: 4.7,
//       reviews: 987,
//       image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop",
//       badge: "New",
//       discount: "25% OFF"
//     },
//     {
//       id: 4,
//       name: "Personalized Photo Frame",
//       price: "₹999",
//       originalPrice: "₹1,299",
//       rating: 4.6,
//       reviews: 1456,
//       image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=300&fit=crop",
//       badge: "Custom",
//       discount: "23% OFF"
//     }
//   ];

//   // Testimonials
//   const testimonials = [
//     {
//       name: "Priya Sharma",
//       location: "Mumbai",
//       content: "Amazing service! The flowers were fresh and delivered exactly on time. My mom loved the surprise!",
//       rating: 5,
//       avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
//     },
//     {
//       name: "Rajesh Kumar",
//       location: "Delhi", 
//       content: "Best cake delivery service. The chocolate cake was absolutely delicious and beautifully decorated!",
//       rating: 5,
//       avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
//     },
//     {
//       name: "Anita Patel",
//       location: "Bangalore",
//       content: "Excellent quality and packaging. The personalized gift was exactly what I wanted!",
//       rating: 5,
//       avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
//     }
//   ];

//   useEffect(() => {
//     const heroTimer = setInterval(() => {
//       setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
//     }, 5000);

//     const testimonialTimer = setInterval(() => {
//       setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
//     }, 4000);

//     return () => {
//       clearInterval(heroTimer);
//       clearInterval(testimonialTimer);
//     };
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Top Bar */}
//       <div className="bg-green-700 text-white py-2">
//         <div className="max-w-7xl mx-auto px-4 text-center text-sm">
//           <span className="font-medium">🚚 Same Day Delivery Available | Call: 1800-266-0123</span>
//         </div>
//       </div>

//       {/* Header */}
//       <header className="bg-white shadow-sm sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4 py-4">
//           {/* Logo */}
//           <div className="flex items-center justify-between mb-4">
//             <div className="flex items-center">
//               <Gift className="h-8 w-8 text-green-400" />
//               <span className="ml-2 text-2xl font-bold text-green-700">QuickWish</span>
//             </div>
//             <div className="flex items-center space-x-4">
//               <Heart className="h-6 w-6 text-gray-600" />
//               <div className="relative">
//                 <ShoppingBag className="h-6 w-6 text-gray-600" />
//                 <span className="absolute -top-2 -right-2 bg-red-700 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
//               </div>
//               <Menu className="h-6 w-6 text-gray-600" />
//             </div>
//           </div>

//           {/* Search Bar */}
//           <div className="relative mb-4">
//             <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Sending good luck plants or ..."
//               className="w-full pl-10 pr-12 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
//             />
//             <Mic className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
//           </div>
//         </div>
//       </header>

//       {/* Hero Carousel */}
//       <section className="relative">
//         <div className="flex overflow-hidden">
//           <div className="w-full flex-shrink-0">
//             <img
//               src={heroSlides[currentHeroSlide].image}
//               alt="Hero"
//               className="w-full h-48 object-cover"
//             />
//             <div className="absolute inset-0 bg-black/30 flex items-end">
//               <div className="p-4 text-white">
//                 <h2 className="text-xl font-bold mb-1">{heroSlides[currentHeroSlide].title}</h2>
//                 <p className="text-sm opacity-90">{heroSlides[currentHeroSlide].subtitle}</p>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         {/* Slide Indicators */}
//         <div className="absolute bottom-4 right-4 flex space-x-1">
//           {heroSlides.map((_, index) => (
//             <div
//               key={index}
//               className={`w-2 h-2 rounded-full ${currentHeroSlide === index ? 'bg-white' : 'bg-white/50'}`}
//             />
//           ))}
//         </div>
//       </section>

//       {/* Main Categories */}
//       <section className="bg-white py-4 px-4">
//         <div className="flex space-x-4 overflow-x-auto pb-2">
//           {mainCategories.map((category) => (
//             <div key={category.id} className="flex-shrink-0 text-center">
//               <div className="w-16 h-16 rounded-full overflow-hidden mb-2 mx-auto border-2 border-pink-100">
//                 <img 
//                   src={category.image} 
//                   alt={category.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <span className="text-xs font-medium text-gray-700 block">{category.name}</span>
//             </div>
//           ))}
//           <div className="flex-shrink-0 text-center">
//             <div className="w-16 h-16 rounded-full bg-red-700 flex items-center justify-center mb-2 mx-auto">
//               <span className="text-white text-sm font-bold">FNP</span>
//             </div>
//             <span className="text-xs font-medium text-gray-700 block">More</span>
//           </div>
//         </div>
//       </section>

//       {/* Birthday Gifts That Wow */}
//       <section className="bg-white py-6 px-4 mt-2">
//         <h2 className="text-lg font-bold text-gray-900 mb-4">Birthday Gifts That Wow</h2>
//         <div className="grid grid-cols-4 gap-3">
//           {birthdayGifts.map((gift, index) => (
//             <div key={index} className="text-center">
//               <div className="w-full aspect-square rounded-lg overflow-hidden mb-2">
//                 <img 
//                   src={gift.image} 
//                   alt={gift.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <span className="text-sm font-medium text-gray-700">{gift.name}</span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Popular in Gifting */}
//       <section className="bg-white py-6 px-4 mt-2">
//         <h2 className="text-lg font-bold text-gray-900 mb-4">Popular In Gifting</h2>
//         <div className="flex space-x-3 overflow-x-auto pb-2">
//           {popularGifting.map((item, index) => (
//             <div key={index} className="flex-shrink-0 text-center w-20">
//               <div className="w-16 h-16 rounded-full overflow-hidden mb-2 mx-auto">
//                 <img 
//                   src={item.image} 
//                   alt={item.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <span className="text-xs font-medium text-gray-700 block leading-tight">{item.name}</span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Tailored For Your Occasions */}
//       <section className="bg-white py-6 px-4 mt-2">
//         <h2 className="text-lg font-bold text-gray-900 mb-4">Tailored For Your Occasions</h2>
//         <div className="grid grid-cols-4 gap-3 mb-4">
//           {occasions.map((occasion, index) => (
//             <div key={index} className="text-center">
//               <div className="w-full aspect-square rounded-lg overflow-hidden mb-2">
//                 <img 
//                   src={occasion.image} 
//                   alt={occasion.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <span className="text-xs font-medium text-gray-700">{occasion.name}</span>
//             </div>
//           ))}
//         </div>
        
//         <div className="grid grid-cols-4 gap-3">
//           {bottomCategories.map((category, index) => (
//             <div key={index} className="text-center">
//               <div className="w-full aspect-square rounded-lg overflow-hidden mb-2">
//                 <img 
//                   src={category.image} 
//                   alt={category.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <span className="text-xs font-medium text-gray-700">{category.name}</span>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Featured Products */}
//       <section className="bg-white py-6 px-4 mt-2">
//         <h2 className="text-lg font-bold text-gray-900 mb-4">Trending Products</h2>
//         <div className="grid grid-cols-2 gap-4">
//           {featuredProducts.map((product) => (
//             <div key={product.id} className="bg-gray-50 rounded-lg overflow-hidden">
//               <div className="relative">
//                 <img 
//                   src={product.image} 
//                   alt={product.name}
//                   className="w-full h-32 object-cover"
//                 />
//                 <div className="absolute top-2 left-2">
//                   <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
//                     {product.badge}
//                   </span>
//                 </div>
//                 <div className="absolute top-2 right-2">
//                   <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
//                     {product.discount}
//                   </span>
//                 </div>
//               </div>
              
//               <div className="p-3">
//                 <h3 className="font-medium text-gray-900 text-sm mb-1">{product.name}</h3>
                
//                 <div className="flex items-center mb-2">
//                   <div className="flex items-center">
//                     {[...Array(5)].map((_, i) => (
//                       <Star
//                         key={i}
//                         className={`h-3 w-3 ${
//                           i < Math.floor(product.rating)
//                             ? 'text-black fill-current'
//                             : 'text-gray-300'
//                         }`}
//                       />
//                     ))}
//                   </div>
//                   <span className="text-xs text-gray-600 ml-1">({product.reviews})</span>
//                 </div>
                
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <span className="text-lg font-bold text-green-700">{product.price}</span>
//                     <span className="text-xs text-gray-500 line-through ml-1">{product.originalPrice}</span>
//                   </div>
//                   <button className="bg-red-700 text-white px-3 py-1 rounded text-xs font-medium">
//                     Add
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Customer Reviews */}
//       <section className="bg-white py-6 px-4 mt-2">
//         <h2 className="text-lg font-bold text-gray-900 mb-4">What Our Customers Say</h2>
//         <div className="bg-pink-50 rounded-lg p-4">
//           <div className="flex items-center mb-3">
//             <img
//               src={testimonials[currentTestimonial].avatar}
//               alt={testimonials[currentTestimonial].name}
//               className="w-12 h-12 rounded-full object-cover mr-3"
//             />
//             <div>
//               <div className="font-medium text-gray-900">{testimonials[currentTestimonial].name}</div>
//               <div className="text-sm text-gray-600">{testimonials[currentTestimonial].location}</div>
//             </div>
//           </div>
          
//           <div className="flex items-center mb-2">
//             {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
//               <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
//             ))}
//           </div>
          
//           <p className="text-sm text-gray-700 italic">"{testimonials[currentTestimonial].content}"</p>
//         </div>
//       </section>

//       {/* Services */}
//       <section className="bg-white py-6 px-4 mt-2">
//         <div className="grid grid-cols-2 gap-4">
//           <div className="text-center p-4 bg-pink-50 rounded-lg">
//             <Truck className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
//             <h3 className="font-medium text-gray-900 mb-1">Same Day Delivery</h3>
//             <p className="text-xs text-gray-600">Available in 400+ cities</p>
//           </div>
          
//           <div className="text-center p-4 bg-pink-50 rounded-lg">
//             <Clock className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
//             <h3 className="font-medium text-gray-900 mb-1">Midnight Delivery</h3>
//             <p className="text-xs text-gray-600">Make it extra special</p>
//           </div>
          
//           <div className="text-center p-4 bg-pink-50 rounded-lg">
//             <Shield className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
//             <h3 className="font-medium text-gray-900 mb-1">100% Safe</h3>
//             <p className="text-xs text-gray-600">Secure payments</p>
//           </div>
          
//           <div className="text-center p-4 bg-pink-50 rounded-lg">
//             <Award className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
//             <h3 className="font-medium text-gray-900 mb-1">Quality Assured</h3>
//             <p className="text-xs text-gray-600">Premium products</p>
//           </div>
//         </div>
//       </section>

//       {/* Newsletter */}
//       <section className="bg-red-700 text-white py-8 px-4 mt-2">
//         <div className="text-center">
//           <h2 className="text-xl font-bold mb-2">Stay Updated</h2>
//           <p className="text-pink-100 mb-4">Get exclusive offers and gift ideas</p>
          
//           <div className="flex gap-2 max-w-sm mx-auto bg-amber-400 ">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="flex-1 px-3 py-2 rounded text-black text-xl"
//             />
//             <button className="bg-white text-black px-4 py-2 rounded font-medium text-sm">
//               Subscribe
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-8 px-4">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-2 gap-6 mb-6">
//             <div>
//               <h3 className="text-lg font-bold mb-3 text-pink-400">FNP</h3>
//               <p className="text-gray-400 text-sm mb-4">
//                 India's largest gifting platform, spreading happiness since 1994.
//               </p>
//               <div className="flex space-x-3">
//                 <div className="w-8 h-8 bg-red-700 rounded-full flex items-center justify-center">
//                   <span className="text-xs font-bold">f</span>
//                 </div>
//                 <div className="w-8 h-8 bg-red-700 rounded-full flex items-center justify-center">
//                   <span className="text-xs font-bold">t</span>
//                 </div>
//                 <div className="w-8 h-8 bg-red-700 rounded-full flex items-center justify-center">
//                   <span className="text-xs font-bold">i</span>
//                 </div>
//               </div>
//             </div>

//             <div>
//               <h4 className="text-sm font-semibold mb-3 text-pink-400">Quick Links</h4>
//               <ul className="space-y-2 text-sm text-gray-400">
//                 <li><a href="#" className="hover:text-white">About Us</a></li>
//                 <li><a href="#" className="hover:text-white">Contact</a></li>
//                 <li><a href="#" className="hover:text-white">Track Order</a></li>
//                 <li><a href="#" className="hover:text-white">Help & FAQ</a></li>
//               </ul>
//             </div>
//           </div>

//           <div className="border-t border-gray-800 pt-4">
//             <div className="flex justify-between items-center">
//               <div className="flex space-x-4 text-xs">
//                 <span className="text-gray-400">📞 1800-266-0123</span>
//                 <span className="text-gray-400">✉️ care@fnp.com</span>
//               </div>
              
//               <div className="flex space-x-2">
//                 <div className="bg-white px-2 py-1 rounded text-xs text-gray-900 font-bold">VISA</div>
//                 <div className="bg-white px-2 py-1 rounded text-xs text-gray-900 font-bold">UPI</div>
//               </div>
//             </div>
            
//             <div className="text-center text-xs text-gray-400 mt-4">
//               © 2025 FNP. All rights reserved. Made with ❤️ in India
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default GiftingLandingPage;


import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Star, Gift, Users, Clock, Shield, ArrowRight, Menu, X, Search, ChevronDown, MapPin, Truck, Phone, Mail, Award, ChevronLeft, ChevronRight, Filter, Grid, List, Percent, Mic } from 'lucide-react';

const GiftingLandingPage: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [currentHeroSlide, setCurrentHeroSlide] = useState<number>(0);
  const [currentTestimonial, setCurrentTestimonial] = useState<number>(0);

  // Hero Carousel Data with Unsplash images
  const heroSlides = [
    {
      title: "Birthday Gifts & Plants",
      subtitle: "Something for everyone, everything for someone special",
      image: "https://www.fnp.com/assets/images/custom/new-home-2025/hero-banners/Birthday_banner_Desk-16-06-2025.jpg",
      cta: "Shop Now"
    },
    {
      title: "Fresh Flowers & Bouquets",
      subtitle: "Express your feelings with beautiful fresh flowers",
      image: "https://www.fnp.com/assets/images/custom/new-home-2025/hero-banners/Flowers_Banner_Desk_9.jpg",
      cta: "Order Flowers"
    },
    {
      title: "Same Day Delivery",
      subtitle: "Get your gifts delivered within hours",
      image: "https://www.fnp.com/assets/images/custom/new-home-2025/hero-banners/Photography_Day_Desk-16-08-2025.jpg",
      cta: "Explore"
    }
  ];

  // Main Categories matching FNP
  const mainCategories = [
    {
      id: 'birthday',
      name: 'Birthday',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=150&h=150&fit=crop',
      count: '2000+'
    },
    {
      id: 'flowers',
      name: 'Flowers',
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=150&h=150&fit=crop',
      count: '1500+'
    },
    {
      id: 'photography',
      name: 'Photography',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=150&h=150&fit=crop',
      count: '500+'
    },
    {
      id: 'same-day',
      name: 'Same Day',
      image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=150&h=150&fit=crop',
      count: '800+'
    },
    {
      id: 'plants',
      name: 'Plants',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=150&h=150&fit=crop',
      count: '600+'
    }
  ];

  // For Every Relationship Categories
  const relationshipCategories = [
    {
      name: 'Me',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face'
    },
    {
      name: 'Women',
      image: 'https://www.fnp.com/assets/images/custom/new-home-2025/relationship/Women_170125.jpg'
    },
    {
      name: 'Kid',
      image: 'https://www.fnp.com/assets/images/custom/new-home-2025/relationship/Kids_170125.jpg'
    },
    {
      name: 'GirlFriend',
      image: 'https://www.fnp.com/assets/images/custom/new-home-2025/relationship/girlfriend_170125.jpg'
    },
    {
      name: 'Friends',
      image: 'https://www.fnp.com/gifts/for-friend-lp?promo=desk_hp_row_12_relation_friends'
    },
    {
      name: 'Girl',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face'
    },
    {
      name: 'Boy',
      image: 'https://www.fnp.com/assets/images/custom/new-home-2025/relationship/boyfriend_170125.jpg'
    },
    {
      name: 'Wife',
      image: 'https://www.fnp.com/assets/images/custom/new-home-2025/relationship/wife_170125.jpg'
    },
    {
      name: 'Husband',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face'
    }
  ];

  // Bakery-Fresh Cakes
  const cakeCategories = [
    {
      name: 'Chocolate Cake',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=120&h=120&fit=crop'
    },
    {
      name: 'Butterscotch',
      image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=120&h=120&fit=crop'
    },
    {
      name: 'Luxe Cakes',
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=120&h=120&fit=crop'
    },
    {
      name: 'Fresh Cream',
      image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=120&h=120&fit=crop'
    },
    {
      name: 'Designer Cakes',
      image: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=120&h=120&fit=crop'
    }
  ];

  // Personalise Your Moments
  const personalizedGifts = [
    {
      name: 'Jewellery',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=120&h=120&fit=crop'
    },
    {
      name: 'Name Signs',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=120&h=120&fit=crop'
    },
    {
      name: 'Mugs',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=120&h=120&fit=crop'
    },
    {
      name: 'Cushions',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=120&h=120&fit=crop'
    },
    {
      name: 'Flower Vases',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=120&h=120&fit=crop'
    },
    {
      name: 'Sippers',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=120&h=120&fit=crop'
    }
  ];

  // Plants For Every Vibe
  const plantCategories = [
    {
      name: 'New Plants',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=120&h=120&fit=crop'
    },
    {
      name: 'Indoor Plants',
      image: 'https://images.unsplash.com/photo-1493934558415-9d19f0b2b4d2?w=120&h=120&fit=crop'
    },
    {
      name: 'Money Plants',
      image: 'https://images.unsplash.com/photo-1509423350716-97f2360af0e4?w=120&h=120&fit=crop'
    },
    {
      name: 'Lucky Bamboo',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=120&h=120&fit=crop'
    },
    {
      name: 'Peace Lily',
      image: 'https://images.unsplash.com/photo-1565011523534-747a8601f10a?w=120&h=120&fit=crop'
    }
  ];

  // Same Day Surprises
  const sameDayGifts = [
    {
      name: 'Flowers',
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=120&h=120&fit=crop'
    },
    {
      name: 'Cakes',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=120&h=120&fit=crop'
    },
    {
      name: 'Plants',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=120&h=120&fit=crop'
    },
    {
      name: 'Chocolates',
      image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=120&h=120&fit=crop'
    },
    {
      name: 'Personalized',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=120&h=120&fit=crop'
    }
  ];

  // Home & Living Gifts
  const homeGifts = [
    {
      name: 'Home Decor',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=100&fit=crop',
      isLarge: true
    },
    {
      name: 'Photo Frames',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=150&h=100&fit=crop',
      isLarge: true
    },
    {
      name: 'Kitchen & Dining',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=100&fit=crop',
      isLarge: true
    },
    {
      name: 'Neon Light Gifts',
      image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=150&h=100&fit=crop',
      isLarge: true
    },
    {
      name: 'Home Essentials',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=100&fit=crop',
      isLarge: true
    },
    {
      name: 'Forever Flowers',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=100&fit=crop',
      isLarge: true
    }
  ];

  // Birthday Gifts That Wow
  const birthdayGifts = [
    {
      name: 'Cakes',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=200&fit=crop'
    },
    {
      name: 'Flowers',
      image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=200&h=200&fit=crop'
    },
    {
      name: 'Personalised',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=200&h=200&fit=crop'
    },
    {
      name: 'Experiences',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=200&h=200&fit=crop'
    }
  ];

  // Popular in Gifting
  const popularGifting = [
    {
      name: 'Get Well Soon',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop'
    },
    {
      name: 'Midnight Delivery',
      image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=200&h=200&fit=crop'
    },
    {
      name: 'Just Because',
      image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=200&h=200&fit=crop'
    },
    {
      name: 'Send Wishes',
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=200&h=200&fit=crop'
    },
    {
      name: 'Send Love',
      image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=200&h=200&fit=crop'
    }
  ];

  // Occasions
  const occasions = [
    {
      name: 'Birthday',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=150&h=150&fit=crop'
    },
    {
      name: 'Anniversary',
      image: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?w=150&h=150&fit=crop'
    },
    {
      name: 'Love N Romance',
      image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=150&h=150&fit=crop'
    },
    {
      name: 'Congratulations',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=150&h=150&fit=crop'
    }
  ];

  // Featured Products
  const featuredProducts = [
    {
      id: 1,
      name: "Red Roses Bouquet",
      price: "₹1,299",
      originalPrice: "₹1,699",
      rating: 4.8,
      reviews: 2456,
      image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=300&h=300&fit=crop",
      badge: "Bestseller",
      discount: "24% OFF"
    },
    {
      id: 2,
      name: "Chocolate Birthday Cake",
      price: "₹849",
      originalPrice: "₹1,099",
      rating: 4.9,
      reviews: 1823,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop",
      badge: "Top Rated",
      discount: "23% OFF"
    },
    {
      id: 3,
      name: "Money Plant with Pot",
      price: "₹599",
      originalPrice: "₹799",
      rating: 4.7,
      reviews: 987,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop",
      badge: "New",
      discount: "25% OFF"
    },
    {
      id: 4,
      name: "Personalized Photo Frame",
      price: "₹999",
      originalPrice: "₹1,299",
      rating: 4.6,
      reviews: 1456,
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=300&fit=crop",
      badge: "Custom",
      discount: "23% OFF"
    }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      content: "Amazing service! The flowers were fresh and delivered exactly on time. My mom loved the surprise!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi", 
      content: "Best cake delivery service. The chocolate cake was absolutely delicious and beautifully decorated!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Anita Patel",
      location: "Bangalore",
      content: "Excellent quality and packaging. The personalized gift was exactly what I wanted!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    }
  ];

  // Scroll functions for category sliders
  const scrollLeft = (containerId: string) => {
    const container = document.getElementById(containerId);
    if (container) {
      container.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = (containerId: string) => {
    const container = document.getElementById(containerId);
    if (container) {
      container.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    const testimonialTimer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => {
      clearInterval(heroTimer);
      clearInterval(testimonialTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-pink-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          <span className="font-medium">🚚 Same Day Delivery Available | Call: 1800-266-0123</span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          {/* Logo */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center ">
              <div className="bg-red-500 text-white flex font-bold text-xl px-3 py-2 rounded">QuickWish 
                
              </div>
              
            </div>
            <div className="flex items-center space-x-4">
              <Heart className="h-6 w-6 text-gray-600" />
              <div className="relative">
                <ShoppingBag className="h-6 w-6 text-gray-600" />
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
              </div>
              <Menu className="h-6 w-6 text-gray-600" />
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for gifts, cakes, flowers..."
              className="w-full pl-10 pr-12 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <Heart className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </header>

      {/* Hero Carousel */}
      <section className="relative">
        <div className="flex overflow-hidden">
          <div className="w-full flex-shrink-0">
            <img
              src={heroSlides[currentHeroSlide].image}
              alt="Hero"
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-end">
              <div className="p-4 text-white">
                <h2 className="text-xl font-bold mb-1">{heroSlides[currentHeroSlide].title}</h2>
                <p className="text-sm opacity-90">{heroSlides[currentHeroSlide].subtitle}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-4 right-4 flex space-x-1">
          {heroSlides.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full ${currentHeroSlide === index ? 'bg-white' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Main Categories */}
      <section className="bg-white py-4 px-4">
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {mainCategories.map((category) => (
            <div key={category.id} className="flex-shrink-0 text-center">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-2 mx-auto border-2 border-pink-100">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-medium text-gray-700 block">{category.name}</span>
            </div>
          ))}
          <div className="flex-shrink-0 text-center">
            <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center mb-2 mx-auto">
              <span className="text-white text-sm font-bold">FNP</span>
            </div>
            <span className="text-xs font-medium text-gray-700 block">More</span>
          </div>
        </div>
      </section>

      {/* For Every Relationship */}
      <section className="bg-white py-6 px-4 mt-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">For Every Relationship</h2>
          <div className="flex space-x-2">
            <button onClick={() => scrollLeft('relationship-slider')} className="p-1 rounded-full bg-gray-100">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => scrollRight('relationship-slider')} className="p-1 rounded-full bg-gray-100">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        <div id="relationship-slider" className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {relationshipCategories.map((person, index) => (
            <div key={index} className="flex-shrink-0 text-center w-16">
              <div className="w-14 h-14 rounded-full overflow-hidden mb-2 mx-auto border-2 border-pink-200">
                <img 
                  src={person.image} 
                  alt={person.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-medium text-gray-700 block">{person.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Bakery-Fresh Cakes */}
      <section className="bg-white py-6 px-4 mt-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Bakery-Fresh Cakes</h2>
          <div className="flex space-x-2">
            <button onClick={() => scrollLeft('cakes-slider')} className="p-1 rounded-full bg-gray-100">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => scrollRight('cakes-slider')} className="p-1 rounded-full bg-gray-100">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        <div id="cakes-slider" className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {cakeCategories.map((cake, index) => (
            <div key={index} className="flex-shrink-0 text-center w-24">
              <div className="w-20 h-20 rounded-lg overflow-hidden mb-2 mx-auto">
                <img 
                  src={cake.image} 
                  alt={cake.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-medium text-gray-700 leading-tight">{cake.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Personalise Your Moments */}
      <section className="bg-white py-6 px-4 mt-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Personalise Your Moments</h2>
          <div className="flex space-x-2">
            <button onClick={() => scrollLeft('personalized-slider')} className="p-1 rounded-full bg-gray-100">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => scrollRight('personalized-slider')} className="p-1 rounded-full bg-gray-100">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        <div id="personalized-slider" className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {personalizedGifts.map((gift, index) => (
            <div key={index} className="flex-shrink-0 text-center w-24">
              <div className="w-20 h-20 rounded-lg overflow-hidden mb-2 mx-auto">
                <img 
                  src={gift.image} 
                  alt={gift.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-medium text-gray-700 leading-tight">{gift.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Plants For Every Vibe */}
      <section className="bg-white py-6 px-4 mt-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Plants For Every Vibe</h2>
          <div className="flex space-x-2">
            <button onClick={() => scrollLeft('plants-slider')} className="p-1 rounded-full bg-gray-100">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => scrollRight('plants-slider')} className="p-1 rounded-full bg-gray-100">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        <div id="plants-slider" className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {plantCategories.map((plant, index) => (
            <div key={index} className="flex-shrink-0 text-center w-24">
              <div className="w-20 h-20 rounded-lg overflow-hidden mb-2 mx-auto">
                <img 
                  src={plant.image} 
                  alt={plant.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-medium text-gray-700 leading-tight">{plant.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Same Day Surprises */}
      <section className="bg-white py-6 px-4 mt-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Same Day Surprises</h2>
          <div className="flex space-x-2">
            <button onClick={() => scrollLeft('sameday-slider')} className="p-1 rounded-full bg-gray-100">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => scrollRight('sameday-slider')} className="p-1 rounded-full bg-gray-100">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        <div id="sameday-slider" className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {sameDayGifts.map((gift, index) => (
            <div key={index} className="flex-shrink-0 text-center w-24">
              <div className="w-20 h-20 rounded-lg overflow-hidden mb-2 mx-auto">
                <img 
                  src={gift.image} 
                  alt={gift.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-medium text-gray-700 leading-tight">{gift.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Home & Living Gifts */}
      <section className="bg-white py-6 px-4 mt-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Home & Living Gifts</h2>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {homeGifts.slice(0, 3).map((gift, index) => (
            <div key={index} className="relative">
              <img 
                src={gift.image} 
                alt={gift.name}
                className="w-full h-24 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black/20 rounded-lg flex items-end">
                <span className="text-white text-xs font-medium p-2">{gift.name}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3">
          {homeGifts.slice(3).map((gift, index) => (
            <div key={index} className="relative">
              <img 
                src={gift.image} 
                alt={gift.name}
                className="w-full h-24 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black/20 rounded-lg flex items-end">
                <span className="text-white text-xs font-medium p-2">{gift.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Birthday Gifts That Wow */}
      <section className="bg-white py-6 px-4 mt-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Birthday Gifts That Wow</h2>
        <div className="grid grid-cols-4 gap-3">
          {birthdayGifts.map((gift, index) => (
            <div key={index} className="text-center">
              <div className="w-full aspect-square rounded-lg overflow-hidden mb-2">
                <img 
                  src={gift.image} 
                  alt={gift.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-medium text-gray-700">{gift.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Popular in Gifting */}
      <section className="bg-white py-6 px-4 mt-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Popular In Gifting</h2>
        <div className="flex space-x-3 overflow-x-auto pb-2">
          {popularGifting.map((item, index) => (
            <div key={index} className="flex-shrink-0 text-center w-20">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-2 mx-auto">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-medium text-gray-700 block leading-tight">{item.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Tailored For Your Occasions */}
      <section className="bg-white py-6 px-4 mt-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Tailored For Your Occasions</h2>
        <div className="grid grid-cols-4 gap-3">
          {occasions.map((occasion, index) => (
            <div key={index} className="text-center">
              <div className="w-full aspect-square rounded-lg overflow-hidden mb-2">
                <img 
                  src={occasion.image} 
                  alt={occasion.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-medium text-gray-700">{occasion.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-6 px-4 mt-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Trending Products</h2>
        <div className="grid grid-cols-2 gap-4">
          {featuredProducts.map((product) => (
            <div key={product.id} className="bg-gray-50 rounded-lg overflow-hidden">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-32 object-cover"
                />
                <div className="absolute top-2 left-2">
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                    {product.badge}
                  </span>
                </div>
                <div className="absolute top-2 right-2">
                  <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
                    {product.discount}
                  </span>
                </div>
              </div>
              
              <div className="p-3">
                <h3 className="font-medium text-gray-900 text-sm mb-1">{product.name}</h3>
                
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-600 ml-1">({product.reviews})</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-pink-600">{product.price}</span>
                    <span className="text-xs text-gray-500 line-through ml-1">{product.originalPrice}</span>
                  </div>
                  <button className="bg-red-600 text-white px-3 py-1 rounded text-xs font-medium hover:bg-red-700">
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-white py-6 px-4 mt-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4">What Our Customers Say</h2>
        <div className="bg-pink-50 rounded-lg p-4">
          <div className="flex items-center mb-3">
            <img
              src={testimonials[currentTestimonial].avatar}
              alt={testimonials[currentTestimonial].name}
              className="w-12 h-12 rounded-full object-cover mr-3"
            />
            <div>
              <div className="font-medium text-gray-900">{testimonials[currentTestimonial].name}</div>
              <div className="text-sm text-gray-600">{testimonials[currentTestimonial].location}</div>
            </div>
          </div>
          
          <div className="flex items-center mb-2">
            {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
              <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
            ))}
          </div>
          
          <p className="text-sm text-gray-700 italic">"{testimonials[currentTestimonial].content}"</p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-6 px-4 mt-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-pink-50 rounded-lg">
            <Truck className="h-8 w-8 text-pink-500 mx-auto mb-2" />
            <h3 className="font-medium text-gray-900 mb-1">Same Day Delivery</h3>
            <p className="text-xs text-gray-600">Available in 400+ cities</p>
          </div>
          
          <div className="text-center p-4 bg-pink-50 rounded-lg">
            <Clock className="h-8 w-8 text-pink-500 mx-auto mb-2" />
            <h3 className="font-medium text-gray-900 mb-1">Midnight Delivery</h3>
            <p className="text-xs text-gray-600">Make it extra special</p>
          </div>
          
          <div className="text-center p-4 bg-pink-50 rounded-lg">
            <Shield className="h-8 w-8 text-pink-500 mx-auto mb-2" />
            <h3 className="font-medium text-gray-900 mb-1">100% Safe</h3>
            <p className="text-xs text-gray-600">Secure payments</p>
          </div>
          
          <div className="text-center p-4 bg-pink-50 rounded-lg">
            <Award className="h-8 w-8 text-pink-500 mx-auto mb-2" />
            <h3 className="font-medium text-gray-900 mb-1">Quality Assured</h3>
            <p className="text-xs text-gray-600">Premium products</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-red-600 text-white py-8 px-4 mt-2">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Stay Updated</h2>
          <p className="text-pink-100 mb-4">Get exclusive offers and gift ideas</p>
          
          <div className="flex gap-2 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-3 py-2 rounded text-black"
            />
            <button className="bg-white text-red-600 px-4 py-2 rounded font-medium text-sm hover:bg-gray-100">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-bold mb-3 text-pink-400">FNP</h3>
              <p className="text-gray-400 text-sm mb-4">
                India's largest gifting platform, spreading happiness since 1994.
              </p>
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">f</span>
                </div>
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">t</span>
                </div>
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">i</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3 text-pink-400">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Track Order</a></li>
                <li><a href="#" className="hover:text-white">Help & FAQ</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-4">
            <div className="flex justify-between items-center">
              <div className="flex space-x-4 text-xs">
                <span className="text-gray-400">📞 1800-266-0123</span>
                <span className="text-gray-400">✉️ care@fnp.com</span>
              </div>
              
              <div className="flex space-x-2">
                <div className="bg-white px-2 py-1 rounded text-xs text-gray-900 font-bold">VISA</div>
                <div className="bg-white px-2 py-1 rounded text-xs text-gray-900 font-bold">UPI</div>
              </div>
            </div>
            
            <div className="text-center text-xs text-gray-400 mt-4">
              © 2025 FNP. All rights reserved. Made with ❤️ in India
            </div>
          </div>
        </div>
      </footer>

   
    </div>
  );
};

export default GiftingLandingPage;