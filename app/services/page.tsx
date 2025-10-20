import Link from 'next/link';

import { servicesData, type Service } from '../data/services';
import React from 'react';

export default function ServicesPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Layanan Kami</h1>
      <div className="grid md:grid-cols-3 gap-6">

        {servicesData.map((service: Service) => (
          <div
            key={service.slug}
            className="border p-4 rounded-lg shadow hover:shadow-lg"
          >
            <h2 className="text-2xl font-semibold mb-2">{service.title}</h2>
            <p className="text-gray-700 mb-4">
              {service.description.substring(0, 100)}...
            </p>
            <Link
              href={`/services/${service.slug}`} 
              className="text-blue-600 hover:underline"
            >
              Baca Selengkapnya
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}