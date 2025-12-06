import React, { useEffect } from 'react';

function Welcome() {

    useEffect(() => {
        alert(" Welcome to my React app!");
    }, []);

    return (
        <div>
            <h1>Welcome to my React app!</h1>
        </div>
    );
}

export default Welcome;
