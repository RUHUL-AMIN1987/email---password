import React, { use } from 'react';
import { AuthContext } from '../../Context/AuthContext/AuthContext';

const Login = () => {
    const authInfo = use(AuthContext);
    const Info = authInfo
    console.log(Info);
    const handleLogin=(e)=>{
        e.preventDefault();
        // const email = e.target.email.value;
    }


    return (
        
//         <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-300 via-purple-500 to-purple-300 text-center px-4">
//             <div className="hero-content flex-col lg:flex-row-reverse">
//                 <div className="g-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md">
//                     <h1 className="text-3xl font-bold items-center px-5 pt-4">Login Now!</h1>
//                     <div className="form-control mb-4">
//                         <form>
//                             <fieldset className="fieldset">
//                                 <label className="label">Email</label>
//                                 <input type="email" className="input" name='email' placeholder="Email" />
//                                 <label className="label">Password</label>
//                                 <input type="password" className="input" name='password' placeholder="Password" />
//                                 <div><a className="link link-hover">Forgot password?</a></div>
//                                 <button className="btn btn-neutral mt-4">Login</button>
//                             </fieldset>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };


<div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-300 via-purple-500 to-purple-300 text-center px-4">
                <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg mb-8 animate-bounce">
                     Login Form
                </h1>

           <form onSubmit={handleLogin}>
                <fieldset>
                    <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md">
                        <div className="form-control mb-4">
                            <label className="label text-white font-semibold">Name</label>
                            <input type="text" placeholder="Enter your name" className="input input-bordered w-full"/>
                        </div>
                        <div className="form-control mb-4">
                            <label className="label text-white font-semibold">Email</label>
                            <input type="email" placeholder="Enter your email" className="input input-bordered w-full"/>
                        </div>
                        <div className="form-control mb-4">
                            <label className="label text-white font-semibold">Password</label>
                            <input type="password" placeholder="Enter your password" className="input input-bordered w-full"/>
                        </div>
                            <button className="btn btn-outline btn-accent w-full animate-[pulse_2s_infinite]">
                            Login
                            </button>
                    </div>
                </fieldset>
           </form>

            <div className="absolute bottom-6 text-white text-sm animate-pulse">
                Developed by <span className="font-bold">Ruhul Amin 💎</span>
            </div>
        </div>
    );
  };
export default Login;