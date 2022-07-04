import { Component, OnInit } from '@angular/core';
import { CameraService } from 'src/app/providers/camera.service';
import { GeneralService } from 'src/app/providers/general.service';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Capacitor } from '@capacitor/core';
import { GlobaldataService } from 'src/app/providers/globaldata.service';
declare var Chart: any

@Component({
  selector: 'app-videolist',
  templateUrl: './videolist.page.html',
  styleUrls: ['./videolist.page.scss'],
})
export class VideolistPage implements OnInit {

  list = [
    {
      id: 1,
      name: 'Standing (Shoulder stance)',
      video: '',
      aboveFifty: false
    },
    {
      id: 2,
      name: 'Standing (Narrow stance)',
      video: '',
      aboveFifty: false
    },
    {
      id: 3,
      name: 'Standing 1 leg heal (Left)',
      video: '',
      aboveFifty: true
    },
    {
      id: 4,
      name: 'Standing 1 leg heal (right)',
      video: '',
      aboveFifty: true
    },
    {
      id: 5,
      name: 'Standing 1 leg (Right)',
      video: '',
      aboveFifty: false
    },
    {
      id: 6,
      name: 'Standing 1 leg (Left)',
      video: '',
      aboveFifty: false
    },
    {
      id: 7,
      name: 'Standing 1 leg squat (Right)',
      video: '',
      aboveFifty: false
    },
    {
      id: 8,
      name: 'Standing 1 leg squat (Left)',
      video: '',
      aboveFifty: false
    },
    {
      id: 9,
      name: 'Standing squat',
      video: '',
      aboveFifty: false
    },
    {
      id: 10,
      name: 'Neck rotation (left)',
      video: '',
      aboveFifty: false
    },
    {
      id: 11,
      name: 'Neck rotation (right)',
      video: '',
      aboveFifty: false
    },
    {
      id: 12,
      name: 'Neck flexion (down)',
      video: '',
      aboveFifty: false
    },
    {
      id: 13,
      name: 'Neck extension (up)',
      video: '',
      aboveFifty: false
    },
    {
      id: 14,
      name: 'Shoulder (arms up)',
      video: '',
      aboveFifty: false
    },
    {
      id: 15,
      name: 'Shoulder (arms sides up)',
      video: '',
      aboveFifty: false
    },
    {
      id: 16,
      name: 'Trunk flexion (touch toes)',
      video: '',
      aboveFifty: false
    },
    {
      id: 17,
      name: 'Trunk extension (bend backwards)',
      video: '',
      aboveFifty: false
    },
    {
      id: 18,
      name: 'Side bend (left)',
      video: '',
      aboveFifty: false
    },
    {
      id: 19,
      name: 'Side bend (right)',
      video: '',
      aboveFifty: false
    }
  ];

  isOpen: boolean = false;
  isOpenIndex = null;

  showForm: boolean = false;

  constructor(
    public camera: CameraService,
    public general: GeneralService
  ) { }

  ngOnInit() {
  }

  async recVid(i) {
    this.isOpenIndex = i;
    this.isOpen = true;
  }

  timesUp(event) {
    if (event.action == "done") {
      setTimeout(async () => {
        let res = await this.camera.recordVid(1, 10);
        if (res) {
          this.isOpen = false;
          await this.general.presentLoading();
          this.uploadVid(res[0].fullPath, this.isOpenIndex);
        }
      })
    }
  }

  async getVideoUrl(path) {
    const file = await Filesystem.readFile({
      path: path,
    });
    return `data:video/mp4;base64,${file.data}`;
  }

  deleteVideo(i) {
    this.list[i].video = '';
  }

  uploadVid(path, i) {
    this.camera.uploadVideo(path, 'UploadBoxesImage', path.split('/').pop()).subscribe(async (res: any) => {
      if (res.status == true) {
        await this.general.stopLoading();
        this.list[i].video = res.data.url;
        this.showForm = true;
        setTimeout(() => {
          this.showChart(i);
        }, 100)
      }
    }, async (e) => {
      console.log(e)
      await this.general.stopLoading();
    })
  }

  showChart(i) {
    let ctx = document.getElementById('vidChart' + i);
    let myChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [
          '1',
          '2',
          '3',
          '4',
          '5',
          '6'
        ],
        datasets: [{
          label: 'X',
          lineTension: 0.4,
          data: [12, 19, 3, 5, 2, 15],
          borderColor: [
            'red',
          ],
          borderWidth: 1
        },
        {
          label: 'Y',
          lineTension: 0.4,
          data: [10, 19, 13, 15, 12, 15],
          borderColor: [
            'green',
          ],
          borderWidth: 1
        },
        {
          label: 'Z',
          lineTension: 0.4,
          data: [5, 19, 23, 35, 20, 15],
          borderColor: [
            'blue',
          ],
          borderWidth: 1
        }]
      }
    });
  }

  toForm() {
    let r = this.list.filter(e => e.video !== '');
    if (r.length == 0) {
      this.general.presentToast('Please Upload at least 1 Video.');
      return
    }
    GlobaldataService.videoData = r;
    this.general.goToPage('tabs/forms');
  }


}
