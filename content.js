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
  // Booking buttons. Leave a value empty ('') until you have it — that
  // button then shows as "coming soon" and does nothing.
  contact: {
    // ONLINE BOOKING (Google Calendar appointment schedule)
    // 1. In Google Calendar (owner's account): Create → Appointment schedule. Set the
    //    days, hours and appointment length, then Save.
    // 2. Open the schedule → Share → copy the "Booking page" link, or
    //    Website embed → copy the address inside src="…" (starts with
    //    https://calendar.google.com/calendar/appointments/…).
    // 3. Paste it below. Every booking is then added to the owner's Google Calendar
    //    and Google emails the date and time.
    booking: '',      // e.g. 'https://calendar.app.google/AbCd1234' or the …/appointments/schedules/… address
    phone: '',        // e.g. '+1 555 123 4567'
    whatsapp: '',     // number with country code, e.g. '15551234567'
    email: '',        // e.g. 'hello@yourshop.com'
    address: '',      // e.g. '123 Main Street, Your City'
    hours: '',        // e.g. 'Mon–Sat · 10:00–18:00'
  },

  hero: {
    eyebrow: 'Nunu · Alterations & Embroidery',
    title: 'Made to fit.<br>Stitched to last.',
    text: 'Expert alterations, hand-finished embroidery and repairs for everyday clothes, special-occasion wear and traditional Habesha dress.',
    photo: 'assets/home/hero.jpg',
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
      'assets/women-habesha/look-4.png',
      'assets/men-habesha/look-3.png',
      'assets/women-habesha/look-5.png',
    ],
  },

  // SERVICES — two groups, shown with an Alterations / Embroidery switch.
  // Each service: title, short text, photo. Every card gets a "Request a quote"
  // button (WhatsApp if set, otherwise email, otherwise the booking section).
  serviceGroups: [
    {
      id: 'alterations',
      label: 'Alterations',
      intro: 'Clothes taken in, let out, shortened and repaired so they fit the way they should.',
      items: [
        { title: 'Pants hemming', text: 'Trousers and jeans shortened or lengthened, keeping the original hem where possible.', photo: 'assets/home/alterations/pants-hemming.jpg' },
        { title: 'Dress alterations', text: 'Dresses taken in, let out, shortened or reshaped for a better fit.', photo: 'assets/home/alterations/dress-alterations.jpg' },
        { title: 'Suit alterations', text: 'Jackets and trousers tailored at the sleeves, waist, seat and length.', photo: 'assets/home/alterations/suit-alterations.jpg' },
        { title: 'Zipper replacement', text: 'Broken zips replaced on jackets, trousers, dresses and bags.', photo: 'assets/home/alterations/zipper-replacement.jpg' },
        { title: 'Clothing resizing', text: 'Clothes taken in or let out a size so they fit again.', photo: 'assets/home/alterations/clothing-resizing.jpg' },
        { title: 'Wedding dress alterations', text: 'Bridal gowns and bridesmaid dresses fitted, hemmed and bustled.', photo: 'assets/home/alterations/wedding-dress.jpg' },
        { title: 'Uniform alterations', text: 'Work and school uniforms adjusted, hemmed and repaired.', photo: 'assets/home/alterations/uniforms.jpg' },
        { title: 'Sleeve shortening', text: 'Sleeves shortened on jackets, coats, shirts and knitwear, keeping cuffs and buttons in place.', photo: 'assets/home/alterations/sleeve-shortening.jpg' },
        { title: 'Clothing repairs', text: 'Tears, split seams, holes and loose hems mended so your clothes last longer.', photo: 'assets/home/alterations/clothing-repairs.jpg' },
        { title: 'Jeans waist adjustment', text: 'Jeans and trousers taken in or let out at the waist for a comfortable fit.', photo: 'assets/home/alterations/jeans-waist.jpg' },
        { title: 'Jacket and coat alterations', text: 'Jackets and coats adjusted at the shoulders, sleeves, sides and length.', photo: 'assets/home/alterations/jackets-coats.jpg' },
        { title: 'Skirt alterations', text: 'Skirts hemmed, taken in or let out at the waist and hips.', photo: 'assets/home/alterations/skirt-alterations.jpg' },
        { title: 'Shirt tapering', text: 'Shirts slimmed through the body and sleeves for a cleaner, tailored look.', photo: 'assets/home/alterations/shirt-tapering.jpg' },
        { title: 'Button replacement', text: 'Missing or broken buttons replaced and loose ones sewn back on securely.', photo: 'assets/home/alterations/button-replacement.jpg' },
        { title: 'Leather clothing repairs', text: 'Leather jackets, trousers and skirts repaired, hemmed and fitted.', photo: 'assets/home/alterations/leather-repairs.jpg' },
        { title: 'Curtain hemming', text: 'Curtains and drapes shortened or lengthened to fit your windows.', photo: 'assets/home/alterations/curtain-hemming.jpg' },
      ],
    },
    {
      id: 'embroidery',
      label: 'Embroidery',
      intro: 'Logos, names and keepsakes stitched to order, from a single piece to bulk orders.',
      items: [
        { title: 'Custom logo embroidery', text: 'Your business or club logo stitched onto shirts, polos and more.', photo: 'assets/home/embroidery/custom-logo.jpg' },
        { title: 'Company uniforms', text: 'Matching branded uniforms for your whole team.', photo: 'assets/home/embroidery/company-uniforms.jpg' },
        { title: 'Hats and caps embroidery', text: 'Logos and lettering on caps, beanies and hats.', photo: 'assets/home/embroidery/hats-caps.jpg' },
        { title: 'Jackets and coats', text: 'Chest and back logos on jackets, fleeces and coats.', photo: 'assets/home/embroidery/jackets-coats.jpg' },
        { title: 'Names and initials', text: 'Names, initials and short phrases in the font and colour you choose.', photo: 'assets/home/embroidery/names-initials.jpg' },
        { title: 'School uniforms', text: 'School crests and names on sweaters, blazers and polos.', photo: 'assets/home/embroidery/school-uniforms.jpg' },
        { title: 'Custom patches and badges', text: 'Embroidered patches and badges made to your design, ready to sew on.', photo: 'assets/home/embroidery/patches-badges.jpg' },
        { title: 'Sports jerseys', text: 'Player names, numbers and team logos for jerseys and kits.', photo: 'assets/home/embroidery/sports-jerseys.jpg' },
        { title: 'Monogramming', text: 'Personalised towels, robes and clothing with elegant monograms.', photo: 'assets/home/embroidery/monogramming.jpg' },
        { title: 'Tote bags and backpacks', text: 'Names and logos on totes, backpacks and school bags.', photo: 'assets/home/embroidery/tote-bags.jpg' },
        { title: 'Baby clothing and blankets', text: 'Personalised blankets, bodysuits, hats and newborn gift sets.', photo: 'assets/home/embroidery/baby-clothing.jpg' },
        { title: 'Wedding and bridal embroidery', text: 'Monograms, dates and keepsake details on gowns, veils and wedding gifts.', photo: 'assets/home/embroidery/wedding-bridal.jpg' },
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
//   Put pictures in assets/habesha/ and write the file name in "photo".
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
        { name: 'New design', description: 'Photo and details coming soon.', photo: 'assets/habesha/design-1.jpg' },
        { name: 'New design', description: 'Photo and details coming soon.', photo: 'assets/habesha/design-2.jpg' },
        { name: 'New design', description: 'Photo and details coming soon.', photo: 'assets/habesha/design-3.jpg' },
        { name: 'New design', description: 'Photo and details coming soon.', photo: 'assets/habesha/design-4.jpg' },
      ],
    },
    {
      id: 'habesha-jewelry',
      label: 'Jewelry',
      short: 'Jewelry',
      items: [
        { name: 'New piece', description: 'Photo and details coming soon.', photo: 'assets/habesha/jewelry-1.jpg' },
        { name: 'New piece', description: 'Photo and details coming soon.', photo: 'assets/habesha/jewelry-2.jpg' },
        { name: 'New piece', description: 'Photo and details coming soon.', photo: 'assets/habesha/jewelry-3.jpg' },
        { name: 'New piece', description: 'Photo and details coming soon.', photo: 'assets/habesha/jewelry-4.jpg' },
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
