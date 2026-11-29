import { Component, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

type Theme = 'light' | 'dark';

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
  theme: Theme = 'light';

  constructor() {
    this.scroller.setOffset(() => {
      const header = document.querySelector('.app-header');
      const headerHeight = header ? header.getBoundingClientRect().height : 72;
      return [0, headerHeight + 20];
    });

    const savedTheme = localStorage.getItem('porto-theme');
    const initialTheme: Theme =
      savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';

    this.setTheme(initialTheme);
  }

  toggleTheme(): void {
    this.setTheme(this.theme === 'dark' ? 'light' : 'dark');
  }

  private setTheme(theme: Theme): void {
    this.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem('porto-theme', theme);
  }
}
