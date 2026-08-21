import { Component, HostListener, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface ImageLightboxData {
  images: string[];
  startIndex: number;
  name: string;
}

@Component({
  selector: 'app-image-lightbox',
  templateUrl: './image-lightbox.component.html',
  styleUrl: './image-lightbox.component.css',
})
export class ImageLightboxComponent {

  index: number;

  constructor(
    public dialogRef: MatDialogRef<ImageLightboxComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ImageLightboxData,
  ) {
    this.index = data.startIndex;
  }

  get activeImage(): string {
    return this.data.images[this.index];
  }

  prev(): void {
    this.index = (this.index - 1 + this.data.images.length) % this.data.images.length;
  }

  next(): void {
    this.index = (this.index + 1) % this.data.images.length;
  }

  close(): void {
    this.dialogRef.close();
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      this.prev();
    } else if (event.key === 'ArrowRight') {
      this.next();
    }
  }
}
