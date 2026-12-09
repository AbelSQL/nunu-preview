/* ==========================================================================
   SITE CONTENT — edit this file to change the Home and New In tabs.
   ==========================================================================

   PHOTOS
   Put photos in the folders below, using exactly these file names.
   Until a photo exists, the site shows a "Photo coming soon" tile instead.
     assets/home/hero.jpg            big photo at the top of Home
     assets/home/alterations/…       one photo per alteration service (names below)
     assets/home/embroidery/…        one photo per embroidery service (names below)
     assets/home/work-1.jpg … work-6.jpg   "Our work" gallery
   To change a service photo, save the new picture over the file named in its
   "photo" line (same name), or point "photo" at a new file.
     assets/new-in/…                 New Brand Clothes product photos (any name)
     assets/new-in/cover.jpg         photo on the "New Brand Clothes" card on Home

   ADDING A NEW PRODUCT (New Brand Clothes for Men and Women)
   Copy one { … } block in NEW_IN at the bottom, set "for" to 'men' or 'women',
   change the text, point "photo" at the new picture and set "date" to the
   launch day (YYYY-MM-DD). Newest dates show first. Delete a block to remove it.
   ========================================================================== */

window.SITE = {
  // Booking is by phone and email. Leave a value empty ('') until you have it —
  // that button then shows as "coming soon" and does nothing.
  // The address also powers the "Get directions" button (opens Google Maps).
  contact: {
    phone: '(301) 383-5111',
    email: 'nunuembroidery@gmail.com',
    address: '3817 S George Mason Dr, Falls Church, VA 22041',
    hours: ['Monday – Saturday: 10 am – 5 pm', 'Sunday: Closed'],   // one line per entry
    // Social pages: shown as "Follow us" links in Book a fitting and the footer.
    // network: 'tiktok', 'facebook' or 'instagram'. Delete a line to remove it.
    social: [
      { network: 'tiktok', label: 'TikTok', handle: '@tina.1274', url: 'https://www.tiktok.com/@tina.1274' },
      { network: 'facebook', label: 'Facebook', handle: 'Nunu on Facebook', url: 'https://www.facebook.com/share/1Mi9vzkyu5/' },
    ],
  },

  hero: {
    eyebrow: 'Nunu · Alterations & Embroidery',
    title: 'Made to fit.<br>Stitched to last.',
    text: 'Expert alterations, hand-finished embroidery and repairs for everyday clothes, special-occasion wear and traditional Habesha dress.',
    photo: 'assets/home/hero.jpg',
    // The logo shown big on the green band at the top of Home (used instead of the photo).
    logo: 'assets/logo/nunu-logo-card.webp',
  },

  // "New Brand Clothes for Men and Women" tab, and its card on Home under "Our services".
  newBrand: {
    title: 'New Brand Clothes for Men and Women',
    navLabel: 'New Brand Clothes',
    text: 'Our newest clothes for men and women, just launched.',
    photo: 'assets/new-in/cover.jpg',
    more: 'See the new clothes',
  },

  // Card under "What we do" on Home, after Alterations, Embroidery and New Brand Clothes.
  // "models" are the cut-out photos shown side by side on the card.
  fashion: {
    title: 'Nunu Habesha Fashions and Jewelry',
    text: 'Try the look: men’s and women’s outfits, styled head to toe.',
    link: '#looks',
    more: 'Try the look',
    models: [
      'assets/women-habesha/look-4.webp',
      'assets/men-habesha/look-3.webp',
      'assets/women-habesha/look-5.webp',
    ],
  },

  // SERVICES — two groups, shown with an Alterations / Embroidery switch.
  // Each service: title, short text (a few words), photo.
  serviceGroups: [
    {
      id: 'alterations',
      label: 'Alterations',
      intro: 'Clothes taken in, let out, shortened and repaired so they fit the way they should.',
      items: [
        { title: 'Pants hemming', text: 'Trousers and jeans shortened or lengthened.', photo: 'assets/home/alterations/pants-hemming.jpg' },
        { title: 'Dress alterations', text: 'Dresses taken in, let out or shortened.', photo: 'assets/home/alterations/dress-alterations.jpg' },
        { title: 'Suit alterations', text: 'Jackets and trousers tailored to fit.', photo: 'assets/home/alterations/suit-alterations.jpg' },
        { title: 'Zipper replacement', text: 'Broken zips replaced on any garment.', photo: 'assets/home/alterations/zipper-replacement.jpg' },
        { title: 'Clothing resizing', text: 'Clothes taken in or let out a size.', photo: 'assets/home/alterations/clothing-resizing.jpg' },
        { title: 'Uniform alterations', text: 'Work and school uniforms adjusted.', photo: 'assets/home/alterations/uniforms.jpg' },
        { title: 'Sleeve shortening', text: 'Sleeves shortened on jackets and shirts.', photo: 'assets/home/alterations/sleeve-shortening.jpg' },
        { title: 'Clothing repairs', text: 'Tears, seams and holes mended.', photo: 'assets/home/alterations/clothing-repairs.jpg' },
        { title: 'Jeans waist adjustment', text: 'Waists taken in or let out.', photo: 'assets/home/alterations/jeans-waist.jpg' },
        { title: 'Jacket and coat alterations', text: 'Shoulders, sleeves and length adjusted.', photo: 'assets/home/alterations/jackets-coats.jpg' },
        { title: 'Skirt alterations', text: 'Skirts hemmed, taken in or let out.', photo: 'assets/home/alterations/skirt-alterations.jpg' },
        { title: 'Shirt tapering', text: 'Shirts slimmed for a tailored fit.', photo: 'assets/home/alterations/shirt-tapering.jpg' },
        { title: 'Button replacement', text: 'Missing buttons replaced, loose ones secured.', photo: 'assets/home/alterations/button-replacement.jpg' },
        { title: 'Curtain hemming', text: 'Curtains shortened or lengthened.', photo: 'assets/home/alterations/curtain-hemming.jpg' },
      ],
    },
    {
      id: 'embroidery',
      label: 'Embroidery',
      intro: 'Logos, names and keepsakes stitched to order, from a single piece to bulk orders.',
      items: [
        { title: 'Custom logo embroidery', text: 'Your logo stitched onto shirts and polos.', photo: 'assets/home/embroidery/custom-logo.jpg' },
        { title: 'Company uniforms', text: 'Matching branded uniforms for your team.', photo: 'assets/home/embroidery/company-uniforms.jpg' },
        { title: 'Names and initials', text: 'Names and initials in your font and colour.', photo: 'assets/home/embroidery/names-initials.jpg' },
        { title: 'School uniforms', text: 'Crests and names on school wear.', photo: 'assets/home/embroidery/school-uniforms.jpg' },
        { title: 'Monogramming', text: 'Monograms on towels, robes and clothing.', photo: 'assets/home/embroidery/monogramming.jpg' },
        { title: 'Tote bags', text: 'Names and logos on tote bags.', photo: 'assets/home/embroidery/tote-bags.jpg' },
        { title: 'Baby clothing and blankets', text: 'Personalised blankets and baby clothes.', photo: 'assets/home/embroidery/baby-clothing.jpg' },
        { title: 'Wedding and bridal embroidery', text: 'Monograms and dates on bridal pieces.', photo: 'assets/home/embroidery/wedding-bridal.jpg' },
      ],
    },
  ],

  gallery: [
    { photo: 'assets/home/work-1.jpg', caption: 'Hand embroidery' },
    { photo: 'assets/home/work-2.jpg', caption: 'Tibeb border' },
    { photo: 'assets/home/work-3.jpg', caption: 'Dress alteration' },
    { photo: 'assets/home/work-4.jpg', caption: 'Monogram' },
    { photo: 'assets/home/work-5.jpg', caption: 'Suit fitting' },
    { photo: 'assets/home/work-6.jpg', caption: 'Repair' },
  ],
};

