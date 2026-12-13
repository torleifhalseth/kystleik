import {isValidSignature, SIGNATURE_HEADER_NAME} from '@sanity/webhook';
import {revalidateTag} from 'next/cache';
import {CONTENT_TAG} from '../../../lib/content';

export async function POST(request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({error:'Webhook is not configured'}, {status:503});
  const signature = request.headers.get(SIGNATURE_HEADER_NAME);
  if (!signature) return Response.json({error:'Invalid signature'}, {status:401});
  const body = await request.text();
  if (!(await isValidSignature(body, signature, secret))) return Response.json({error:'Invalid signature'}, {status:401});
  revalidateTag(CONTENT_TAG, {expire:0});
  return Response.json({revalidated:true});
}
