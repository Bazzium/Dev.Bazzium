import { Component } from '@angular/core';

@Component({
  selector: 'app-arrow-up-right',
  host: { 'aria-hidden': 'true' },
  template: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"
      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  `,
  styles: [`
    :host { display: inline-block; width: 1em; height: 1em; vertical-align: -.125em; }
    svg { display: block; width: 100%; height: 100%; }
  `],
})
export class ArrowUpRight {}
