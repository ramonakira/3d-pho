# PHO PANIC! 🍜

Een grappig 3D HTML5-prototype: jij zit tegenover **Anh Phở**, een Vietnamese man die
voortdurend meer pho wil eten en iets wil drinken. Houd zijn honger- en dorstmeter boven
nul — als zijn maag leeg raakt, wordt hij boos en **eet hij jouw eigen eten op**! 🍗😤

## Spelen

Open `index.html` in een browser (internet nodig voor Three.js via CDN), of serveer de map:

```bash
npx serve .
```

## Besturing

- Klik op de **pho-kom** 🍜 of het **glas thee** 🍵 op jouw kant van de tafel, of
- klik de knoppen onderin, of
- gebruik de toetsen **P** (pho) en **D** (drinken).

## Regels

- Honger en dorst lopen leeg (steeds iets sneller).
- Serveer pho/drinken om de meters bij te vullen (+40).
- Bereikt de honger 0? Na 4 seconden woede vallen hij jouw bord aan: -1 🍗.
- Bij 0 kippenpoten is het game over. Jouw score = overleefde tijd + geserveerde gerechten.

## Tech

- [Three.js](https://threejs.org/) (via CDN import map), één `index.html` + `game.js` + `style.css`.
- Geen build-stap nodig; alle 3D-modellen zijn primitives (sphere/cylinder/cone).
- Grappige extra's: spraakwolkje in het Nederlands, conische hoed (nón lá), stoom boven de
  pho, camera-shake bij een raid en gesynthetiseerde geluidjes via WebAudio.
