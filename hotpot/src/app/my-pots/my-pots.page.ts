import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular';
import { HingeNavComponent } from '../components/hinge-nav/hinge-nav.component';
import { PotService } from '../services/pot';

@Component({
  selector: 'app-my-pots',
  templateUrl: './my-pots.page.html',
  styleUrls: ['./my-pots.page.scss'],
  imports: [IonContent, CommonModule, FormsModule, HingeNavComponent],
})
export class MyPotsPage implements OnInit {
  //true when the pots are loaded so page will refrehs
  loaded = signal<boolean>(false);
  showFaves:boolean = false;
  // which pot is put on the top screen
  selected:number = 0;
 broths = [
    { id: 'spicy' , color: '#ff4a2e' },
    { id: 'tomato', color: '#f89b70' },
    { id: 'bone', color: '#f5e8ce' },
    { id: 'shroom', color: '#c49a6f' }

  ];
  constructor(public potService: PotService) {}

 async ngOnInit() {
  await this.potService.load();
  // this will start on the newest pot
  this.selected = this.potService.pots.length - 1;
  this.loaded.set(true);
  }
  selectedPot() {
    return this.potService.pots[this.selected];
  }
  select (index:number) {
    this.selected = index;
  }
  setTab(faves:boolean) {
    this.showFaves = faves;
  }
  faveCount(): number {
    var count = 0;
    for (var p of this.potService.pots) {
      if (p.fave) {
        count = count +1;
      }
    }
    return count;
  }
  // this hearts or not hearts the pot, saves it
  toggleFave() {
    var pot = this.selectedPot();
    pot.fave = !pot.fave;
    this.potService.save();
  }
  brothColor(id:string):string {
    for (var b of this.broths) {
      if (b.id == id) {
        return b.color;
      }
    }
    return '#eeeeee';
  }
}
