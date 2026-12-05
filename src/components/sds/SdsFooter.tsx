import Link from "next/link";
import { SDS_COMPANY, SDS_SERVICES } from "@/lib/sdsData";

export default function SdsFooter() {
  const tel1 = `tel:${SDS_COMPANY.phonePrimary.replace(/[^0-9+]/g, "")}`;
  const tel2 = `tel:${SDS_COMPANY.phoneSecondary.replace(/[^0-9+]/g, "")}`;

  return (
    <footer className="bg-sds-black text-sds-muted border-t border-sds-border pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src={SDS_COMPANY.logo}
              alt={SDS_COMPANY.name}
              width={48}
              height={48}
              className="w-11 h-11 object-contain rounded bg-white p-1"
            />
            <h3 className="text-white font-extrabold text-base uppercase tracking-wide">
              {SDS_COMPANY.name}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-sds-muted mb-5">
            Heavy lifting, crane rentals, JCB earthmoving, and industrial steel
            fabrication in Lucknow and across Uttar Pradesh.
          </p>
          <div className="flex gap-4 text-xs font-bold uppercase tracking-wider text-sds-yellow">
            <a href={SDS_COMPANY.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Facebook
            </a>
            <a href={SDS_COMPANY.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Instagram
            </a>
            <a href={SDS_COMPANY.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:underline">
              YouTube
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-sds-yellow transition-colors">Home</Link></li>
            <li><Link href="/equipment" className="hover:text-sds-yellow transition-colors">Equipment</Link></li>
            <li><Link href="/services" className="hover:text-sds-yellow transition-colors">Services</Link></li>
            <li><Link href="/projects" className="hover:text-sds-yellow transition-colors">Projects</Link></li>
            <li><Link href="/gallery" className="hover:text-sds-yellow transition-colors">Gallery</Link></li>
            <li><Link href="/about" className="hover:text-sds-yellow transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-sds-yellow transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4">
            Services
          </h4>
          <ul className="space-y-2.5 text-sm">
            {SDS_SERVICES.map((svc) => (
              <li key={svc.slug}>
                <Link href="/services" className="hover:text-sds-yellow transition-colors">
                  {svc.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4">
            Headquarters
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <strong className="text-white">Phone:</strong>{" "}
              <a href={tel1} className="hover:text-sds-yellow">{SDS_COMPANY.phonePrimary}</a>,{" "}
              <a href={tel2} className="hover:text-sds-yellow">{SDS_COMPANY.phoneSecondary}</a>
            </li>
            <li>
              <strong className="text-white">Email:</strong>{" "}
              <a href={`mailto:${SDS_COMPANY.email}`} className="hover:text-sds-yellow">
                {SDS_COMPANY.email}
              </a>
            </li>
            <li>
              <strong className="text-white">Hours:</strong> {SDS_COMPANY.workingHours}
            </li>
            <li>
              <strong className="text-white">Address:</strong> {SDS_COMPANY.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sds-border py-5 pb-20 sm:pb-5 text-center text-xs text-sds-muted">
        <div className="max-w-7xl mx-auto px-4">
          &copy; {new Date().getFullYear()} {SDS_COMPANY.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
