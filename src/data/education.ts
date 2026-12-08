import type { ImageMetadata } from 'astro';
import ukm from '../assets/edu/national-university-of-malaysia.png';
import um from '../assets/edu/university-of-malaya.png';
import smkkk from '../assets/edu/smk-kota-kemuning.png';

export interface School {
  name: string;
  logo: ImageMetadata;
  study: string;
  dates: string;
  /** An extra line, e.g. results. */
  detail?: string;
}

// Newest first.
export const education: School[] = [
  {
    name: 'National University of Malaysia',
    logo: ukm,
    study: "Bachelor's Degree, Software Engineering",
    dates: 'Sep 2026 – 2030',
  },
  {
    name: 'University of Malaya',
    logo: um,
    study: 'Foundation, Physical Science',
    dates: 'Jul 2025 – May 2026',
  },
  {
    name: 'SMK Kota Kemuning',
    logo: smkkk,
    study: 'Sijil Pelajaran Malaysia (SPM), Science Stream',
    dates: '2020 – 2025',
    detail: 'Grade: 6 A+, 3 A',
  },
];
