import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-my-pots',
  templateUrl: './my-pots.page.html',
  styleUrls: ['./my-pots.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class MyPotsPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
