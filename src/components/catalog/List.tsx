'use client';

import { DATA } from '../../modules/product/mock/products';
import { Card, CardContent } from '../ui';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';

export default function CatalogList() {
  const images = DATA[0].images;

  const params = useSearchParams();
  const id = params.get('id');
  console.log(id);

  return (
    <div className="flex flex-wrap justify-center mb-4">
      {images.map((_image, index) => {
        return (
          <div className="p-1" key={index}>
            <Card>
              <CardContent className="w-[400px] h-[400px] flex justify-center items-center p-6">
                <Image
                  src={_image?.image}
                  alt="gallery"
                  width={400}
                  height={400}
                  className="hover:scale-105 transform transition-transform duration-300"
                />
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
