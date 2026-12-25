import DoctorProfileView from '@/components/DoctorProfileView';
import { DOCTORS_DETAILED } from '@/data/doctorsDetailedData';

const doctor = DOCTORS_DETAILED['dr-jamil-alsaaydeh'];

export const metadata = {
  title: doctor.metaTitle,
  description: doctor.metaDesc,
  alternates: {
    canonical: `/team/${doctor.slug}`,
  },
  keywords: [
    'Dr. Jamil Alsaaydeh',
    'Jamil Alsaaydeh',
    'Urologe Winterthur',
    'Facharzt für Urologie',
    'Vasektomie Winterthur',
    'Beschneidung Winterthur',
    'Urologie Eichgutstrasse',
    'Dr. med. Jamil Alsaaydeh',
    'Dr Jamil Winterthur',
    'Urologen Winterthur',
    'Männerarzt Winterthur',
    'Praxis für Urologie Winterthur',
    'Alsaaydeh'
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

export default function DrJamilAlsaaydehPage() {
  return <DoctorProfileView doctor={doctor} />;
}
