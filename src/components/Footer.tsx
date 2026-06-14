import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import { WHATSAPP_URL } from "@/lib/config";

const phones = [
  "Malaysia: +6018 707 8770",
  "Singapore: +65 9358 6606",
  "Indonesia: +62 8965 367 9469",
  "Cambodia: +855 076 3441 970",
];

function EmailIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="white" strokeWidth="1.6" />
      <path d="m4 7 8 6 8-6" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 5 5L15.5 11l4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 4.5 5a2 2 0 0 1 2-2Z"
        stroke="white"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="white" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.6" />
      <circle cx="17.5" cy="6.5" r="1" fill="white" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.042zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="flex flex-col gap-[72px] bg-n900 px-6 py-[100px] md:px-12 lg:px-20">
      <Reveal className="flex items-start justify-between gap-8">
        <h2 className="max-w-[1280px] whitespace-pre-line text-[40px] font-bold text-white md:text-[60px]">
          {"Contact us today and\nlet us help your business!"}
        </h2>
        <Logo size={48} className="shrink-0" />
      </Reveal>

      <Reveal className="flex w-full max-w-[412px] flex-col gap-8">
        <p className="text-[24px] font-bold text-white md:text-[32px]">
          Get in touch with us:
        </p>
        <div className="flex items-center gap-3">
          <EmailIcon />
          <a
            href="mailto:enquiry@actomate.ai"
            className="text-[20px] text-white/70 transition-colors hover:text-white md:text-[24px]"
          >
            enquiry@actomate.ai
          </a>
        </div>
        <div className="flex items-start gap-3">
          <PhoneIcon />
          <ul className="flex flex-col gap-1">
            {phones.map((phone) => (
              <li key={phone} className="text-[20px] text-white/70 md:text-[24px]">
                {phone}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className="flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[16px] text-white/70">
          copyright © Actomate™ 2025. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="#"
            aria-label="Actomate on Instagram"
            className="text-white/70 transition-opacity hover:opacity-100"
          >
            <InstagramIcon />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Actomate on WhatsApp"
            className="text-white/70 transition-opacity hover:opacity-100"
          >
            <WhatsAppIcon />
          </a>
          <a
            href="#"
            aria-label="Actomate on Facebook"
            className="text-white/70 transition-opacity hover:opacity-100"
          >
            <FacebookIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
