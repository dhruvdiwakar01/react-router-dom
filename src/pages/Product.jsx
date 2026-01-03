import { Link } from 'react-router-dom'
const Product = () => {
  return (
    <div className="bg-black text-white px-6 md:px-16 py-20">

      <h1 className="text-4xl font-bold text-center mb-12 underline italic">
        Our Products
      </h1>

      <div className="grid md:grid-cols-3 gap-8">


        <Link  to='/product/men'>
        <div className="bg-zinc-900 p-6 rounded-xl">
          <img
            src="https://plus.unsplash.com/premium_photo-1706807135346-bff13a9d6620?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="/"
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Men's wear</h3>
          <p className="text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </p>
        </div>
        </Link>
        <Link  to='/product/men'>
        <div className="bg-zinc-900 p-6 rounded-xl">
          <img
            src="https://plus.unsplash.com/premium_photo-1706807135346-bff13a9d6620?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="/"
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Men's wear</h3>
          <p className="text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </p>
        </div>
        </Link>
        <Link  to='/product/men'>
        <div className="bg-zinc-900 p-6 rounded-xl">
          <img
            src="https://plus.unsplash.com/premium_photo-1706807135346-bff13a9d6620?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="/"
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Men's wear</h3>
          <p className="text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </p>
        </div>
        </Link>

      

        

        

      </div>

    </div>
  );
};

export default Product;