// UNDER THE HABESHA RUNWAY — two options with photos added by the owner.
//   Put pictures in assets/habesha/ and write the file name in "photo" (the tile).
//   "full" (optional) is the whole, uncropped picture shown when the photo is tapped.
//   Copy a { … } block to add one, delete a block to remove it.
window.HABESHA = {
  title: 'Explore the collection',
  text: 'Ethiopian fashion, clothes and designs, and jewelry, from the Nunu studio.',
  groups: [
    {
      id: 'habesha-designs',
      label: 'Nunu Habesha Ethiopian Fashion Clothes and Designs',
      short: 'Clothes & Designs',
      items: [
        { name: 'Matching couple set', description: 'His and hers outfits with red tibeb embroidery.', photo: 'assets/habesha/design-3.jpg', full: 'assets/habesha/design-3-full.jpg' },
        { name: "Men's gold shirt", description: 'White shirt with rich gold embroidery at the collar and cuffs.', photo: 'assets/habesha/design-4.jpg', full: 'assets/habesha/design-4-full.jpg' },
        { name: "Men's modern tibeb shirt", description: 'White shirt with a bold red, gold and black design.', photo: 'assets/habesha/design-5.jpg', full: 'assets/habesha/design-5-full.jpg' },
        { name: 'Lilac netela look', description: 'White dress with lilac tibeb and a matching netela.', photo: 'assets/habesha/design-6.jpg', full: 'assets/habesha/design-6-full.jpg' },
        { name: 'Rainbow tibeb kemis', description: 'Long kemis with a colourful tibeb panel and cross.', photo: 'assets/habesha/design-7.jpg', full: 'assets/habesha/design-7-full.jpg' },
        { name: 'Black tibeb kemis', description: 'White kemis with black tibeb and gold accents.', photo: 'assets/habesha/design-8.jpg', full: 'assets/habesha/design-8-full.jpg' },
        { name: 'Coral tibeb dresses', description: 'Long-sleeve and sleeveless dresses with coral tibeb.', photo: 'assets/habesha/design-9.jpg', full: 'assets/habesha/design-9-full.jpg' },
        { name: 'Golden yellow kemis', description: 'White kemis with bright yellow tibeb.', photo: 'assets/habesha/design-10.jpg', full: 'assets/habesha/design-10-full.jpg' },
        { name: 'Green geometric kemis', description: 'White kemis with a green geometric tibeb border.', photo: 'assets/habesha/design-11.jpg', full: 'assets/habesha/design-11-full.jpg' },
        { name: 'Red and green floral kemis', description: 'White kemis with red and green floral embroidery.', photo: 'assets/habesha/design-12.jpg', full: 'assets/habesha/design-12-full.jpg' },
        { name: 'Red and purple tibeb kemis', description: 'White kemis with red and purple tibeb and sash.', photo: 'assets/habesha/design-13.jpg', full: 'assets/habesha/design-13-full.jpg' },
        { name: 'Teal diamond kemis', description: 'White kemis with a teal diamond tibeb panel.', photo: 'assets/habesha/design-14.jpg', full: 'assets/habesha/design-14-full.jpg' },
        { name: 'Striped woven poncho', description: 'Red, black and grey striped poncho.', photo: 'assets/habesha/design-15.jpg', full: 'assets/habesha/design-15-full.jpg' },
        { name: "Men's green tibeb jacket", description: 'White jacket with green and gold embroidery.', photo: 'assets/habesha/design-16.jpg', full: 'assets/habesha/design-16-full.jpg' },
        { name: 'White and red tibeb dress', description: 'White dress with red and gold tibeb on the neckline and cuffs.', photo: 'assets/habesha/design-17.jpg', full: 'assets/habesha/design-17-full.jpg' },
        { name: 'Velvet cape couple set', description: 'Black velvet capes with gold embroidery over green tibeb outfits.', photo: 'assets/habesha/design-18.jpg', full: 'assets/habesha/design-18-full.jpg' },
        { name: 'White wedding couple set', description: "Netela, dress and men's suit with silver cross embroidery.", photo: 'assets/habesha/design-19.jpg', full: 'assets/habesha/design-19-full.jpg' },
        { name: 'Blue and gold couple set', description: "Off-shoulder gown and men's sash in blue and gold tibeb.", photo: 'assets/habesha/design-20.jpg', full: 'assets/habesha/design-20-full.jpg' },
        { name: 'Mauve strapless gown', description: 'Strapless gown with mauve and gold tibeb.', photo: 'assets/habesha/design-21.jpg', full: 'assets/habesha/design-21-full.jpg' },
        { name: 'Bridal party dresses', description: 'Matching bridesmaid dresses with red tibeb and a bridal gown.', photo: 'assets/habesha/design-22.jpg', full: 'assets/habesha/design-22-full.jpg' },
        { name: 'Striped green kaftan', description: 'Striped woven dress with green embroidery.', photo: 'assets/habesha/design-23.jpg', full: 'assets/habesha/design-23-full.jpg' },
        { name: 'Colour block tibeb dress', description: 'White dress and netela with a bold colour block hem.', photo: 'assets/habesha/design-24.jpg', full: 'assets/habesha/design-24-full.jpg' },
        { name: 'White gown with rainbow hem', description: 'Flowing sleeves and a bright geometric hem.', photo: 'assets/habesha/design-25.jpg', full: 'assets/habesha/design-25-full.jpg' },
        { name: 'Gold embroidered kaftan', description: 'Cream dress with gold cross embroidery.', photo: 'assets/habesha/design-26.jpg', full: 'assets/habesha/design-26-full.jpg' },
        { name: 'Turquoise embroidered dress', description: 'Turquoise dress with blue floral beadwork.', photo: 'assets/habesha/design-27.jpg', full: 'assets/habesha/design-27-full.jpg' },
        { name: 'Royal blue couple set', description: "White gown and men's jacket with royal blue and gold tibeb.", photo: 'assets/habesha/design-28.jpg', full: 'assets/habesha/design-28-full.jpg' },
        { name: 'Rust diamond gown', description: 'Off-shoulder white gown with rust and gold diamond tibeb.', photo: 'assets/habesha/design-29.jpg', full: 'assets/habesha/design-29-full.jpg' },
        { name: 'Rust diamond gown, front', description: 'The same gown, with a cross medallion on the skirt.', photo: 'assets/habesha/design-30.jpg', full: 'assets/habesha/design-30-full.jpg' },
        { name: 'Red and gold kemis', description: 'White dress with a red and gold bodice and hem.', photo: 'assets/habesha/design-31.jpg', full: 'assets/habesha/design-31-full.jpg' },
        { name: 'Pink tibeb gown', description: 'V-neck white gown with a wide pink tibeb hem.', photo: 'assets/habesha/design-32.jpg', full: 'assets/habesha/design-32-full.jpg' },
        { name: "Men's red and gold jacket", description: 'White jacket with a red beaded collar and front.', photo: 'assets/habesha/design-33.jpg', full: 'assets/habesha/design-33-full.jpg' },
        { name: "Men's black and gold shirt", description: 'White shirt with a black and gold tibeb panel.', photo: 'assets/habesha/design-34.jpg', full: 'assets/habesha/design-34-full.jpg' },
        { name: "Men's brown embroidered shirt", description: 'Brown shirt with gold embroidery.', photo: 'assets/habesha/design-35.jpg', full: 'assets/habesha/design-35-full.jpg' },
        { name: "Men's diagonal tibeb shirt", description: 'White shirt with black and gold diagonal tibeb.', photo: 'assets/habesha/design-36.jpg', full: 'assets/habesha/design-36-full.jpg' },
        { name: "Men's red shoulder shirt", description: 'White suit with red and gold embroidery across the shoulders.', photo: 'assets/habesha/design-37.jpg', full: 'assets/habesha/design-37-full.jpg' },
        { name: "Men's red cross shirt", description: 'White shirt with red cross embroidery.', photo: 'assets/habesha/design-38.jpg', full: 'assets/habesha/design-38-full.jpg' },
        { name: "Men's red tibeb jacket", description: 'White jacket with a red tibeb panel and cuffs.', photo: 'assets/habesha/design-39.jpg', full: 'assets/habesha/design-39-full.jpg' },
        { name: "Men's long tibeb coat", description: 'Long white coat with pink and gold embroidery.', photo: 'assets/habesha/design-40.jpg', full: 'assets/habesha/design-40-full.jpg' },
      ],
    },
    {
      id: 'habesha-jewelry',
      label: 'Jewelry',
      short: 'Jewelry',
      items: [
        { name: 'Gold dome jewelry set', description: 'Necklace, earrings and ring with gold dome pendants.', photo: 'assets/habesha/jewelry-1.jpg' },
        { name: 'Gold medallion jewelry set', description: 'Large engraved pendant with matching earrings and ring.', photo: 'assets/habesha/jewelry-2.jpg' },
      ],
    },
  ],
};

