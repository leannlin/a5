# A5
## Authors
Names: [Leann Lin]

Emails: [lelin2@uci.edu]

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
I used Ionic 9 with Angular 22, and Capacitor Preferences for storage purposes.



2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
You need Node and the Ionic CLI (can get by 'npm install -g @ionic/cli')
- 'cd hotpot'
- 'npm install'
- 'ionic serve'

This works best in Chrome, and should open at localhost:8100. I would reccomend using DevTools device mode. In a phone orientation, the screens should stack like a ds, but in a window, they should be next to each other. I recorded the video using an iPhone 16.


3. How long, in hours, did it take you to complete this assignment?
This assignment took me really long.. I would say it took me around 15-20 hours, including just breaks and time to research what I want for this project.



4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
Documentation:
- Capacitor: https://capacitorjs.com/docs/apis/preferences
- Angular signals: https://angular.dev/guide/signals
- Ionic Angular docs: https://ionicframework.com/docs/angular/overview

Images:
- potato png: <a href="https://www.vecteezy.com/free-png/potato">Potato PNGs by Vecteezy</a>
- egg png:<a href="https://www.vecteezy.com/free-png/boiled-egg">Boiled Egg PNGs by Vecteezy</a>
- fish ball png: <a href='https://pngtree.com/freepng/hot-pot-ingredients-fish-balls_5648460.html'>png image from pngtree.com/</a>
- shrimp: <a href="https://www.vecteezy.com/free-png/shrimp">Shrimp PNGs by Vecteezy</a>
- bok choy: bok choy PNG Designed By  from https://pngtree.com/freepng/bok-choy-plant_21502537.html?sol=downref&id=bef 
- noodles: <a href="https://www.vecteezy.com/free-png/noodles">Noodles PNGs by Vecteezy</a>
- tofu: https://www.magnific.com/free-psd/fresh-cubes-creamy-feta-cheese-plate-garnished-with-basil_407752748.htm#fromView=search&page=1&position=0&uuid=30e3711f-8163-4bac-8766-3cff1b1c0074&track=ais_hybrid&query=tofu 
- beef: <a href="https://www.vecteezy.com/free-png/meat">Meat PNGs by Vecteezy</a>
- corn: <a href="https://www.vecteezy.com/free-png/corn">Corn PNGs by Vecteezy</a>
- shiitake: https://www.magnific.com/free-psd/single-brown-mushroom-isolated-white-background-nature-autumn-fungus-food_412670555.htm#fromView=search&page=1&position=2&uuid=6dbc43e0-3f9f-412a-adcd-558a08ff37b8&track=ais_hybrid&query=shiitake 


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
N/A



## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

11/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

My project is styled like a cute 2000s ds game, and is inspired by Cooking Mama. I liked the idea of using more "analog" details (like the notebook motifs), with the page tabs being styled like a ds's "hinge". The color theme is mostly pinks, with a pink gingham background and some different shades of pinks for the text. For the fonts, I used Google Fonts' Mochiy Pop One for the headers/titles, Gaegu for the notebook text, Jua for the actual buttons, and DotGothic16 for the ds digital look.
Overall, the CSS property I use the most is the box-shadow, with no blue for every frame and button, since I wanted to make sure the buttons looked "pressable". I also added polaroids, sticky notes and used transform:rotate to make it look like it was placed haphazardly, like in a real notebook.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
An example of a re-usable component would be the 'HingeNavComponent' shared between the kitchen and my pot screens. It's used on both pages.


9. pages.
The actual interactive part/game is the kitchen page. The top screen has the customer's order, the amount served, and the stir progress bar. The bottom screen is where the user would click on the ingredients, the soup base, and the stir/serve buttons. The my pots page is a "bestiary" of all the pots youve served previously, with an option to favorite certain pots (similar to Cooking Mama 3).



10. interactive feature(s).
In the kitchen, you can pick a broth that changes the soup in the pot, tap on the ingredients in the right tray to add them to the pot, and tap the food in the pot to put it back into the tray. Clicking the stir button will fill up the stir progress bar, and spin the food in the pot around. Clicking the serve button will check to make sure that all the toppings and broth options match the customer's order before serving it. If the orders don't match, the user will be instructed to check their pot again. A correctly served pot will get saved in the my pots page. In the my pots page, the user can tap on any pots to have it enlarged on the top screen, and they also have the option to favorite pots. 


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
I used storage with Capacitor Preferences. Every served up pot is saved with its broth, toppings, the table number, the date served, and the favorited status. Since the preferences only store strings, all the pots and the served count are saved as a JSON string, and then loaded with JSON parse. Hearting a pot will save it, and the reward for playing is to see your pots collection grow. 



### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.
In my experience, ds games usually rely on dragging and other mouse/stylus gestures, which can exclude keyboard or screen reader users. Even as a younger ds user, I often found it hard at times to control the dragging motions on games such as Cooking Mama. I initially planned drag and mouse stirring at first, but ended up choosing taps and buttons. Every action is a <button>, so the game is able to work with tab and enter. The message lines also uses role="status", so screen readers can announce the messages/error messages. Food in the pot also has an alt text, like "take shiitake out," and all the ingredients have labels. 



