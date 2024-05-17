import { sanityClient } from '@/lib/sanityConnection';

const client = sanityClient();


export default async function handler(req, res) {
    if (req.method === 'POST') {
      try {
        const { email } = req.body;
        await client.create({
          _type: 'subscription',
          email,
        });
        res.status(200).json({ message: 'Subscription successful' });
      } catch (error) {
        res.status(500).json({ message: 'Error subscribing', error });
      }
    } else {
      res.setHeader('Allow', ['POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  }