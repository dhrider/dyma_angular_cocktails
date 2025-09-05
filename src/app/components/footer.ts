import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  template: `
    <p class="text-sm semi-bold">&copy; Philippe Bordmann - 2025</p>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: row;
      background-color: var(--gray-700);
      justify-content: center;
      color: white;
      height: 56px;

    }
  `
})
export class Footer {

}
