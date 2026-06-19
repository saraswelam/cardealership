import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function ArrowButton({ label }) {
  const isArabic = /[\u0600-\u06FF]/.test(label);

  return (
    <button className="text-button" type="button">
      {label}
      {isArabic ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
    </button>
  );
}
