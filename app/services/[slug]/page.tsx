
import { servicesData, type Service } from '@/app/data/services';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';

interface ServiceDetailPageProps {
  params: {
    slug: string;
  };
}


export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}


function getServiceBySlug(slug: string): Service {
  const service = servicesData.find((s) => s.slug === slug);
  
  if (!service) {
    notFound(); 
  }
  return service;
}


export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {

  const service = getServiceBySlug(params.slug);

  return (
    <div>
      <Link href="/services" className="text-blue-600 hover:underline mb-4 block">
        &larr; Kembali ke Layanan
      </Link>
      <h1 className="text-4xl font-bold mb-4">{service.title}</h1>
      <p className="text-lg text-gray-800">{service.description}</p>
    </div>
  );
}
