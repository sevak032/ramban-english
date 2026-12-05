SSS Academic Coaching Website
=============================

Files:
- index.html: homepage with stylish result highlights and course cards
- courses.html: course page with working category filters
- contact.html: contact and admission enquiry form
- assets/style.css: responsive styling
- assets/script.js: mobile menu, course filtering, year and form behaviour

How to use:
1. Extract the ZIP.
2. Open index.html in Chrome to preview. Tailwind CDN and Google Fonts need internet.
3. Replace placeholder contact information in contact.html.
4. In assets/script.js, replace 91XXXXXXXXXX with the coaching centre's WhatsApp number including country code, digits only.
5. Replace sample result highlights with real, verified results before publishing.
6. Upload the full folder to Netlify, GitHub Pages, or another static hosting service.

Note: The form currently does not save data to a database. It prepares a WhatsApp enquiry after you configure the number.

Pink theme + Google Maps update:
- The design now uses soft pink, blush and lavender accents.
- Contact page includes an embedded Google Maps preview and an Open in Google Maps link.
- IMPORTANT: Update the map query in contact.html in both the iframe src and the Google Maps link to your exact centre name/address. The current map searches for "SSS Academic Coaching" and may not point to your actual centre until configured.
- A standard Google Maps embed/search does not require your own API key.

Student reviews:
- The home page now includes a review form with name, course, star rating and feedback.
- Reviews are rendered on the page and stored in localStorage for the same browser/device.
- This is a frontend demo only: reviews do NOT sync across different students/devices and there is no admin moderation. For a real public website, connect a backend/database (for example Firebase or Supabase) and add spam/moderation protections.
