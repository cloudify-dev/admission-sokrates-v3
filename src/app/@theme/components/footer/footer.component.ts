import { Component } from '@angular/core';

@Component({
  selector: 'skr-footer',
  styleUrls: ['./footer.component.scss'],
  template: `
    <span class="created-by">
      Powered by <a href="https://sokrates.id" target="_blank" rel="noopener noreferrer">Sokrates</a>
    </span>
    <span class="version">
      <a href="https://changelog.sokrates.co.id" target="_blank" rel="noopener noreferrer" class="glass-pill-btn">v-next</a>
    </span>
  `,
})
export class FooterComponent {
}
