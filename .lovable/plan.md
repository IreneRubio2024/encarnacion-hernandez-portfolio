# Remove repeated labels across the site

## What changes

1. **Page titles hidden, still read aloud**
   The small grey titles at the top of obra, exposiciones, textos, actualidad and trayectoria disappear from view. Each page keeps a hidden title that screen readers can still announce. On la artista and contacto, the large opening lines ("La materia como forma de expresión", "Hablemos") are part of the page text, not labels, so they stay as they are.

2. **Obra page**
   Remove the row of series links at the top. Only the four series pictures stay, each with its name and short description underneath.

3. **Series pages**
   Remove the big series name and the short description below it. At the top there will be one small row, escultura · joyas de autor · pintura · obra gráfica, with the current series underlined, followed by the grid of artworks. This row only appears on the series pages, not on the obra page.

4. **Nothing shown twice**
   With the changes above, no label, title or link appears twice on the same screen. On the home page, the series links appear only once (under the sculpture), and there's no page title. Exposiciones keeps its section headings ("exposición destacada", "exposiciones recientes", "vistas de sala") because each one appears only once.

5. **No black box when clicking**
   Clicking a menu item with the mouse no longer draws a box around it. The outline only appears when someone moves through the site with the keyboard. The current page is shown only by the underline. The box that appeared around the whole page area after clicking a link goes away too.

## Technical details
- Add an `sr-only` class to the visible `<h1>` in exposiciones, textos, actualidad and trayectoria. Add a hidden `<h1>obra</h1>` in the obra layout. Series pages get a hidden h1 with the series name, replacing the visible h2 and intro text.
- `obra.tsx` layout: render the series link row only when a `$serie` route is active (check with `useMatchRoute`), and keep the obra index without it.
- CSS: `:focus:not(:focus-visible) { outline: none }`, plus `main:focus { outline: none }` (main has `tabIndex=-1`). Keep the `:focus-visible` outline for keyboard users.
