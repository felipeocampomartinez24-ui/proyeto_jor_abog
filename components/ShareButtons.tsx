'use client';

import React from 'react';
import { Share2 } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

interface ShareButtonsProps {
  title: string;
  slug: string;
}

export default function ShareButtons({ title, slug }: ShareButtonsProps) {
  const getArticleUrl = () => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/articulo/${slug}`;
    }
    return `${siteConfig.url}/articulo/${slug}`;
  };

  const handleShare = (platform: 'whatsapp' | 'x' | 'facebook') => {
    const url = encodeURIComponent(getArticleUrl());
    const text = encodeURIComponent(`${title} — ${siteConfig.name}`);

    let shareUrl = '';
    if (platform === 'whatsapp') {
      shareUrl = `https://api.whatsapp.com/send?text=${text}%20${url}`;
    } else if (platform === 'x') {
      shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
    } else if (platform === 'facebook') {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    }

    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-t border-b border-[#E5E7EB]">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#4B5563]">
        <Share2 className="w-4 h-4 text-[#B48A3E]" />
        <span>Compartir este artículo</span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleShare('whatsapp')}
          className="px-3.5 py-2 text-xs font-medium bg-[#FFFFFF] text-[#0F2942] border border-[#0F2942] rounded-[4px] hover:bg-[#0F2942] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          WhatsApp
        </button>

        <button
          type="button"
          onClick={() => handleShare('x')}
          className="px-3.5 py-2 text-xs font-medium bg-[#FFFFFF] text-[#0F2942] border border-[#0F2942] rounded-[4px] hover:bg-[#0F2942] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Compartir en X
        </button>

        <button
          type="button"
          onClick={() => handleShare('facebook')}
          className="px-3.5 py-2 text-xs font-medium bg-[#FFFFFF] text-[#0F2942] border border-[#0F2942] rounded-[4px] hover:bg-[#0F2942] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Facebook
        </button>
      </div>
    </div>
  );
}
