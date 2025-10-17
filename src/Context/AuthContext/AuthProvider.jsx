// import React from 'react';
// import { AuthContext } from './AuthContext';
// import { auth } from '../../Authentication/Authentication';
// import { createUserWithEmailAndPassword } from 'firebase/auth';


// const AuthProvider = ({children}) => {
//     const createUser = (email, password) =>{
//         return createUserWithEmailAndPassword(auth, email, password );
//     }
//     const authInfo = {createUser};

    
//     return (
//         <AuthContext value={authInfo}>
//             {children}
//         </AuthContext>
//     );
// };

// export default AuthProvider;


import React from 'react';
import { AuthContext } from './AuthContext';
import { auth } from '../../Authentication/Authentication';
import { createUserWithEmailAndPassword } from 'firebase/auth';

const AuthProvider = ({ children }) => {
    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };
    const signInUser = (email, password) =>{
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const authInfo = { 
        createUser,
        // signInUser,
     };

    return (
        
        <AuthContext.Provider value={{createUser}}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
