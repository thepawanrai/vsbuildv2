import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | VS Buildscape"
        description="The requested page could not be found on VS Buildscape."
        path="/404"
      />
      <section className="py-24 lg:py-32 bg-[#FBFCFE] dark:bg-[#0B0B0F]">
        <Reveal className="mx-auto max-w-2xl px-4 text-center space-y-5">
          <p className="text-sm font-bold uppercase tracking-widest text-[#0B0B0F] dark:text-white">
            404
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0B0B0F] dark:text-white">
            Page Not Found
          </h1>
          <p className="text-base text-[#2F3033] dark:text-[#D1D5DB]">
            The page you are looking for may have moved or does not exist.
            Return to the VS Buildscape homepage or explore our services.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-pill btn-pill--dark">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link to="/services" className="btn-pill btn-pill--outline">
              View Services
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
