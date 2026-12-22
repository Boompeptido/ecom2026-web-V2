// //rafce
// import React from 'react'
// import { Link } from 'react-router-dom'
// import { ShoppingCart } from 'lucide-react';
// import useEcomStore from '../../store/ecom-store';
// import { numberFormat } from '../../utils/number'
// import { motion } from "framer-motion"

// const ProductCard = ({ item }) => {

//     const actionAddtoCart = useEcomStore((state)=>state.actionAddtoCart)

//     return (
//         <motion.div
//             initial={{opacity:0,scale:0.5}}  //คือค่าเริ่มต้น
//             animate={{opacity:1,scale:1}}    //พอทำงานไปสักพัก ความเข้มและscale จะเต็มที่
//             transition={{duration:0.5}}      //duration คือเวลาในการแสดงผล  เลยยิ่งน้อยยิ่งไว
//         >
//         <div className='border rounded-md justify-center shadow-md p-2 w-48'>

//             <div>
//                 <div className='w-full h-24 bg-gray-200 rounded-md
//                 text-center flex items-center justify-center shadow
//                 '>
//                     {
//                         item.images && item.images.length > 0
//                             ? <img src={item.images[0].url}
//                                 className='rounded-md w-full h-24 object-cover hover:scale-110'     
//                                 hover:duration-200
//                                  />
//                             : <div className='w-full h-24 bg-gray-200 rounded-md 
//                             text-center flex items-centers justify-center shadow-sm'
//                             >
//                                 No Image
//                             </div>
//                     }
//                 </div>

//             </div>

//             <div className='py-2'>
//                 <p className='text-xl truncate'>{item.title}</p>
//                 <p className='text-sm text-gray-500 truncate'>{item.description}</p>
//             </div>

//             <div className='flex justify-between items-center'>
//                 <span className='text-sm font-bold'>{numberFormat(item.price)}</span>
//                 <button 
//                 onClick={()=>actionAddtoCart(item)}
//                 className='bg-blue-500 rounded-md p-2 
//                 hover:bg-blue-600 shadow-md
//                 ' ><ShoppingCart /></button>
//             </div>


//         </div>
//         </motion.div>
//     )
// }
// export default ProductCard

// rafce
import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import useEcomStore from '../../store/ecom-store'
import { numberFormat } from '../../utils/number'
import { motion } from 'framer-motion'

const ProductCard = ({ item }) => {

    const actionAddtoCart = useEcomStore((state) => state.actionAddtoCart)

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >

            <div className='border rounded-md justify-center shadow-md p-2 w-48'>

                {/* Product Image */}
                <Link to={`/product/${item.id}`}>
                    <div className='w-full h-24 bg-gray-200 rounded-md
                        text-center flex items-center justify-center shadow cursor-pointer'>

                        {
                            item.images && item.images.length > 0
                                ? <img
                                    src={item.images[0].url}
                                    className='rounded-md w-full h-24 object-cover hover:scale-110 duration-200'
                                    alt={item.title}
                                />
                                : <div className='w-full h-24 bg-gray-200 rounded-md
                                    text-center flex items-center justify-center shadow-sm'>
                                    No Image
                                </div>
                        }

                    </div>
                </Link>

                {/* Product Information */}
                <div className='py-2'>

                    <Link to={`/product/${item.id}`}>
                        <p className='text-xl truncate hover:text-blue-500 cursor-pointer'>
                            {item.title}
                        </p>
                    </Link>

                    <p className='text-sm text-gray-500 truncate'>
                        {item.description}
                    </p>

                </div>

                {/* Price and Add Cart */}
                <div className='flex justify-between items-center'>

                    <span className='text-sm font-bold'>
                        {numberFormat(item.price)} บาท/ชิ้น
                    </span>

                    <button
                        onClick={() => actionAddtoCart(item)}
                        className='bg-blue-500 rounded-md p-2
                        hover:bg-blue-600 shadow-md text-white'
                    >
                        <ShoppingCart />
                    </button>

                </div>

            </div>

        </motion.div>
    )
}

export default ProductCard
