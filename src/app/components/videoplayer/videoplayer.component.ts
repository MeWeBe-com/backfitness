import { Component, ElementRef, Input, OnDestroy, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { PlyrComponent } from 'ngx-plyr';
import * as Plyr from 'plyr';

@Component({
  selector: 'app-videoplayer',
  templateUrl: './videoplayer.component.html',
  styleUrls: ['./videoplayer.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class VideoplayerComponent implements OnInit {

  @Input() plrOption: {
    src: string,
    type: string
  }

  @Input() poster: string;

  // get the component instance to have access to plyr instance
  @ViewChild(PlyrComponent, { static: true }) plyr: PlyrComponent;

  // or get it from plyrInit event
  player: Plyr;

  constructor(
    private elementRef: ElementRef,
  ) { }


  played(event: Plyr.PlyrEvent) {
    //console.log('played', event);
  }

  ngOnInit() {
  }

  ngOnDestroy() {
  }

}
