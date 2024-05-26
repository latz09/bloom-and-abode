import React from 'react';


export const metadata = {
	title: 'Terms and Conditions',
	description: 'Terms and Conditions',
};

const TermsAndConditions = () => {
	const h1 = 'font-bold text-center text-xl';
	const h2 = 'font-bold text-lg';
	const p = 'mx-2 lg:mx-4 lg:text-lg';
	const section = 'grid gap-2';
    const currentYear = new Date().getFullYear();

	return (
		<div className='max-w-5xl mx-auto grid gap-6 pt-12 pb-24 px-5'>
			<h1 className={h1}>Terms and Conditions for Bloom and Abode</h1>
			<div className={section}>
				<h2 className={h2}>Copyright Notice</h2>
				<p className={p}>
					Copyright © {currentYear}. All rights reserved. All content on this site (text,
					graphics, logos, images, audio clips, digital downloads, and software)
					is the property of Bloom and Abode or its content suppliers and
					protected by international copyright laws.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>License to Use Website</h2>
				<p className={p}>
					Unless otherwise stated, Bloom and Abode and/or its licensors own the
					intellectual property rights for all material on Bloom and Abode. All
					intellectual property rights are reserved. You may access this from
					Bloom and Abode for your own personal use subjected to restrictions
					set in these terms and conditions.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>User Comments</h2>
				<p className={p}>
					This website may offer users the ability to post and exchange opinions
					and information in certain areas of the website. Bloom and Abode does
					not filter, edit, publish or review Comments prior to their presence on
					the website. Comments do not reflect the views and opinions of Bloom
					and Abode, its agents, or affiliates.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Hyperlinking to Our Content</h2>
				<p className={p}>
					{`The following organizations may link to our Website without prior
					written approval: government agencies, search engines, news
					organizations, and online directory distributors. These organizations
					may link to our home page, to publications, or to other Website
					information so long as the link: (a) is not in any way deceptive; (b)
					does not falsely imply sponsorship, endorsement or approval of the
					linking party and its products and/or services; and (c) fits within
					the context of the linking party's site.`}
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>iFrames</h2>
				<p className={p}>
					Without prior approval and written permission, you may not create
					frames around our Webpages that alter in any way the visual
					presentation or appearance of our Website.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Your Privacy</h2>
				<p className={p}>
					Please read our Privacy Policy.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Reservation of Rights</h2>
				<p className={p}>
					We reserve the right to request that you remove all links or any
					particular link to our Website. You approve to immediately remove all
					links to our Website upon request. We also reserve the right to amend
					these terms and conditions and its linking policy at any time. By
					continuously linking to our Website, you agree to be bound to and
					follow these linking terms and conditions.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Removal of links from our website</h2>
				<p className={p}>
					If you find any link on our Website that is offensive for any reason,
					you are free to contact and inform us any moment. We will consider
					requests to remove links but we are not obligated to or so or to
					respond to you directly.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Disclaimer</h2>
				<p className={p}>
					The information contained on Bloom and Abode is for general
					information purposes only. Bloom and Abode assumes no responsibility
					for errors or omissions in the contents of the Service.
				</p>
			</div>
		</div>
	);
};

export default TermsAndConditions;
