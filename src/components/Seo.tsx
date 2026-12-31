import { Helmet } from 'react-helmet-async';
import { profile } from '../data/profile';

interface SeoProps {
  title: string;
  description: string;
  image: string;
  type?: 'website' | 'article';
  /** Textos para compartir en redes; si faltan, se usan title y description. */
  socialTitle?: string;
  socialDescription?: string;
}

export default function Seo({
  title, description, image, type = 'website', socialTitle = title, socialDescription = description
}: SeoProps) {
  const imageUrl = profile.siteUrl + image;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={socialTitle} />
      <meta property="og:description" content={socialDescription} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={socialTitle} />
      <meta name="twitter:description" content={socialDescription} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
}
