import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HeaderComponent } from './header.component';
import type { User } from './user';

@Component({
  selector: 'storybook-page',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  template: `<article>
  <storybook-header
    [user]="user"
    (onLogout)="doLogout()"
    (onLogin)="doLogin()"
    (onCreateAccount)="doCreateAccount()"
  ></storybook-header>
  <section class="storybook-page">
    <p class="page-kicker">ASDF / RELEASE WORKSPACE</p>
    <h2>Ship with confidence<span>.</span></h2>
    <p>Review what's ready, see what needs attention, and share a preview before it goes live.</p>
    <div class="page-note">
      <span>01 / PREVIEW</span>
      <p>{{ user ? 'Your release workspace is ready to review.' : 'Log in to see your release workspace.' }}</p>
    </div>
  </section>
</article>`,
  styleUrls: ['./page.css'],
})
export class PageComponent {
  user: User | null = null;

  doLogout() {
    this.user = null;
  }

  doLogin() {
    this.user = { name: 'Jane Doe' };
  }

  doCreateAccount() {
    this.user = { name: 'Jane Doe' };
  }
}
