import DoctorProfileView from '@/components/DoctorProfileView';
import { DOCTORS_DETAILED } from '@/data/doctorsDetailedData';

const doctor = DOCTORS_DETAILED['dipl-arzt-awad-abuawad'];

export const metadata = {
  title: doctor.metaTitle,
  description: doctor.metaDesc,
  alternates: {
    canonical: `/team/${doctor.slug}`,
  },
  keywords: [
    'Awad Abuawad',
    'Dr. Abuawad',
    'Dr. Awad',
    'Abuawad Awad',
    'Abu Awad Winterthur',
    'Hausarzt Awad Abuawad',
    'Arzt Allgemeinmedizin Winterthur',
    'Arabischer Arzt Winterthur',
    'Hausarzt Eichgutstrasse 1'
  ],
  openGraph: {
    title: doctor.metaTitle,
    description: doctor.metaDesc,
    url: `https://hausarztpraxis-winterthur.ch/team/${doctor.slug}`,
    images: [{ url: `https://hausarztpraxis-winterthur.ch${doctor.photo}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: doctor.metaTitle,
    description: doctor.metaDesc,
    images: [`https://hausarztpraxis-winterthur.ch${doctor.photo}`],
  },
};

export default function DiplArztAwadAbuawadPage() {
  return <DoctorProfileView doctor={doctor} />;
}
