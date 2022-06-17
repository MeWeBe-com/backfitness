import { Injectable } from '@angular/core';
import { MediaCapture, MediaFile, CaptureError, CaptureVideoOptions } from '@awesome-cordova-plugins/media-capture/ngx';

@Injectable({
  providedIn: 'root'
})
export class CameraService {

  constructor(
    private mediaCapture: MediaCapture
  ) { }

  recordVid(limit): Promise<any> {
    let options: CaptureVideoOptions = { limit: limit, quality: 80 };
    return new Promise(resolve => {
      this.mediaCapture.captureVideo(options).then((data: MediaFile[]) => {
        resolve(data);
      },
        (err: CaptureError) => {
          console.error(err)
        })
    })
  }
}
