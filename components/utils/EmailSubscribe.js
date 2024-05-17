'use client';
import { useState } from 'react';

const EmailSubscribe = ({ color }) => {
	const [email, setEmail] = useState('');

	const handleSubmit = async (event) => {
		event.preventDefault();
		try {
		  const response = await fetch('/api/subscribe', {
			method: 'POST',
			headers: {
			  'Content-Type': 'application/json',
			},
			body: JSON.stringify({ email }),
		  });
		  const data = await response.json();
		  console.log('Server response:', data);
		  setEmail(''); // Reset the input after a successful submit
		} catch (error) {
		  console.error('Subscription error:', error);
		}
	  };

	return (
		<form
			onSubmit={handleSubmit}
			className='grid gap-4 place-items-center lg:flex lg:items-center lg:space-x-6'
		>
			<input
				type='email'
				placeholder='Enter email'
				className="border border-dark/40 bg-primary text-dark focus:border-dark/0 focus:outline-none focus:border-none px-2 py-2 font-bold text-center"

				value={email}
				onChange={(e) => setEmail(e.target.value)}
				required
			/>

			<button
				type='submit'
				className={`border border-dark/40 bg-dark text-primary  font-bold hover:bg-primary hover:text-dark px-4 py-2 shadow-lg w-full`}
			>
				Subscribe Now
			</button>
		</form>
	);
};

export default EmailSubscribe;
