import React from "react";

const ContactUs = () => {
  return (
            <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-300 via-purple-500 to-purple-300 text-center px-4">
                <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg mb-8 animate-bounce">
                    📩 Contact Us
                </h1>

            <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md">
                <div className="form-control mb-4">
                    <label className="label text-white font-semibold">Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        className="input input-bordered w-full"
                    />
                </div>

                <div className="form-control mb-4">
                    <label className="label text-white font-semibold">Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="input input-bordered w-full"
                    />
                </div>

                <div className="form-control mb-6">
                    <label className="label text-white font-semibold">Message</label>
                    <textarea
                        placeholder="Write your message..."
                        className="textarea textarea-bordered w-full"
                    ></textarea>
                </div>

                    <button className="btn btn-outline btn-accent w-full animate-[pulse_2s_infinite]">
                    Send Message
                    </button>
            </div>

            <div className="absolute bottom-6 text-white text-sm animate-pulse">
                Developed by <span className="font-bold">Ruhul Amin 💎</span>
            </div>
        </div>
    );
};

export default ContactUs;
