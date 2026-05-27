import { Component } from '@angular/core';
import { UserList } from './components/user-list/user-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserList],
  template: `<app-user-list />`,
})
export class AppComponent {}
