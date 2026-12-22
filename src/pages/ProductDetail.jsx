
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, ArrowLeft } from 'lucide-react'
import useEcomStore from '../store/ecom-store'
import { readProduct } from '../api/product'
import { numberFormat } from '../utils/number'

const ProductDetail = () => {

    // รับ ID จาก URL
    const { id } = useParams()

    // ดึงข้อมูลจาก Zustand
    const token = useEcomStore((state) => state.token)
    const actionAddtoCart = useEcomStore((state) => state.actionAddtoCart)

    // State
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // ดึงข้อมูลสินค้า
    useEffect(() => {

        const getProduct = async () => {
            try {
                setLoading(true)
                setError('')

                const res = await readProduct(token, id)

                setProduct(res.data)

            } catch (err) {
                console.log(err)
                setError('ไม่สามารถโหลดข้อมูลสินค้าได้')
            } finally {
                setLoading(false)
            }
        }

        getProduct()

    }, [id, token])

    // Loading
    if (loading) {
        return (
            <div className='text-center p-10'>
                กำลังโหลดสินค้า...
            </div>
        )
    }

    // Error
    if (error || !product) {
        return (
            <div className='text-center p-10'>
                <p className='text-red-500 mb-4'>
                    {error || 'ไม่พบสินค้า'}
                </p>

                <Link to='/shop'
                    className='bg-blue-500 text-white px-4 py-2 rounded-md'>
                    กลับไปหน้าร้านค้า
                </Link>
            </div>
        )
    }

    return (
        <div className='container mx-auto p-4'>

            {/* Back Button */}
            <Link to='/shop'
                className='inline-flex items-center gap-2 mb-6 text-gray-600 hover:text-blue-500'>
                <ArrowLeft size={18} />
                กลับไปหน้าร้านค้า
            </Link>

            {/* Product Detail */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>

                {/* Product Image */}
                <div className='bg-white p-4 rounded-md shadow-md'>

                    {
                        product.images && product.images.length > 0
                            ? <img
                                className='w-full h-96 object-contain rounded-md'
                                src={product.images[0].url}
                                alt={product.title}
                            />
                            : <div className='w-full h-96 bg-gray-200 flex items-center justify-center rounded-md'>
                                No Image
                            </div>
                    }

                </div>

                {/* Product Information */}
                <div className='bg-white p-6 rounded-md shadow-md'>

                    <h1 className='text-3xl font-bold mb-4'>
                        {product.title}
                    </h1>

                    <p className='text-gray-500 mb-6'>
                        {product.description}
                    </p>

                    <div className='text-2xl font-bold text-blue-600 mb-6'>
                        {numberFormat(product.price)} บาท/ชิ้น
                    </div>

                    {/* Add to Cart */}
                    <button
                        onClick={() => actionAddtoCart(product)}
                        className='flex items-center justify-center gap-2 bg-green-500 hover:bg-green-700 text-white w-full py-3 rounded-md shadow-md'
                    >
                        <ShoppingCart size={20} />
                        เพิ่มลงตะกร้า
                    </button>

                </div>

            </div>

        </div>
    )
}

export default ProductDetail
