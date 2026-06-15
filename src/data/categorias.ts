import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/translations';

import ganado from '../assets/images/ganado.jpg';
import granos from '../assets/images/granos.jpg';
import construccion from '../assets/images/construccion.jpg';
import bienesRaices from '../assets/images/granero.jpg';
import transporte from '../assets/images/transporte.jpg';
import comercio from '../assets/images/comercio.jpg';

export interface CategoriaI18n {
  nombre: string;
  resumen: string;
  items: string[];
}

export interface Categoria {
  id: string;
  numero: string;
  imagen: ImageMetadata;
  acento: 'moss' | 'barn' | 'sun' | 'clay' | 'ink';
  i18n: Record<Lang, CategoriaI18n>;
}

export const categorias: Categoria[] = [
  {
    id: 'agropecuario',
    numero: '01',
    imagen: ganado,
    acento: 'moss',
    i18n: {
      es: {
        nombre: 'Agropecuario & Ganadería',
        resumen: 'Crianza, cosecha y comercialización de lo que da la tierra hondureña.',
        items: [
          'Compra y venta de ganado de distintas razas y edades',
          'Granos básicos: maíz, frijol, sorgo, soja, trigo, arroz',
          'Vegetales: pepino, cebolla, chile, rábano, cilantro, lechuga',
          'Crianza, engorde y destace de porcinos y aves',
          'Huevos de gallina y subproductos avícolas',
          'Lácteos: leche, queso, cuajada, mantequilla, requesón',
          'Café en uva, húmedo y seco',
          'Apicultura y producción de miel',
          'Vivero: maderables, ornamentales, frutales y aromáticas',
          'Sistemas de riego, abonos orgánicos, piscicultura',
          'Alimentos balanceados para cerdos, vacas y aves',
        ],
      },
      en: {
        nombre: 'Agribusiness & Livestock',
        resumen: 'Breeding, harvesting and trading of everything the Honduran land provides.',
        items: [
          'Purchase and sale of cattle of various breeds and ages',
          'Basic grains: corn, beans, sorghum, soy, wheat, rice',
          'Vegetables: cucumber, onion, chili, radish, cilantro, lettuce',
          'Pig and poultry breeding, fattening and slaughter',
          'Chicken eggs and poultry by-products',
          'Dairy: milk, cheese, curd, butter, ricotta',
          'Coffee — cherry, wet and dry',
          'Beekeeping and honey production',
          'Nursery: timber, ornamental, fruit and aromatic plants',
          'Irrigation systems, organic fertilizer, aquaculture',
          'Balanced feed for pigs, cows and poultry',
        ],
      },
    },
  },
  {
    id: 'alimentos',
    numero: '02',
    imagen: granos,
    acento: 'sun',
    i18n: {
      es: {
        nombre: 'Alimentos & Abarrotería',
        resumen: 'Productos frescos y de despensa para hogares, comercios y restaurantes.',
        items: [
          'Pollo, embutidos, carne de res y cerdo',
          'Maseca, azúcar, arroz y básicos de despensa',
          'Abarrotería en general',
          'Productos lácteos derivados',
        ],
      },
      en: {
        nombre: 'Food & Groceries',
        resumen: 'Fresh and pantry products for homes, retailers and restaurants.',
        items: [
          'Chicken, sausages, beef and pork',
          'Corn flour, sugar, rice and pantry staples',
          'General groceries',
          'Dairy by-products',
        ],
      },
    },
  },
  {
    id: 'construccion',
    numero: '03',
    imagen: construccion,
    acento: 'barn',
    i18n: {
      es: {
        nombre: 'Construcción & Infraestructura',
        resumen: 'Del primer plano topográfico a la entrega de llaves.',
        items: [
          'Acarreo y venta: piedra, gravín, arena, grava de río y triturada, selecto',
          'Ferretería, fontanería, electricidad, carpintería',
          'Supervisión, ejecución y gestión de obras civiles',
          'Diseño de infraestructura vial y topografía',
          'Levantamiento topográfico y planificación',
          'Construcción de viviendas e infraestructura',
          'Servicios de maquinaria pesada',
        ],
      },
      en: {
        nombre: 'Construction & Infrastructure',
        resumen: 'From the first survey to handing over the keys.',
        items: [
          'Hauling and sale: stone, gravel, sand, river and crushed gravel',
          'Hardware, plumbing, electrical, carpentry',
          'Supervision, execution and management of civil works',
          'Road infrastructure design and surveying',
          'Topographic surveying and planning',
          'Housing and infrastructure construction',
          'Heavy machinery services',
        ],
      },
    },
  },
  {
    id: 'bienes-raices',
    numero: '04',
    imagen: bienesRaices,
    acento: 'moss',
    i18n: {
      es: {
        nombre: 'Bienes Raíces',
        resumen: 'Lotificación, urbanización y construcción de viviendas a la medida.',
        items: [
          'Compra y venta de propiedades, muebles e inmuebles',
          'Lotificación y urbanización de predios para venta',
          'Ventas al crédito y contado de predios, lotes y viviendas',
          'Construcción de viviendas a la medida',
        ],
      },
      en: {
        nombre: 'Real Estate',
        resumen: 'Land subdivision, urbanization and custom-built homes.',
        items: [
          'Purchase and sale of properties, movable and immovable goods',
          'Land subdivision and urbanization for sale',
          'Credit and cash sales of land, lots and homes',
          'Custom-built housing',
        ],
      },
    },
  },
  {
    id: 'transporte',
    numero: '05',
    imagen: transporte,
    acento: 'ink',
    i18n: {
      es: {
        nombre: 'Transporte & Combustibles',
        resumen: 'Logística, fletes, derivados del petróleo y servicios automotrices.',
        items: [
          'Transporte de personas y mercancías',
          'Fletes de menajes y transporte en general',
          'Gasolina, diésel, gas, aceites y lubricantes',
          'Servicio de ambulancia privada con personal capacitado',
          'Taller de mecánica',
          'Lavado y limpieza de vehículos',
          'Refacciones y repuestos nuevos y usados',
        ],
      },
      en: {
        nombre: 'Transport & Fuel',
        resumen: 'Logistics, freight, petroleum derivatives and automotive services.',
        items: [
          'Transport of people and goods',
          'Household freight and general transport',
          'Gasoline, diesel, gas, oils and lubricants',
          'Private ambulance service with trained personnel',
          'Mechanical workshop',
          'Vehicle washing and cleaning',
          'New and used auto parts',
        ],
      },
    },
  },
  {
    id: 'comercio',
    numero: '06',
    imagen: comercio,
    acento: 'clay',
    i18n: {
      es: {
        nombre: 'Comercio General',
        resumen: 'Vestuario, hogar, electrodomésticos, papelería, farmacia y floristería.',
        items: [
          'Prendas de vestir nuevas y usadas',
          'Maquillaje, zapatos, ropa interior, ropa de cama',
          'Accesorios para dama y caballero',
          'Línea blanca y electrodomésticos de importación americana',
          'Papelería, útiles escolares e insumos educativos',
          'Farmacia: venta de fármacos',
          'Floristería y decoración de eventos',
        ],
      },
      en: {
        nombre: 'General Retail',
        resumen: 'Apparel, home, appliances, stationery, pharmacy and florist.',
        items: [
          'New and used clothing',
          'Makeup, shoes, underwear, bedding',
          'Accessories for women and men',
          'White goods and US-imported home appliances',
          'Stationery, school supplies and educational items',
          'Pharmacy: medicine sales',
          'Florist and event decoration',
        ],
      },
    },
  },
];
