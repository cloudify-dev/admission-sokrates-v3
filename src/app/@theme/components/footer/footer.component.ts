import { Component } from '@angular/core';

@Component({
  selector: 'skr-footer',
  styleUrls: ['./footer.component.scss'],
  template: `
    <span class="created-by">
      Powered by <b><a href="https://sokrates.id" target="_blank">Sokrates</a></b>
    </span>
    <div>
      <a href="https://changelog.sokrates.co.id" target="_blank">v-next</a>
    </div>
  `,
})
export class FooterComponent {
}
