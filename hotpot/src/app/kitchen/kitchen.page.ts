import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular';
import { PotService } from '../services/pot';
import { HingeNavComponent } from '../components/hinge-nav/hinge-nav.component';

@Component({
  selector: 'app-kitchen',
  templateUrl: './kitchen.page.html' ,
  styleUrls: ['./kitchen.page.scss'],
  imports: [IonContent, CommonModule, FormsModule, HingeNavComponent],
})
export class KitchenPage implements OnInit {
  broths = [
    { id: 'spicy' , color: '#ff4a2e' },
    { id: 'tomato', color: '#f89b70' },
    { id: 'bone', color: '#f5e8ce' },
    { id: 'shroom', color: '#c49a6f' }

  ];

foods = ['prawn', 'tofu', 'shiitake', 'corn','potato', 'bok choy', 'fish ball', 'egg', 'beef', 'noodles'];

  // customer orders
  orders = [
    { broth: 'spicy', items: ['prawn', 'corn', 'tofu', 'shiitake'], line: 'Spicy hot pot please!', table: 3 },
    { broth: 'tomato', items: ['beef', 'potato', 'egg', 'noodles'], line: 'I want.. a tomato hot pot...', table: 2 },
    { broth: 'bone', items: ['fish ball', 'bok choy', 'tofu', 'egg'], line: 'I want bone broth for collagen!', table: 1 },
    { broth: 'shroom', items: ['shiitake', 'bok choy', 'corn', 'noodles'], line: 'Mushroom hot pot for me!', table: 5 }
  ];
  orderIndex:number = 0;
    // this is broth the customer picked
  broth:string = '';
    // the food the customer picked
  added:string[] = []; 
    // how long it takes to "cook"
  stirLevel:number = 0;
  message:string = '';

  // true when data loaded
  loaded = signal<boolean>(false);

  constructor(public potService: PotService) {}
  async ngOnInit() {
    await this.potService.load();
    this.loaded.set(true);
  }

  currentOrder(){
    return this.orders[this.orderIndex];
  }

  // color of the soup in the pot
  // is grey if there isn't a soup yet

  brothColor(id:string):string {
    for (var b of this.broths) {
      if (b.id == id){ 
        return b.color;
       }
    }
    return '#efefef';
  }

  pickBroth(id:string) {
    this.broth = id;
    this.message = '';

      }

// clicking on food icons puts it in the pot
  addFood(id:string) {
    if (this.added.includes(id )) {
      return;
    }
    if (this.added.length >= 6) {
      this.message = 'Sorry, the pot is full!';
      return;
       }
    this.added.push(id);
    this.message = '';
  }

  // clicking on food in the pot removes it
  removeFood(id:string) {
    var index = this.added.indexOf(id);
    this.added.splice(index, 1);
    }
  stir() {
    if (this.added.length == 0) {
      this.message = 'Please add some food first!';
      return;
    }
    if (this.stirLevel <12) {
      this.stirLevel = this.stirLevel + 1;
    }
   }

  // true/false for the stir bar. with true = filled in
  stirBars():boolean[]{
    var bars:boolean[] = [];
    for (var i = 0; i < 12; i++) {
      bars.push(i < this.stirLevel);
      }
    return bars;
  }

  // true if the pot matches the order
  matchesOrder():boolean {
    var order = this.currentOrder();
    if (this.broth != order.broth) {
      return false;
    }
     if (this.added.length != order.items.length) {
      return false;
    }
    for (var item of order.items) {
      if (!this.added.includes(item)) {
        return false;
        }
    }
    return true;
  }

  // checks if broth was selected
  serve() {
    if (this.broth == '') {
      this.message = 'Pick a broth first!';
      return;
      }
    // doesnt match order
      if (!this.matchesOrder()) {
        this.message = 'Sorry, this is not what the customer ordered!';
        return;
    }
    if (this.stirLevel < 12) {
        this.message = 'Still uncooked, keep stirring!';
      return;
    }

    this.potService.coins = this.potService.coins + 20;
    this.potService.served = this.potService.served + 1;
    // used to save to my pots page
    this.potService.pots.push({
      broth: this.broth,
      items: this.added,
    table: this.currentOrder().table,
    date: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric' })
    });
    this.potService.save();

    this.message = 'Great!! +20 coins';

// removes old pot and moves to next order
    this.orderIndex = (this.orderIndex + 1) % this.orders.length ;
    this.broth = ''; 
    this.added = [];
    this.stirLevel = 0;
  }
}