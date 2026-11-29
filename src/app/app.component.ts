import { Component, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private scroller = inject(ViewportScroller);
  year = new Date().getFullYear();

  constructor() {
    this.scroller.setOffset(() => {
      const header = document.querySelector('.app-header');
      const headerHeight = header ? header.getBoundingClientRect().height : 72;
      return [0, headerHeight + 20];
    });
  }
}
