// import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, {useContext} from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../Authentication/Authentication';
// import { auth } from '../../Authentication/Authentication';

const Registration = () => {
    const {createUser} = useContext(AuthContext);
    console.log(createUser);
    const handleRegister=(e) =>{
        e.preventDefault();
        const email=e.target.email?.value;
        const password=e.target.password?.value;
        createUserWithEmailAndPassword(auth, email, password)
        .then(result=>{
            console.log(result?.user)
        })
        .catch(error=>{
            console.log(error)
        })
    }


    // const handleRegister = (even) =>{
    //     even.preventDefault();
    //     const email = even.target.email.value;
    //     const password = even.target.password.value;
    //     console.log(email, password);

    //     createUserWithEmailAndPassword(auth, email, password)
    //     .then(result=>{
    //         console.log(result)
    //     })
    //     .catch(error=>{
    //             console.log(error)
    //         })
    // }
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-300 via-purple-500 to-purple-300 text-center px-4">
            <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg mb-8 animate-bounce">
                Registration Now!
            </h1>
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md">
                    <div className="form-control mb-4">
                        <form onSubmit={handleRegister}>
                            <fieldset className="fieldset space-y-2">
                                    <div className='form-control mb-4'>
                                        <label className="label text-white font-semibold">Name</label>
                                        <input type="text" name="name" className="input input-bordered w-full" placeholder="Name"/>
                                    </div>
                                    <div className='form-control mb-4'>
                                        <label className="label text-white font-semibold">Email</label>
                                        <input  type="email"  name="email"  className="input input-bordered w-full"  placeholder="Email"  required />
                                    </div>
                                    <div className='form-control mb-4'>
                                        <label className="label text-white font-semibold">Password</label>
                                        <input  type="password"  name="password"  className="input input-bordered w-full"  placeholder="Password"  required    />
                                    </div>
                                    <div>
                                    <a className="link link-hover text-white">Forgot password?</a>
                                    </div>
                                    <button type="submit" className="btn btn-outline btn-accent w-full animate-[pulse_2s_infinite]">
                                    Registration
                                    </button>
                            </fieldset>
                        </form>
                        <p className="text-center mt-3 text-white">
                        Already have an account?{" "}
                        <Link to="/login" className="link link-primary">Login</Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* ✅ Footer text */}
            <div className="absolute bottom-6 text-white text-sm animate-pulse">
                Developed by <span className="font-bold">Ruhul AMin 💎</span>
            </div>
        </div>
    );
};

export default Registration;