// NEW BRAND CLOTHES — one block per product.
//   for:   'men' or 'women' (which side of the Men / Women switch it appears on)
//   photo: put the picture in assets/new-in/ and write its file name here
//   date:  launch day (YYYY-MM-DD); newest shows first. Leave '' to hide the date.
//   tag:   short label on the photo, e.g. 'New' (or '' for none)
// The blocks below are placeholders — replace the name, description and photo
// with the real product, or delete a block to remove it.
window.NEW_IN = [
  { for: 'men', name: 'New arrival', description: 'Photo and details coming soon.', photo: 'assets/new-in/men-1.jpg', date: '', tag: 'New' },
  { for: 'men', name: 'New arrival', description: 'Photo and details coming soon.', photo: 'assets/new-in/men-2.jpg', date: '', tag: '' },
  { for: 'men', name: 'New arrival', description: 'Photo and details coming soon.', photo: 'assets/new-in/men-3.jpg', date: '', tag: '' },
  { for: 'women', name: 'New arrival', description: 'Photo and details coming soon.', photo: 'assets/new-in/women-1.jpg', date: '', tag: 'New' },
  { for: 'women', name: 'New arrival', description: 'Photo and details coming soon.', photo: 'assets/new-in/women-2.jpg', date: '', tag: '' },
  { for: 'women', name: 'New arrival', description: 'Photo and details coming soon.', photo: 'assets/new-in/women-3.jpg', date: '', tag: '' },
];
