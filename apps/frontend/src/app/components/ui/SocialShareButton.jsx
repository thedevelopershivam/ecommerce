import { Facebook, Twitter, Linkedin, Link } from "lucide-react";

const SocialShareButton = ({ shareUrl, title }) => {
  const handleShare = (platform) => {
    let shareLink;
    switch (platform) {
      case "facebook":
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          shareUrl
        )}`;
        break;
      case "twitter":
        shareLink = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
          shareUrl
        )}&text=${encodeURIComponent(title)}`;
        break;
      case "linkedin":
        shareLink = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
          shareUrl
        )}&title=${encodeURIComponent(title)}`;
        break;
      case "copy":
        navigator.clipboard.writeText(shareUrl);
        alert("Link copied to clipboard!");
        return;
    }
    window.open(shareLink, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex space-x-3">
      <button
        onClick={() => handleShare("facebook")}
        className="text-blue-600 hover:text-blue-800 transition-colors"
        aria-label="Share on Facebook"
      >
        <Facebook size={20} />
      </button>
      <button
        onClick={() => handleShare("twitter")}
        className="text-blue-400 hover:text-blue-600 transition-colors"
        aria-label="Share on Twitter"
      >
        <Twitter size={20} />
      </button>
      <button
        onClick={() => handleShare("linkedin")}
        className="text-blue-700 hover:text-blue-900 transition-colors"
        aria-label="Share on LinkedIn"
      >
        <Linkedin size={20} />
      </button>
      <button
        onClick={() => handleShare("copy")}
        className="text-gray-600 hover:text-gray-800 transition-colors"
        aria-label="Copy link"
      >
        <Link size={20} />
      </button>
    </div>
  );
};

export default SocialShareButton;
