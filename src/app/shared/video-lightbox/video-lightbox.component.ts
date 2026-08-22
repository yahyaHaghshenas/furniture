import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface VideoLightboxData {
  videoUrl: string;
}

@Component({
  selector: 'app-video-lightbox',
  templateUrl: './video-lightbox.component.html',
  styleUrl: './video-lightbox.component.css',
})
export class VideoLightboxComponent {

  constructor(
    public dialogRef: MatDialogRef<VideoLightboxComponent>,
    @Inject(MAT_DIALOG_DATA) public data: VideoLightboxData,
  ) { }

  close(): void {
    this.dialogRef.close();
  }
}
