import { Injectable } from '@angular/core';
import { GeneralService } from './general.service';
import { GlobaldataService } from './globaldata.service';
import { MediaCapture, MediaFile, CaptureError, CaptureVideoOptions } from '@awesome-cordova-plugins/media-capture/ngx';
import { FileTransfer, FileUploadOptions, FileTransferObject } from '@awesome-cordova-plugins/file-transfer/ngx';
import { File } from '@awesome-cordova-plugins/file/ngx';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CameraService {

  constructor(
    private mediaCapture: MediaCapture,
    private transfer: FileTransfer,
    private file: File,
    private general: GeneralService,
  ) { }

  recordVid(limit, d): Promise<any> {
    let options: CaptureVideoOptions = { limit: limit, quality: 80, duration: d };
    return new Promise(resolve => {
      this.mediaCapture.captureVideo(options).then((data: MediaFile[]) => {
        resolve(data);
      },
        (err: CaptureError) => {
          console.error(err)
          resolve(err);
        })
    })
  }

  uploadVideo(path: string, url: string, fileType: string, data): Observable<any> {
    const fileTransfer: FileTransferObject = this.transfer.create();
    let options: FileUploadOptions = {
      fileKey: "videos",
      fileName: fileType,
      chunkedMode: false,
      params: data,
      headers: { Authorization: 'Bearer ' + GlobaldataService.loginToken },
    };

    console.log(options)

    return new Observable(result => {
      // Start the official upload
      fileTransfer.upload(path, this.general.globalVidUrl + url, options).then((data) => {
        let res = JSON.parse(data.response);
        result.next(res);
      }, err => {
        result.error(err);
      });
    });
  }
}
