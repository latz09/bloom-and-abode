'use client';
import Image from 'next/image';
import { useState } from 'react';
import logo from '@/public/images/logos/side-by-side-transparent-small.png';
import Heading from '../utils/typography';

const Modal = ({ isOpen, image, title, onClose }) => {
	const [color, setColor] = useState('#CAA58B'); // Default color
	const [textColor, setTextColor] = useState('text-[#FFFDFB]');
	if (!isOpen) return null;

	const handleColorChange = (newColor) => {
		setColor(newColor);
	};
	const handleTextColorToggle = () => {
		setTextColor(textColor === 'text-dark' ? 'text-[#FFFDFB]' : 'text-dark');
	};

	const colorOptions = ['#CAA58B', '#D0DACF', '#CDD19F']; // Define color options

	return (
		<div className='fixed inset-0 z-50 bg-dark flex justify-center items-center'>
			<div className='relative w-full h-full flex flex-col'>
				<CloseButton onClick={onClose} />
				<div
					className='flex-grow flex flex-col justify-between relative'
					style={{ backgroundColor: color }}
				>
					<Image src={image} alt={title} width={850} height={850} priority={true} />
					<div
						className={`flex flex-col justify-between tracking-widest ${textColor} h-full `}
					>
						<div className='grid items-center h-full '>
							<div className='m-6 mr-10 grid pb-1 '>
								<h3 className='text-4xl leading-[3rem] lg:text-6xl'>{title}</h3>
								{/* <span className='font-semibold'>LEARN MORE</span> */}
							</div>
                            <div className='grid place-items-center py-[10px] bg-[#F1E9DE] text-dark text-xl tracking-widest  '>
							www.BloomAndAbode.com
						</div>
						</div>
					
					</div>
				</div>
				<div className='h-[20vh] bg-darkBlog pt-2 pb-4 flex gap-4 justify-around items-center'>
					<button
						onClick={handleTextColorToggle}
						className={` py-1 px-4 text-xs shadow-lg shadow-primary/30  ${textColor === 'text-dark ' ? 'bg-dark text-light' : 'bg-[#FFFDFB] text-dark'}`}
					>
						Text Color
					</button>
					<ColorToggle
						currentColor={color}
						onColorChange={handleColorChange}
						colors={colorOptions}
					/>
				</div>
			</div>
		</div>
	);
};

const CloseButton = ({ onClick }) => {
	return (
		<div className='flex justify-between  items-center h-[20vh] bg-darkBlog p-4'>
			<button
				onClick={onClick}
				className='p-2 text-sm rounded hover:bg-gray-300 text-light'
			>
				X
			</button>
		</div>
	);
};
const ColorToggle = ({ currentColor, onColorChange, colors }) => {
	return (
		<div className='flex justify-center items-center '>
			{colors.map((color) => (
				<button
					key={color}
					style={{ backgroundColor: color }}
					className={`rounded-full h-10 w-10 mx-2 shadow shadow-primary/30`}
					onClick={() => onColorChange(color)}
				></button>
			))}
		</div>
	);
};

const SocialPostListing = ({ image, title, index, category }) => {
	const bgColor = index % 2 === 0 ? 'bg-primary' : 'bg-dark/10';
	const [isModalOpen, setIsModalOpen] = useState(false);

	return (
		<>
			<div
				key={title}
				className={`flex items-center gap-2 px-4 py-4 shadow ${bgColor} cursor-pointer`}
				onClick={() => setIsModalOpen(true)}
			>
				<Image src={image} alt={title} width={150} height={150} className='' />
				<div className='grid gap-1 place-items-center w-full mx-4'>
					<span className='font-bold text-sm text-darkBlog/70'>{category}</span>
					<h4 className='w-full text-center font-bold text-lg'>{title}</h4>
				</div>
			</div>
			<Modal
				isOpen={isModalOpen}
				image={image}
				title={title}
				onClose={() => setIsModalOpen(false)}
			/>
		</>
	);
};

export default SocialPostListing;
