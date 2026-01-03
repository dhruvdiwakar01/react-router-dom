const Contact = () => {
  return (
    <div className="bg-black text-white px-6 md:px-16 py-20">

      <h1 className="text-4xl font-bold text-center mb-12 underline italic">
        Contact Us
      </h1>

      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* Form */}
        <form className="bg-zinc-900 p-8 rounded-xl">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full mb-4 p-3 bg-black border border-gray-700 rounded-lg outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full mb-4 p-3 bg-black border border-gray-700 rounded-lg outline-none"
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full mb-4 p-3 bg-black border border-gray-700 rounded-lg outline-none"
          ></textarea>

          <button className="w-full py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition">
            Send Message
          </button>
        </form>

        {/* Image */}
        <img
          src="https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?q=80&w=1054&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Contact"
          className="rounded-xl shadow-lg"
        />

      </div>

    </div>
  );
};

export default Contact;
