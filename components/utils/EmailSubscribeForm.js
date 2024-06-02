"use client"

import { useState } from 'react';


const EmailSubscribeForm = ({ onSubmit }) => {
    const [email, setEmail] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit(email);  // Pass the email back to the parent component
    };

    return (
        <form onSubmit={handleSubmit} className='grid gap-4 place-items-center lg:flex lg:items-center lg:space-x-6'>
            <input
                type="email"
                placeholder="Enter your email"
                className="border border-dark/40 bg-primary text-dark focus:border-dark/0 focus:outline-none focus:border-none px-2 py-2 font-bold text-center"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <button
                type="submit"
                className="border border-dark/40 bg-dark text-primary font-bold hover:bg-primary hover:text-dark px-4 py-2 shadow-lg w-full"
            >
                Subscribe Now
            </button>
        </form>
    );
};

export default EmailSubscribeForm;
