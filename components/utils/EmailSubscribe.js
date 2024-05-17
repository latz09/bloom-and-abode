'use client';
import { useState } from 'react';
import { sanityClient } from '@/lib/sanityConnection';

const EmailSubscribe = ({ color }) => {
	const client = sanityClient;
	const [email, setEmail] = useState('');

	const handleSubmit = async (event) => {
		event.preventDefault();

		try {
			// Posting data to Sanity
			const result = await client.create({
				_type: 'document',
				address: email,
				subscribedOn: new Date().toISOString(),
			});

			console.log('Email saved', result);
			alert('Thank you for subscribing!');
			setEmail(''); // Clear the form
		} catch (error) {
			console.error('Failed to save email', error);
			alert('Failed to subscribe, please try again.');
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
				className='border border-dark/40 bg-primary text-dark focus:border-dark/0 focus:outline-none focus:border-none px-2 py-2 font-bold text-center'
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

