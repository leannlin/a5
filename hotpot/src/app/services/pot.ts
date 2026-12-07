import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class PotService { 
  pots:any[] = [];

  served:number = 0;

    constructor() {}

    // loads the data from device
    async load() {
        var result = await Preferences.get({ key: 'hotpot' });
        if (result.value != null){
            var saved = JSON.parse(result.value);
            this.pots = saved.pots;
                  this.served = saved.served;
        }
    }
    // stored as json string
    async save() {
        var data = {
            pots: this.pots,
            served: this.served
        };
        await Preferences.set({key: 'hotpot', value: JSON.stringify(data)});
    }
}