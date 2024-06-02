// pages/api/subscribe.js

import { sanityClient } from '@/lib/sanityConnection';

export default async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const { email } = req.body;  // Make sure that your body parser middleware is working
            const result = await sanityClient.create({
                _type: 'subscription',
                email: email,
                subscribedAt: new Date().toISOString(),
            });
            res.status(200).json({ success: true, message: 'Subscription successful', data: result });
        } catch (error) {
            console.error('Subscription failed:', error);
            res.status(500).json({ success: false, message: 'Failed to subscribe' });
        }
    } else {
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
