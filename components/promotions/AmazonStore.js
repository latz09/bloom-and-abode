import waterCan from '@/public/images/featured/water-can.jpg';
import Image from 'next/image';
import ButtonLink from '../utils/ButtonLink';

const AmazonStore = () => {
	return (
		<div className='max-w-5xl mx-auto'>
			<div className='lg:flex bg-primary shadow-lg shadow-primary/70'>
				<div className='lg:w-1/2'>
					<Image src={waterCan} alt='Water Can' />
				</div>
				<div className=' lg:w-1/2 flex flex-col gap-4 items-center place-content-center p-12 lg:p-8 text-center'>
					<span className='font-bold'>Have You Heard?</span>
					<h2 className='font-semibold text-4xl'>{`Bloom & Abode Products Are Here!`}</h2>
					<p className="mb-2">Now Available on Amazon</p>
					<ButtonLink href={'/'} title='Shop Now' />
				</div>
			</div>{' '}
		</div>
	);
};

export default AmazonStore;
