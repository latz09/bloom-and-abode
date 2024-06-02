'use client';
import { useState } from 'react';

const EmailSubscribe = () => {
	const [email, setEmail] = useState('');
	const [feedback, setfeedback] = useState('');
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (event) => {
		event.preventDefault();
		setLoading(true);
		try {
			const response = await fetch('/api/subscribe', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ email: email }), // Make sure to stringify your payload
			});
			const data = await response.json();
			if (response.ok) {
				setEmail(''); // Clear the input after successful subscription
				setfeedback('Thank you for subscribing!');
				setLoading(false);
			} else {
				throw new Error(data.message || 'Failed to subscribe');
				
			}
		} catch (error) {
			console.error('Subscription failed:', error);
			setfeedback(error.message); // Error feedback for the user
			setLoading(false);
		}
	};

	return (
		<form
			onSubmit={handleSubmit}
			className='grid gap-4 place-items-center lg:flex lg:items-center lg:space-x-6'
		>
			{feedback === '' ? (
				<div
					className={`${loading ? 'opacity-30' : ''} grid gap-4 place-items-center lg:flex lg:items-center lg:space-x-6`}
				>
					<input
						type='email'
						placeholder='Enter your email'
						className='border border-dark/40 bg-primary text-dark focus:border-dark/0 focus:outline-none focus:border-none px-2 py-2 font-bold text-center'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
					/>
					<button
						type='submit'
						className='border border-dark/40 bg-dark text-primary font-bold hover:bg-primary hover:text-dark px-4 py-2 shadow-lg w-full'
						disabled = {loading}
					>
						Subscribe Now
					</button>
				</div>
			) : (
				<div className="lg:text-xl">{feedback} </div>
			)}
		</form>
	);
};

export default EmailSubscribe;
