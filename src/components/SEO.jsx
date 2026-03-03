import React from 'react';
import { Helmet } from 'react-helmet';

const SEO = ({ title, description, image, url }) => {
  const siteTitle = 'Aneka Infra Pvt Ltd';
  const defaultDescription = 'Professional construction, civil & infrastructure development services in Mumbai. Building strong infrastructure for the future.';
  const siteUrl = 'https://anekainfra.com';
  const defaultImage = 'https://horizons-cdn.hostinger.com/a781a732-97b5-4f13-b8c8-83323298b372/6f0022cc794d93685ec9ccae9286528a.png';

  return (
    <Helmet>
      <title>{title ? `${title} | ${siteTitle}` : siteTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <link rel="canonical" href={url ? `${siteUrl}${url}` : siteUrl} />
      
      <meta property="og:title" content={title || siteTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:url" content={url ? `${siteUrl}${url}` : siteUrl} />
      <meta property="og:type" content="website" />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title || siteTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
      <meta name="twitter:image" content={image || defaultImage} />

      <script type="application/ld+json">
        {`
          {
            "@context": "https://schema.org",
            "@type": "ConstructionBusiness",
            "name": "Aneka Infra Pvt Ltd",
            "image": "${defaultImage}",
            "url": "${siteUrl}",
            "telephone": "+918887587494",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Innov8 Solitaire Corporate Park, 7th Floor, Unit 1171–1172, Andheri (East)",
              "addressLocality": "Mumbai",
              "postalCode": "400093",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 19.1136,
              "longitude": 72.8697
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
              ],
              "opens": "09:00",
              "closes": "18:00"
            }
          }
        `}
      </script>
    </Helmet>
  );
};

export default SEO;