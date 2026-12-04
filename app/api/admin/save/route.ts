import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Sermons, SiteConfig } from '@/lib/models';
import type { Sermon, SiteConfig as SiteConfigType } from '@/lib/admin-types';
import mongoose from 'mongoose';

function transformSermons(sermons: any[]) {
  return sermons.map((s) => {
    if (s._id && typeof s._id === 'string' && s._id.startsWith('new_')) {
      return { ...s, _id: new mongoose.Types.ObjectId() };
    }
    return s;
  });
}

export async function POST(req: NextRequest) {
  try {
    await db();

    const contentType = req.headers.get('content-type') || '';
    let content: { sermons?: Sermon[]; siteConfig?: SiteConfigType };
    let formData: FormData | null = null;

    if (contentType.includes('multipart/form-data')) {
      formData = await req.formData();
      const contentJson = formData.get('content') as string;
      if (!contentJson) {
        return NextResponse.json({ error: 'Missing content' }, { status: 400 });
      }
      content = JSON.parse(contentJson);
    } else {
      content = await req.json();
    }

    // Save sermons
    if (content.sermons && content.sermons.length > 0) {
      await Sermons.deleteMany({});
      const sermonsToSave = transformSermons(content.sermons);
      await Sermons.insertMany(sermonsToSave);
    } else if (content.sermons === undefined) {
      // Don't touch sermons if not provided
    } else {
      // Empty array - delete all
      await Sermons.deleteMany({});
    }

    // Save site config
    if (content.siteConfig) {
      await SiteConfig.findOneAndUpdate(
        {},
        { $set: content.siteConfig },
        { upsert: true, new: true, runValidators: true }
      );
    }

    return NextResponse.json({ ok: true, savedAt: new Date().toISOString() });
  } catch (e: any) {
    console.error('Admin save error:', e);
    return NextResponse.json({ error: e.message || 'Failed to save' }, { status: 500 });
  }
}