import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hinge-nav',
  templateUrl: './hinge-nav.component.html',
  styleUrls: ['./hinge-nav.component.scss'],
})
export class HingeNavComponent {
  // determines which page is open ("kitchen" or "my-pots") for tab highlight
  @Input() active:string = '';

  constructor() {}
} 