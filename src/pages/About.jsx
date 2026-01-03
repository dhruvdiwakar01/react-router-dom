const About = () => {
  return (
    <div className="bg-black text-white px-6 md:px-16 py-20 h-[95vh]">

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop"
          alt="Team work"
          className="rounded-xl shadow-lg"
        />

        <div>
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          <p className="text-gray-400 mb-4">
           Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum nostrum atque quia fugiat qui omnis obcaecati sunt? Maxime, facilis neque.
          </p>
          <p className="text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima autem, repudiandae alias deserunt quas accusantium!
          </p>
        </div>
      </div>

    </div>
  );
};

export default About;
