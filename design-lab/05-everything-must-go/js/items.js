/* What is for sale, what it costs, and what the shop says when it goes.
   said: spoken by the shop when the reader buys it. b: what Blanca writes when she gets there first. */
window.EMG = {};
EMG.items = {
  /* household goods */
  tv:       { name: 'Television', the: 'the television', price: 249.95, said: 'The television is yours. If Dick comes on, please turn it off.', b: 'Television, 1. I have seen what was on it.' },
  car:      { name: 'Saloon', the: 'the saloon', price: 1.00, said: 'The saloon is yours. So are the 47 payments. Drive off before they notice.', b: 'Saloon, 1. I had it valued. You should have.' },
  espresso: { name: 'Espresso machine', the: 'the espresso machine', price: 89.95, said: 'Sold. Jane has asked for a minute alone with it.', b: 'Espresso machine, 1. I cleaned it for six years. It knows me.' },
  collar:   { name: 'Dog collar', the: 'the dog collar', price: 12.50, said: 'Sold. The dog would like to shake your hand.', b: 'Dog collar, 1. The dog is coming too.' },
  wig:      { name: 'Wig, moustache', the: 'the wig and the moustache', price: 18.00, said: 'Sold, as a couple. We hope they are happy.', b: 'Wig, 1. Moustache, 1. I did not ask.' },
  /* fixtures and fittings */
  e:        { name: 'Letter E', the: 'the letter E', price: 1.99, said: 'There goes the letter E. We never knew how much we leaned on it.', b: 'Letter E, all.' },
  head:     { name: 'The headline', the: 'the headline', price: 39.95, said: 'The headline is sold. It was only telling you what you already knew.', b: 'Headline, 1. It was not news.' },
  menu:     { name: 'The menu', the: 'the menu', price: 14.00, said: 'The menu is sold. If you get lost, ask. We are also lost.', b: 'Menu, 1. I am opening a place.' },
  red:      { name: 'The colour red', the: 'the colour red', price: 30.00, said: 'Red is sold. This is now a calm sale.', b: 'Red, all of it. For my own stickers.' },
  bold:     { name: 'Bold type', the: 'the bold type', price: 24.00, said: 'Bold is sold. We will try to speak up.', b: 'Bold type. You were not using it well.' },
  pics:     { name: 'The pictures', the: 'the pictures', price: 45.00, said: 'The pictures are sold. The goods are as you remember them.', b: 'Pictures, 7. For the insurance.' },
  margin:   { name: 'The right margin', the: 'the right margin', price: 6.50, said: 'The right margin is sold. Nobody here has any room left.', b: 'Right margin, 1. I always keep a margin.' },
  cursor:   { name: 'The cursor', the: 'the cursor', price: 9.99, said: 'The cursor is sold. Please use the counter pen. The chain is not personal.', saidTouch: 'The cursor is sold. You were not using it either.', b: 'Cursor, 1. I know where everything is.' },
  grid:     { name: 'The grid', the: 'the grid', price: 75.00, said: 'The grid is sold. It was holding everything up. One of us should have said.', b: 'Grid, 1.' },
  caps:     { name: 'Capital letters', the: 'the capital letters', price: 26.00, said: 'The capitals are sold. Dick and Jane are now common nouns.', b: 'Capital letters, 26. For my sign.' },
  space:    { name: 'Gaps between words', the: 'the gaps between words', price: 7.50, said: 'The gaps are sold. We were always going to run out of room.', b: 'Gaps between words, all. I like a short meeting.' },
  paper:    { name: 'The background', the: 'the background', price: 19.00, said: 'The background is sold. So that is what was behind it.', b: 'Background, 1. White goes with everything.' },
  cents:    { name: 'The cents', the: 'the cents', price: 0.99, said: 'The cents are sold. From here we round down. We have had practice.', b: 'The cents, all of them. They add up.' },
  rules:    { name: 'The ruled lines', the: 'the ruled lines', price: 8.00, said: 'The lines are sold. You are free to read between them.', b: 'Lines, 41 metres. For my own accounts.' },
  semi:     { name: 'A semicolon', the: 'the semicolon', price: 0.50, said: 'The semicolon is sold. Its two halves have agreed to live apart.', b: 'Semicolon, 1.' },
  sentence: { name: 'This sentence', the: 'that sentence', price: 0.10, said: 'Sold. It was short, and it knew what it was.', b: 'Sentence, 1. Served.' },
  noise:    { name: 'The noise', the: 'the noise', price: 3.00, said: 'The noise is sold. You will have to imagine the click.', b: 'The noise. Finally.' },
  focus:    { name: 'The focus ring', the: 'the focus ring', price: 5.00, said: 'The focus ring was a display model. You get the box it came in.', b: 'Focus ring, box only.' },
  footer:   { name: 'The footer', the: 'the footer', price: 11.00, said: 'The footer is sold. The small print stays. Our lawyer is owed money too.', b: 'Footer, 1. Somebody has to finish things.' }
};
/* Blanca takes the first of these that is still there. */
EMG.blancaWants = ['espresso', 'margin', 'cents', 'caps', 'tv', 'menu', 'red', 'bold', 'paper', 'rules', 'footer', 'collar'];
EMG.owed = { house: 11400, blanca: 3150 };
EMG.welcome = 'Welcome. Everything with a sticker is for sale. Everything has a sticker.';
EMG.gunLines = [
  'The squirt gun is not for sale. We may need it.',
  'It belongs to our son. It is still not for sale.',
  'You are looking at it the way Dick looks at it.',
  'All right. But only if you come with us.'
];
EMG.lawnLines = [
  'The lawn went before we opened. They rolled it up. They were very polite.',
  'The lawn is still gone. We check too.'
];
EMG.againLine = 'Already sold. We cannot sell a thing twice. Dick used to work somewhere that could.';
EMG.againBlanca = 'Blanca has that. You are welcome to ask her. We would not.';
/* After this many of your purchases, she comes by. */
EMG.blancaAfter = [2, 5, 8, 11, 14, 17];
EMG.blancaLines = [
  'Blanca has taken %. We owe her wages. She left a receipt.',
  'Blanca took % while you were reading that.',
  'Blanca has % now. It is nothing personal, and it is itemised.',
  'Blanca has taken %. She got the better price. She set it.'
];
