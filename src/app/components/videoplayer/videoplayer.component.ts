import { Component, ElementRef, Input, OnDestroy, OnInit, ViewChild, ViewEncapsulation, SimpleChanges, OnChanges } from '@angular/core';
import videojs from 'video.js';

@Component({
  selector: 'app-videoplayer',
  templateUrl: './videoplayer.component.html',
  styleUrls: ['./videoplayer.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class VideoplayerComponent implements OnInit, OnDestroy, OnChanges {
  @ViewChild('target', { static: true }) target: ElementRef;

  @Input() options: {
    fluid: boolean,
    autoplay: boolean,
    poster: string,
    sources: {
      src: string,
      type: string,
    }[],
  };
  player: videojs.Player;

  constructor(
    private elementRef: ElementRef,
  ) { }

  ngOnInit() {
    this.player = videojs(this.target.nativeElement, this.options, function onPlayerReady() {
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.player) {
      this.player.reset();
    }
    setTimeout(() => {
      this.options = changes.options.currentValue;
      this.player.src(changes.options.currentValue.sources[0]);
    }, 100)
  }

  ngOnDestroy() {
    if (this.player) {
      this.player.dispose();
    }
  }





}
