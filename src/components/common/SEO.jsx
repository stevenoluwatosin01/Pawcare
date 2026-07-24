import { Helmet } from "react-helmet-async";

export default function SEO({ title, description }) {
  const fullTitle = title ? `${title} | PawCare Veterinary` : "PawCare Veterinary Hospital & Pet Care Center";
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || "Compassionate, modern veterinary care, grooming, boarding, and adoption."} />
    </Helmet>
  );
}
