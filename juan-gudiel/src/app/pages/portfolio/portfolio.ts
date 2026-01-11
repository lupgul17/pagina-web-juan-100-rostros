import { Component } from '@angular/core';
import { GalleriaModule } from 'primeng/galleria';

type Photo = {
  itemImageSrc: string;
  thumbnailImageSrc: string;
  alt?: string;
  title?: string;
};

@Component({
  standalone: true,
  imports: [GalleriaModule],
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.css']
})
export class Portfolio {
  photos: Photo[] = this.buildPhotos();

  private buildPhotos(): Photo[] {
    const modules = (
      import.meta as unknown as {
        glob: (
          pattern: string,
          options?: { eager?: boolean; as?: string }
        ) => Record<string, string>;
      }
    ).glob('/src/assets/portfolio/*.{png,jpg,jpeg,webp,gif,svg}', {
      eager: true,
      as: 'url'
    });

    return Object.keys(modules)
      .sort((a, b) => a.localeCompare(b))
      .map((path, index) => {
        const label = `Rostro ${String(index + 1).padStart(2, '0')}`;
        const url = modules[path];

        return {
          itemImageSrc: url,
          thumbnailImageSrc: url,
          title: label,
          alt: label
        };
      });
  }
}
