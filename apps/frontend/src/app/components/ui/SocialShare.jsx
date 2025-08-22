"use client";
import { Copy } from "lucide-react";
import { SlSocialFacebook } from "react-icons/sl";
import { CiTwitter, CiLinkedin } from "react-icons/ci";
import { PiWhatsappLogoThin } from "react-icons/pi";
import React, { useState } from "react";

const AnchorTag = ({ href, Icon, title }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
    >
      <Icon className="w-4 h-4" />
      {title && <span> {title} </span>}
    </a>
  );
  
};

const postData = { url: "/", title: "/rishikesh-cart" };

function SocialShare({ post = postData }) {
  const [copied, setCopied] = React.useState(false);

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${post.url}`,
    twitter: `https://twitter.com/intent/tweet?url=${post.url}&text=${post.title}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${post.url}`,
    whatsapp: `https://api.whatsapp.com/send?text=${post.title} ${post.url}`,
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(post.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={`hidden right-0 bottom-full mt-2 bg-white border border-gray-200 rounded shadow-md text-sm z-10 group-hover/share:flex min-w-[150px]`}
    >
      <AnchorTag
        href={shareLinks.facebook}
        Icon={SlSocialFacebook}
        title="Facebook"
      />

      <AnchorTag
        href={shareLinks.facebook}
        Icon={SlSocialFacebook}
        title="Facebook"
      />

      <AnchorTag href={shareLinks.twitter} Icon={CiTwitter} title="Twitter" />

      <AnchorTag
        href={shareLinks.linkedin}
        Icon={CiLinkedin}
        title="Linkedin"
      />

      <AnchorTag
        href={shareLinks.whatsapp}
        Icon={PiWhatsappLogoThin}
        title="WhatsApp"
      />

      <button
        onClick={handleCopy}
        className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
      >
        <Copy className="w-4 h-4" />
        {copied ? "Copied!" : "Copy URL"}
      </button>
    </div>
  );
}

export default SocialShare;
