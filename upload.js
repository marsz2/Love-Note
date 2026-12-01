import { handleUpload } from '@vercel/blob/client';
const ADMIN = (process.env.ADMIN_ID || 'admin') + ':' + (process.env.ADMIN_PASS || '123');
export default async function handler(req, res) {
  try {
    const json = await handleUpload({
      body: req.body, request: req,
      onBeforeGenerateToken: async (_p, clientPayload) => {
        if (clientPayload !== ADMIN) throw new Error('admin only');
        return { allowedContentTypes: ['image/*', 'video/*'], addRandomSuffix: true };
      },
      onUploadCompleted: async () => {}
    });
    res.json(json);
  } catch (e) { res.status(400).json({ error: e.message }); }
}
