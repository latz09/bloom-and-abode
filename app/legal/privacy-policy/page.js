import React from 'react';


export const metadata = {
	title: 'Privacy Policy',
	description: 'Privacy Policy',
};

const PrivacyPolicy = () => {
	const h1 = 'font-bold text-center text-xl';
	const h2 = 'font-bold text-lg';
	const p = 'mx-2 lg:mx-4 lg:text-lg';
    const section = 'grid gap-2';

	return (
		<div className='max-w-5xl mx-auto grid gap-6 pt-12 pb-24 px-5'>
			<h1 className={h1}>Privacy Policy for Bloom and Abode</h1>
			<div className={section}>
				<h2 className={h2}>Introduction</h2>
				<p className={p}>
					Welcome to Bloom and Abode. This privacy policy explains how we handle
					and protect your personal information and your rights in relation to
					that information.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Information Collection</h2>
				<p className={p}>
					Bloom and Abode does not collect personal information from our
					visitors. Our website analytics, provided by Vercel, collect
					aggregated data such as the total number of visitors, page views, and
					sources of traffic (e.g., Instagram, Pinterest, Google).
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Information Use</h2>
				<p className={p}>
					The information we collect through Vercel analytics is used solely to
					analyze site performance, improve functionality, and enhance the user
					experience on our website.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Affiliate Disclosure</h2>
				<p className={p}>
					Bloom and Abode participates in the Amazon Services LLC Associates
					Program, an affiliate advertising program designed to provide a means
					for sites to earn advertising fees by advertising and linking to
					Amazon.com. As part of this program, we post customized links,
					provided by Amazon, to track the referrals to their website. This
					program utilizes cookies to track visits for the purposes of assigning
					commission on these sales.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Cookies and Tracking Technologies</h2>
				<p className={p}>
					Our website uses cookies primarily for the purpose of enhancing the
					user experience and analyzing site performance through Vercels
					analytics tools. These tools help us understand how our site is being
					used and enable us to improve our services.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Third-Party Disclosure</h2>
				<p className={p}>
					We use Vercel analytics to gather data about how visitors use our
					site. Additionally, as participants in the Amazon Services LLC
					Associates Program, we provide affiliate links on our website.
					Clicking on these links may direct you to Amazon.com, where Amazon may
					collect personal information from you. No other third-party has access
					to your data through our website.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Data Security</h2>
				<p className={p}>
					We take reasonable measures to protect the data collected through our
					website. However, no internet transmission is ever completely secure
					or error-free. While we strive to protect your data, we cannot
					guarantee its absolute security.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>User Rights</h2>
				<p className={p}>
					You have the right to request access to the personal information we
					collect from you, change that information, or delete it in some
					circumstances. To request to review, update, or delete your personal
					information, please contact us directly.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>{`Children's Privacy`}</h2>
				<p className={p}>
					Our website does not address anyone under the age of 13. We do not
					knowingly collect personally identifiable information from children
					under 13. If you believe that a child under the age of 13 has provided
					us with personal information, please contact us, and we will endeavor
					to remove the information from our servers.
				</p>
			</div>
			<div className={section}>
				<h2 className={h2}>Changes to This Policy</h2>
				<p className={p}>
					We may update our Privacy Policy from time to time. We will notify you
					of any changes by posting the new Privacy Policy on this page. We
					encourage you to review this Privacy Policy periodically for any
					changes.
				</p>
			</div>
		</div>
	);
};

export default PrivacyPolicy;
