import Image from 'next/image';
import logoHouse from '@/public/images/logos/house-transparent.png';

const Slogan = () => {
	return (
		<div className=''>
			<div className='flex items-center gap-0'>
				<Image
					src={logoHouse}
					alt='logo'
					width={100}
					height={100}
					className='p-4 lg:p-0'
				/>
				<span className='text-sm lg:text-base uppercase tracking-wider font-bold'>{`Home, Garden, & Beyond`}</span>
			</div>
		</div>
	);
};

export default Slogan;
