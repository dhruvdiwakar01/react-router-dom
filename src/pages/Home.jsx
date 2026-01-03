const Home = () => {
  return (
    <div className="text-white bg-black">

      {/* Hero Section */}
      <section className="min-h-[95vh] flex flex-col md:flex-row items-center justify-between px-6 md:px-16 gap-10">
        
        {/* Text */}
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            React Router Dom-<span className="text-gray-400">Web Practice.</span>
          </h1>
          <p className="mt-4 text-gray-400 text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Error, dolores?
          </p>

      
        </div>

        {/* Image */}
        <div className="md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1767131636996-ae27286d36fb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Modern workspace"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>

  

    </div>
  );
};

export default Home;
