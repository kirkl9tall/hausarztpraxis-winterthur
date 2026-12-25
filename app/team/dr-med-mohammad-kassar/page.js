import DoctorProfileView from '@/components/DoctorProfileView';
import { DOCTORS_DETAILED } from '@/data/doctorsDetailedData';

const doctor = DOCTORS_DETAILED['dr-med-mohammad-kassar'];

export const metadata = {
  title: doctor.metaTitle,
  description: doctor.metaDesc,
  alternates: {
    canonical: `/team/${doctor.slug}`,
  },
  keywords: [
    'Mohammad Kassar',
    'Moustafa Kassar',
    'Dr. Kassar',
    'Dr Kassar Winterthur',
    'Kassar Moustafa',
    'Kardiologe Winterthur',
    'Facharzt Innere Medizin Winterthur',
    'Kardiologie Eichgutstrasse',
    'Herzuntersuchung Winterthur'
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

export default function DrMedMohammadKassarPage() {
  return <DoctorProfileView doctor={doctor} />;
}
