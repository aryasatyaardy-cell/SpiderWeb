# SpiderWeb
SOOOO I made this web to showcase what you need to know to build my [xX_Shadow_Hunter_Xx](https://github.com/aryasatyaardy-cell/xX_Shadow_Hunter_Xx) project!

This website explain the backstroy of why I build this, parts you need, and a quick amazon, onshape, and sketchfab link that you can go to to buy and print stuff

## Features

- Project Showcase
- Interactable 3D model display
- Scroll Animations (this is for the intro only and REALLY subtle)
- Dark mode configuration that remain on that setting after you refresh and reopen the site :D (first time doin this)
- Responsive Design on phone, tablet, and pc/dekstop

## File Structure
<img width="2128" height="1596" alt="aryasatyaardy-cell-SpiderWeb-diagram" src="https://github.com/user-attachments/assets/14be126d-1c0c-48a7-92c3-9ea905c4e5d8" />

```
SpiderWeb/
│
├── .github/
│   └── workflows/
│
├── Assets/
│   ├── Components/
│   ├── Sensors/
│   └── Why/
│
├── Laptop.css
├── Tablet.css
├── Phone.css
│
├── Web.js
├── index.html
│
└── README.md
```

this website use 3 separate css to style 1 html file
- `Phone.css` from any px < 600px until 600px
- `Tablet.css` from 601px until 900px
- `Laptop.css` from 901px until any px > 901px

I design the `Laptop.css` first, then copy and paste it to other css, then configure the sizing!

I use vw and vh mainly because... idk, it just looks consistent all over, probobaly not the best as you can't zoom in and out, but it look pretty!

## To open the adaptive design in dekstop
1. Go to my site [here](https://astanerdy.netlify.app/)... obivously
2. Right clcik anywhere on my website
3. Press `inspect` at the most bottom line on the grey pop out
4. Now you can just drag the right divider between the site and the console
5. Or on the top bar, you can just set the pixel width

Note: idk if this work on other browser cus I'm using chrome on linux (i don't think ur operating system does affect this feature tho...)

## Colours
Light mode:
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/292321?style=round'/> Black
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/FFF8EF?style=round'/> White
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/E8D9BE?style=round'/> BaseNude
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/E85D35?style=round'/> PrimaryOrange
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/E85D35?style=round'/> SecondaryOrange
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/E9B83F?style=round'/> PrimaryYellow
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/F5D477?style=round'/> SecondaryYellow
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/E66F91?style=round'/> PrimaryPink
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/F19BB0?style=round'/> SecondaryPink
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/55A879?style=round'/> PrimaryGreen
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/91C69B?style=round'/> SecondaryGreen
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/4C9FC1?style=round'/> PrimaryBlue
- <img valign='middle' alt='blue' src='https://readme-swatches.vercel.app/83C2D8?style=round'/> SecondaryBlue
```
:root {
  --Black: #292321;
  --White: #FFF8EF;
  --BaseNude: #E8D9BE;

  --PrimaryOrange: #E85D35;
  --SecondaryOrange: #F18A5B;
  --PrimaryYellow: #E9B83F;
  --SecondaryYellow: #F5D477;
  --PrimaryPink: #E66F91;
  --SecondaryPink: #F19BB0;
  --PrimaryGreen: #55A879;
  --SecondaryGreen: #91C69B;
  --PrimaryBlue: #4C9FC1;
  --SecondaryBlue: #83C2D8;
}
```

Dark mode:
  - <img valign='middle' alt='Black' src='https://readme-swatches.vercel.app/c5b79b?style=round'/> Black
  - <img valign='middle' alt='White' src='https://readme-swatches.vercel.app/c5b79b?style=round'/> White
  - <img valign='middle' alt='BaseNude' src='https://readme-swatches.vercel.app/292321?style=round'/> BaseNude
  - <img valign='middle' alt='PrimaryOrange' src='https://readme-swatches.vercel.app/A94832?style=round'/> PrimaryOrange
  - <img valign='middle' alt='SecondaryOrange' src='https://readme-swatches.vercel.app/C95B3D?style=round'/> SecondaryOrange
  - <img valign='middle' alt='PrimaryYellow' src='https://readme-swatches.vercel.app/AA8438?style=round'/> PrimaryYellow
  - <img valign='middle' alt='SecondaryYellow' src='https://readme-swatches.vercel.app/D0A442?style=round'/> SecondaryYellow
  - <img valign='middle' alt='PrimaryPink' src='https://readme-swatches.vercel.app/A94F6B?style=round'/> PrimaryPink
  - <img valign='middle' alt='SecondaryPink' src='https://readme-swatches.vercel.app/C96882?style=round'/> SecondaryPink
  - <img valign='middle' alt='PrimaryGreen' src='https://readme-swatches.vercel.app/3F7155?style=round'/> PrimaryGreen
  - <img valign='middle' alt='SecondaryGreen' src='https://readme-swatches.vercel.app/548E69?style=round'/> SecondaryGreen
  - <img valign='middle' alt='PrimaryBlue' src='https://readme-swatches.vercel.app/3B7089?style=round'/> PrimaryBlue
  - <img valign='middle' alt='SecondaryBlue' src='https://readme-swatches.vercel.app/4D8EAA?style=round'/> SecondaryBlue

  ```
.DarkMode {
  --Black: #c5b79b;
  --White: #c5b79b;
  --BaseNude: #292321;

  --PrimaryOrange: #A94832;
  --SecondaryOrange: #C95B3D;
  --PrimaryYellow: #AA8438;
  --SecondaryYellow: #D0A442;
  --PrimaryPink: #A94F6B;
  --SecondaryPink: #C96882;
  --PrimaryGreen: #3F7155;
  --SecondaryGreen: #548E69;
  --PrimaryBlue: #3B7089;
  --SecondaryBlue: #4D8EAA;
}
```


## Other FYIs

This website uses a few external services:
- **Google Fonts**

Loads Chakra Petch, Space Mono, and Russo One fonts

- **Sketchfab**

Displays interactive 3D models directly on the website

You need an internet connection for these external resources to load properly, duh!

Also, this website is a project showcase, not a live monitoring dashboard. The sensor descriptions explain the intended functions of the hardware; they do not represent live readings from the physical robot

## Author
Asta (2026)

GitHub: @aryasatyaardy-cell

Instagram: @asta_does_stuff

Built and maintained by Asta.
