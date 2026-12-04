import { Component } from '@angular/core';

@Component({
  selector: 'app-reading-progress',
  styles: `
    @keyframes grow-progress {
      from {
        transform: scaleX(0);
      }
      to {
        transform: scaleX(1);
      }
    }

    /* Firefox doesn't support animation-timeline yet, so we need to use a fallback */
    .progress-bar {
      transform-origin: left;
      transform: scaleX(0);
    }

    @supports (animation-timeline: scroll()) {
      .progress-bar {
        transform-origin: left;
        animation: grow-progress linear forwards;
        animation-timeline: scroll(root block);
      }
    }
  `,
  template: ` <div class="progress-bar fixed inset-0 z-50 h-1 w-full bg-blue-400"></div> `,
})
export class ReadingProgress {}
