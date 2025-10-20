
export interface Service {
  slug: string;
  title: string;
  description: string;
}

export const servicesData: Service[] = [
  {
    slug: 'Memasak-Turbo',
    title: 'Memasak Trubo',
    description: 'Kami Memasak beberapa menu Legendaris menggunakan resep masakan kungfu panda dan kitchen set yang handal dan menarik.',
  },
  {
    slug: 'Api-Keabadian',
    title: 'Api Keabadian Neraka',
    description: 'Solusi Element Api berperforma tinggi untuk kebutuhan Memasak Anda.',
  },
  {
    slug: 'Hieroglif-design',
    title: 'Hieroglif Design Dinding',
    description: 'Desain Hieroglif yang cantik dan fungsional untuk pengalaman pengguna terbaik didalam Goa Besar yang bergema.',
  },
];