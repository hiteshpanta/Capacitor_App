import axios from 'axios'


export default async function Home() {

  const res = await axios.get('https://dummyjson.com/products');

  const products = res.data.products;

  // console.log(products)
  return (
    <div className='border-5 border-orange-50 p-6 bg-gray-50 grid gap-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2'>
      {products.map((product: any) => (
        <div key={product.id}
          className='group bg-white border rounded-3xl border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2'>
          <div className='h-48 w-full overflow-hidden bg-gray-100'>
            <img src={product.thumbnail} alt={product.title} 
              className='h-full object-cover hover:scale-105 transition duration-300'/>
          </div>

          <div className='p-4 space-y-2'>
            <h1 className='font-semibold text-lg line-clamp-1'>{product.title}</h1>
          </div>
          
          <p className='text-sm text-gray-500 line-clamp-2'>{product.description}</p>

          <div className='px-2 flex flex-cols'>
            <span className='text-xs text-gray-400'>Price</span>
            <span className='font-bold text-blue-900'>${product.price}</span>
          </div>

        </div>

      ))}
    </div>
  )
}
