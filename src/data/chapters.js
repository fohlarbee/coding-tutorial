export const chapters = [

  // MODULE 1: HTML5 (chapters 1-14)

  {
    id: 1,
    module: 'HTML5',
    title: 'Your First Webpage',
    type: 'exercise',
    theory: `## Your First Webpage

Every webpage is built with **HTML** - HyperText Markup Language. It gives a page its structure.

### The essential skeleton

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    Hello, World!
  </body>
</html>
\`\`\`

- **\`<!DOCTYPE html>\`** - tells the browser this is an HTML5 document.
- **\`<html>\`** - the root element that wraps everything.
- **\`<head>\`** - invisible metadata (title, styles, scripts).
- **\`<body>\`** - everything visible to the user lives here.

HTML uses **tags** written in angle brackets. Most come in pairs: an opening tag \`<tag>\` and a closing tag \`</tag>\`.`,
    exercise: 'Inside the <body>, add an <h1> tag that says: Hello, World!',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>My First Page</title>\n  </head>\n  <body>\n    <!-- Write your h1 here -->\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>My First Page</title>\n  </head>\n  <body>\n    <h1>Hello, World!</h1>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 2,
    module: 'HTML5',
    title: 'Headings & Paragraphs',
    type: 'exercise',
    theory: `## Headings & Paragraphs

HTML gives you **six levels of headings**, from \`<h1>\` (largest, most important) to \`<h6>\` (smallest).

\`\`\`html
<h1>Main Title</h1>
<h2>Section Title</h2>
<h3>Sub-section</h3>
\`\`\`

Use headings to create hierarchy, not just to make text big.

### Paragraphs

The **\`<p>\`** tag wraps a block of text. Browsers add space above and below automatically.

\`\`\`html
<p>This is a paragraph.</p>
<p>This is a second paragraph.</p>
\`\`\`

### Line breaks

\`<br>\` inserts a single line break without starting a new paragraph. It is a **void element** - no closing tag needed.`,
    exercise: 'Create a page with an <h1> title, an <h2> subtitle, and two <p> paragraphs.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <!-- Add your heading and paragraphs here -->\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Welcome to My Blog</h1>\n    <h2>A place for my thoughts</h2>\n    <p>This is my first blog post. I am learning HTML and it is really fun.</p>\n    <p>Every day I discover something new about web development.</p>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 3,
    module: 'HTML5',
    title: 'Links & Navigation',
    type: 'exercise',
    theory: `## Links & Navigation

Links are what make the web a **web**. The anchor tag \`<a>\` creates a clickable link.

\`\`\`html
<a href="https://example.com">Visit Example</a>
\`\`\`

The \`href\` attribute holds the destination URL.

### Absolute vs Relative URLs

- **Absolute**: \`https://google.com\` - for external sites
- **Relative**: \`about.html\` - for pages in your own site

### Opening in a new tab

\`\`\`html
<a href="https://example.com" target="_blank">Opens in new tab</a>
\`\`\`

### Linking to page sections

Give an element an \`id\`, then link to it with \`#id\`:

\`\`\`html
<h2 id="contact">Contact</h2>
<a href="#contact">Go to Contact</a>
\`\`\``,
    exercise: 'Create two links: one to an external site (opens in a new tab) and one that jumps to a section on the same page using an id.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>My Links Page</h1>\n    <!-- Add an external link here -->\n\n    <h2>About Me</h2>\n    <p>This is the about section.</p>\n    <!-- Add a link to the section above -->\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>My Links Page</h1>\n    <a href="https://example.com" target="_blank">Visit Example.com</a>\n\n    <h2 id="about">About Me</h2>\n    <p>This is the about section.</p>\n    <a href="#about">Jump to About</a>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 4,
    module: 'HTML5',
    title: 'Images',
    type: 'exercise',
    theory: `## Images

The \`<img>\` tag embeds an image. It is a **void element** - self-closing, no end tag.

\`\`\`html
<img src="photo.jpg" alt="A description of the photo">
\`\`\`

### Key attributes

- **\`src\`** - path or URL to the image file.
- **\`alt\`** - text shown if the image fails to load; also read by screen readers. Always include it.
- **\`width\`** / **\`height\`** - size in pixels. Setting these prevents layout shift.

### Image sources

\`\`\`html
<!-- Relative path -->
<img src="cat.png" alt="A cat">

<!-- Absolute URL -->
<img src="https://picsum.photos/200" alt="Random photo">
\`\`\`

### Linking an image

Wrap \`<img>\` in an \`<a>\` to make it clickable:

\`\`\`html
<a href="https://example.com">
  <img src="logo.png" alt="Logo">
</a>
\`\`\``,
    exercise: 'Add an image using a URL from https://picsum.photos/300/200. Give it a descriptive alt attribute and set width and height.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>My Photo</h1>\n    <!-- Add your image here -->\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>My Photo</h1>\n    <img src="https://picsum.photos/300/200" alt="A random landscape photo" width="300" height="200">\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 5,
    module: 'HTML5',
    title: 'Lists',
    type: 'exercise',
    theory: `## Lists

HTML has two main list types: **unordered** (bullet points) and **ordered** (numbered).

### Unordered list

\`\`\`html
<ul>
  <li>Apples</li>
  <li>Bananas</li>
  <li>Cherries</li>
</ul>
\`\`\`

### Ordered list

\`\`\`html
<ol>
  <li>Wake up</li>
  <li>Brush teeth</li>
  <li>Make coffee</li>
</ol>
\`\`\`

\`<li>\` stands for **list item** and works in both list types.

### Nested lists

\`\`\`html
<ul>
  <li>Fruits
    <ul>
      <li>Apple</li>
      <li>Mango</li>
    </ul>
  </li>
</ul>
\`\`\``,
    exercise: 'Create an unordered list of your 3 favourite foods, and an ordered list of steps to make a sandwich.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h2>My Favourite Foods</h2>\n    <!-- unordered list here -->\n\n    <h2>How to Make a Sandwich</h2>\n    <!-- ordered list here -->\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h2>My Favourite Foods</h2>\n    <ul>\n      <li>Pizza</li>\n      <li>Sushi</li>\n      <li>Tacos</li>\n    </ul>\n\n    <h2>How to Make a Sandwich</h2>\n    <ol>\n      <li>Get two slices of bread</li>\n      <li>Add your filling</li>\n      <li>Put the slices together</li>\n    </ol>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 6,
    module: 'HTML5',
    title: 'Tables',
    type: 'exercise',
    theory: `## Tables

Use tables for **tabular data** - information that makes sense in rows and columns.

\`\`\`html
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Age</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Alice</td>
      <td>28</td>
    </tr>
  </tbody>
</table>
\`\`\`

### Key elements

| Tag | Meaning |
|-----|---------|
| \`<table>\` | Container |
| \`<thead>\` | Header section |
| \`<tbody>\` | Body section |
| \`<tr>\` | Table row |
| \`<th>\` | Header cell (bold + centred) |
| \`<td>\` | Data cell |

### Spanning cells

- \`colspan="2"\` - cell spans 2 columns
- \`rowspan="2"\` - cell spans 2 rows`,
    exercise: 'Build a table with 3 columns (Product, Price, In Stock) and at least 3 data rows.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h2>Product Inventory</h2>\n    <table border="1">\n      <!-- Add thead and tbody here -->\n    </table>\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h2>Product Inventory</h2>\n    <table border="1" cellpadding="6">\n      <thead>\n        <tr>\n          <th>Product</th>\n          <th>Price</th>\n          <th>In Stock</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr><td>Laptop</td><td>$999</td><td>Yes</td></tr>\n        <tr><td>Mouse</td><td>$29</td><td>Yes</td></tr>\n        <tr><td>Monitor</td><td>$349</td><td>No</td></tr>\n      </tbody>\n    </table>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 7,
    module: 'HTML5',
    title: 'Forms: Inputs',
    type: 'exercise',
    theory: `## Forms: Inputs

Forms let users send data. The \`<form>\` element is the container.

\`\`\`html
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" placeholder="Your name">
</form>
\`\`\`

### Common input types

\`\`\`html
<input type="text">      <!-- single line text -->
<input type="email">     <!-- validates email format -->
<input type="password">  <!-- hides characters -->
<input type="number">    <!-- numeric only -->
<input type="checkbox">  <!-- tick box -->
<input type="radio">     <!-- one-of-many choice -->
<input type="date">      <!-- date picker -->
\`\`\`

### Labels

Always pair each input with a \`<label>\`. Using \`for="id"\` links the label - clicking the label focuses the input.

### Required fields

\`\`\`html
<input type="email" required>
\`\`\``,
    exercise: 'Build a sign-up form with fields for: name (text), email, password, and a checkbox for "I agree to the terms".',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h2>Sign Up</h2>\n    <form>\n      <!-- Add your inputs here -->\n    </form>\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h2>Sign Up</h2>\n    <form>\n      <p>\n        <label for="name">Name:</label><br>\n        <input type="text" id="name" name="name" required>\n      </p>\n      <p>\n        <label for="email">Email:</label><br>\n        <input type="email" id="email" name="email" required>\n      </p>\n      <p>\n        <label for="password">Password:</label><br>\n        <input type="password" id="password" name="password" required>\n      </p>\n      <p>\n        <input type="checkbox" id="terms" name="terms">\n        <label for="terms">I agree to the terms</label>\n      </p>\n    </form>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 8,
    module: 'HTML5',
    title: 'Forms: Buttons & Select',
    type: 'exercise',
    theory: `## Forms: Buttons & Select

### Buttons

\`\`\`html
<button type="submit">Send</button>   <!-- submits the form -->
<button type="reset">Clear</button>   <!-- resets all fields -->
<button type="button">Click</button>  <!-- no default behaviour -->
\`\`\`

### Select (dropdown)

\`\`\`html
<label for="country">Country:</label>
<select id="country" name="country">
  <option value="us">United States</option>
  <option value="uk" selected>United Kingdom</option>
</select>
\`\`\`

Add \`selected\` to an option to make it the default.

### Textarea

For multi-line text input:

\`\`\`html
<textarea name="message" rows="5" cols="40">
  Default text...
</textarea>
\`\`\`

Unlike \`<input>\`, \`<textarea>\` has a closing tag and its content is the default value.`,
    exercise: 'Add to a form: a <select> for country (3 options), a <textarea> for a bio, and a Submit button.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h2>Sign Up</h2>\n    <form>\n      <p>\n        <label for="name">Name:</label><br>\n        <input type="text" id="name" name="name">\n      </p>\n      <!-- Add select, textarea, and button below -->\n    </form>\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h2>Sign Up</h2>\n    <form>\n      <p>\n        <label for="name">Name:</label><br>\n        <input type="text" id="name" name="name">\n      </p>\n      <p>\n        <label for="country">Country:</label><br>\n        <select id="country" name="country">\n          <option value="ng">Nigeria</option>\n          <option value="us">United States</option>\n          <option value="uk">United Kingdom</option>\n        </select>\n      </p>\n      <p>\n        <label for="bio">Bio:</label><br>\n        <textarea id="bio" name="bio" rows="4" cols="40">Tell us about yourself...</textarea>\n      </p>\n      <button type="submit">Sign Up</button>\n    </form>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 9,
    module: 'HTML5',
    title: 'Semantic Structure',
    type: 'exercise',
    theory: `## Semantic Structure

**Semantic HTML** uses elements that describe their meaning. This helps search engines and screen readers understand your page.

### Key semantic elements

\`\`\`html
<header>   <!-- site header, logo, nav -->
<nav>      <!-- navigation links -->
<main>     <!-- the main content (one per page) -->
<section>  <!-- a themed group of content -->
<article>  <!-- self-contained content (blog post) -->
<aside>    <!-- sidebar, related content -->
<footer>   <!-- bottom of page or section -->
\`\`\`

### Example layout

\`\`\`html
<header>
  <h1>My Blog</h1>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
  </nav>
</header>

<main>
  <article>
    <h2>Post Title</h2>
    <p>Post content...</p>
  </article>
</main>

<footer>
  <p>2025 My Blog</p>
</footer>
\`\`\`

Avoid using \`<div>\` when a semantic element fits better.`,
    exercise: 'Build a page using <header>, <nav>, <main>, <article>, and <footer>. Include at least two nav links.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <!-- Use semantic elements to structure this page -->\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <header>\n      <h1>My Website</h1>\n      <nav>\n        <a href="#">Home</a> |\n        <a href="#">Blog</a> |\n        <a href="#">Contact</a>\n      </nav>\n    </header>\n    <main>\n      <article>\n        <h2>My Latest Post</h2>\n        <p>Semantic HTML makes it clear what each part of the page is for.</p>\n      </article>\n    </main>\n    <footer>\n      <p>2025 My Website</p>\n    </footer>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 10,
    module: 'HTML5',
    title: 'Div & Span',
    type: 'exercise',
    theory: `## Div & Span

When no semantic element fits, use \`<div>\` and \`<span>\` as **generic containers**.

### \`<div>\` - block-level container

A \`<div>\` starts on a new line and takes up the full width available. Use it to group elements for layout or styling.

\`\`\`html
<div class="card">
  <h2>Title</h2>
  <p>Content here</p>
</div>
\`\`\`

### \`<span>\` - inline container

A \`<span>\` stays in the flow of text. Use it to style part of a sentence.

\`\`\`html
<p>The price is <span style="color: red;">$99</span> today.</p>
\`\`\`

### Block vs Inline

| Block | Inline |
|-------|--------|
| Starts on new line | Stays in text flow |
| Full width | Width of content only |
| div, p, h1 | span, a, strong |`,
    exercise: 'Create two <div> cards side by side (use inline-block). Inside each, use a <span> to highlight one word in a different colour.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <!-- Create two div cards here -->\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div style="display:inline-block; border:1px solid #ccc; padding:16px; margin:8px; width:200px;">\n      <h3>Card One</h3>\n      <p>This card is <span style="color: blue; font-weight: bold;">amazing</span>!</p>\n    </div>\n    <div style="display:inline-block; border:1px solid #ccc; padding:16px; margin:8px; width:200px;">\n      <h3>Card Two</h3>\n      <p>This card is <span style="color: green; font-weight: bold;">fantastic</span>!</p>\n    </div>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 11,
    module: 'HTML5',
    title: 'HTML Attributes',
    type: 'exercise',
    theory: `## HTML Attributes

Attributes provide extra information about elements. They go inside the opening tag as \`name="value"\` pairs.

### \`id\` - unique identifier

No two elements on a page should share an id.

\`\`\`html
<div id="sidebar">...</div>
\`\`\`

### \`class\` - reusable label

Many elements can share a class. One element can have multiple classes.

\`\`\`html
<p class="text-large highlight">Important text</p>
\`\`\`

### \`title\` - tooltip

\`\`\`html
<abbr title="HyperText Markup Language">HTML</abbr>
\`\`\`

### \`data-*\` - custom data

Store custom data that JavaScript can read:

\`\`\`html
<button data-product-id="42" data-price="9.99">Add to cart</button>
\`\`\`

Access in JS: \`element.dataset.productId\`

### Boolean attributes

True just by being present:

\`\`\`html
<input disabled>
<input required>
<input checked>
\`\`\``,
    exercise: 'Create a <div> with an id, two elements sharing a class, and a button with two data-* attributes.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <!-- Add your elements with id, class, and data attributes -->\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div id="product-section">\n      <p class="product-name">Widget Pro</p>\n      <p class="product-name">Gadget Lite</p>\n      <button\n        data-product-id="101"\n        data-price="49.99"\n        title="Add Widget Pro to cart"\n      >\n        Add to Cart\n      </button>\n    </div>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 12,
    module: 'HTML5',
    title: 'Multimedia',
    type: 'exercise',
    theory: `## Multimedia

HTML5 added native support for video and audio without plugins.

### Video

\`\`\`html
<video src="clip.mp4" controls width="640">
  Your browser does not support video.
</video>
\`\`\`

Common attributes: \`controls\`, \`autoplay\`, \`muted\`, \`loop\`, \`poster\`.

### Audio

\`\`\`html
<audio src="song.mp3" controls></audio>
\`\`\`

### Embedding with \`<iframe>\`

Embed external content like YouTube videos or maps:

\`\`\`html
<iframe
  width="560" height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  allowfullscreen>
</iframe>
\`\`\`

The \`allowfullscreen\` attribute enables the fullscreen button inside the embed.`,
    exercise: 'Embed a YouTube video using an <iframe> with the /embed/ URL format. Set width="560" and height="315".',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h2>My Favourite Video</h2>\n    <!-- Embed a YouTube video here using an iframe -->\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h2>My Favourite Video</h2>\n    <iframe\n      width="560"\n      height="315"\n      src="https://www.youtube.com/embed/dQw4w9WgXcQ"\n      title="YouTube video player"\n      allowfullscreen>\n    </iframe>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 13,
    module: 'HTML5',
    title: 'Meta & Head Tags',
    type: 'lesson',
    theory: `## Meta & Head Tags

The \`<head>\` section is invisible to users but vital for browsers and search engines.

### Essential meta tags

\`\`\`html
<head>
  <!-- Character encoding - always first -->
  <meta charset="UTF-8">

  <!-- Responsive scaling on mobile -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- SEO description shown in search results -->
  <meta name="description" content="A tutorial about HTML meta tags">

  <!-- Page title shown in browser tab -->
  <title>My Page</title>

  <!-- Link external stylesheet -->
  <link rel="stylesheet" href="style.css">

  <!-- Favicon -->
  <link rel="icon" href="favicon.ico">
</head>
\`\`\`

### Why \`charset="UTF-8"\`?

UTF-8 supports virtually every character in every human language. Without it, special characters may display as garbage.

### Why the viewport meta?

Without it, mobile browsers zoom out to show a desktop-sized layout. The viewport meta makes your page respond to the device width.`,
    exercise: null,
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <meta name="description" content="Learning about head tags">\n    <title>Meta Tags Demo</title>\n  </head>\n  <body>\n    <h1>Check the page title in the browser tab!</h1>\n    <p>All the important setup happens in the head section.</p>\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <meta name="description" content="Learning about head tags">\n    <title>Meta Tags Demo</title>\n  </head>\n  <body>\n    <h1>Check the page title in the browser tab!</h1>\n    <p>All the important setup happens in the head section.</p>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  {
    id: 14,
    module: 'HTML5',
    title: 'HTML Review Exercise',
    type: 'exercise',
    theory: `## HTML Review Exercise

Build a **complete semantic HTML page** for a fictional restaurant.

### Requirements

- Proper \`<!DOCTYPE html>\`, \`<head>\` with charset, viewport, and title
- \`<header>\` with restaurant name and \`<nav>\` with 3 links
- \`<main>\` containing:
  - A \`<section>\` with a welcome heading and paragraph
  - An \`<article>\` with the menu as a table (Dish, Description, Price)
  - An \`<aside>\` with opening hours as a list
- A \`<form>\` for reservations: name, date, number of guests, submit button
- \`<footer>\` with copyright text

### Tips

- Use semantic elements throughout
- Pair every \`<input>\` with a \`<label>\`
- The page should look reasonable even without CSS`,
    exercise: 'Build the full restaurant page using: header, nav, main, section, article, table, form, and footer.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset="UTF-8">\n    <title>La Bella Restaurant</title>\n  </head>\n  <body>\n    <!-- Build the full restaurant page here -->\n  </body>\n</html>',
      css: '',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>La Bella Restaurant</title>\n  </head>\n  <body>\n    <header>\n      <h1>La Bella Restaurant</h1>\n      <nav>\n        <a href="#menu">Menu</a> |\n        <a href="#hours">Hours</a> |\n        <a href="#reserve">Reserve</a>\n      </nav>\n    </header>\n    <main>\n      <section>\n        <h2>Welcome</h2>\n        <p>Experience the finest Italian cuisine. Fresh ingredients, family recipes.</p>\n      </section>\n      <article id="menu">\n        <h2>Our Menu</h2>\n        <table border="1" cellpadding="8">\n          <thead>\n            <tr><th>Dish</th><th>Description</th><th>Price</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>Margherita Pizza</td><td>Tomato, mozzarella, basil</td><td>$14</td></tr>\n            <tr><td>Fettuccine Alfredo</td><td>Cream sauce, parmesan</td><td>$16</td></tr>\n            <tr><td>Tiramisu</td><td>Classic Italian dessert</td><td>$8</td></tr>\n          </tbody>\n        </table>\n      </article>\n      <aside id="hours">\n        <h3>Opening Hours</h3>\n        <ul>\n          <li>Mon-Fri: 12pm - 10pm</li>\n          <li>Saturday: 11am - 11pm</li>\n          <li>Sunday: Closed</li>\n        </ul>\n      </aside>\n      <section id="reserve">\n        <h2>Make a Reservation</h2>\n        <form>\n          <p><label for="rname">Name:</label><br><input type="text" id="rname" required></p>\n          <p><label for="rdate">Date:</label><br><input type="date" id="rdate" required></p>\n          <p><label for="guests">Guests:</label><br><input type="number" id="guests" min="1" max="20" value="2"></p>\n          <button type="submit">Reserve Table</button>\n        </form>\n      </section>\n    </main>\n    <footer>\n      <p>2025 La Bella Restaurant. All rights reserved.</p>\n    </footer>\n  </body>\n</html>',
      css: '',
      js: '',
    },
  },

  // MODULE 2: CSS (chapters 15-27)

  {
    id: 15,
    module: 'CSS',
    title: 'Intro to CSS',
    type: 'exercise',
    theory: `## Intro to CSS

**CSS** (Cascading Style Sheets) controls how HTML looks. While HTML provides structure, CSS provides style.

### CSS syntax

\`\`\`css
selector {
  property: value;
  property: value;
}
\`\`\`

### Three ways to add CSS

**1. Inline** - directly on the element (avoid for real projects):
\`\`\`html
<p style="color: red;">Hello</p>
\`\`\`

**2. Internal** - in a \`<style>\` tag in \`<head>\`:
\`\`\`html
<style>
  p { color: red; }
</style>
\`\`\`

**3. External** - in a separate .css file (recommended):
\`\`\`html
<link rel="stylesheet" href="style.css">
\`\`\`

### The cascade

When multiple rules target the same element, CSS applies them in order - later rules win (unless specificity differs).`,
    exercise: 'In the CSS tab, set the body background to #1a1a2e, text color to #eee, and give the h1 a color of #e94560.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Styled Heading</h1>\n    <p>This paragraph gets styled by CSS.</p>\n    <p>CSS makes pages beautiful.</p>\n  </body>\n</html>',
      css: '/* Write your CSS here */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Styled Heading</h1>\n    <p>This paragraph gets styled by CSS.</p>\n    <p>CSS makes pages beautiful.</p>\n  </body>\n</html>',
      css: 'body {\n  background: #1a1a2e;\n  color: #eee;\n}\n\nh1 {\n  color: #e94560;\n}',
      js: '',
    },
  },

  {
    id: 16,
    module: 'CSS',
    title: 'Selectors',
    type: 'exercise',
    theory: `## Selectors

Selectors tell CSS which elements to style.

### Basic selectors

\`\`\`css
p { }            /* element - all <p> tags */
.card { }        /* class - elements with class="card" */
#hero { }        /* id - element with id="hero" */
* { }            /* universal - everything */
\`\`\`

### Combining selectors

\`\`\`css
h1, h2 { }       /* multiple elements */
div p { }        /* descendant - p inside div */
div > p { }      /* direct child only */
a:hover { }      /* pseudo-class */
\`\`\`

### Specificity

When rules conflict, the more specific one wins:

| Selector | Specificity |
|----------|------------|
| element | lowest |
| class | medium |
| id | high |
| inline style | highest |

\`\`\`css
/* This wins over p { color: blue } */
.highlight { color: orange; }
\`\`\``,
    exercise: 'Style: all <li> items in grey, elements with class "special" in gold, and the element with id "main-title" in coral.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1 id="main-title">Shopping List</h1>\n    <ul>\n      <li>Apples</li>\n      <li class="special">Truffles</li>\n      <li>Bread</li>\n      <li class="special">Champagne</li>\n    </ul>\n  </body>\n</html>',
      css: '/* Style li, .special, and #main-title */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1 id="main-title">Shopping List</h1>\n    <ul>\n      <li>Apples</li>\n      <li class="special">Truffles</li>\n      <li>Bread</li>\n      <li class="special">Champagne</li>\n    </ul>\n  </body>\n</html>',
      css: 'li {\n  color: grey;\n}\n\n.special {\n  color: gold;\n  font-weight: bold;\n}\n\n#main-title {\n  color: coral;\n}',
      js: '',
    },
  },

  {
    id: 17,
    module: 'CSS',
    title: 'Colors & Backgrounds',
    type: 'exercise',
    theory: `## Colors & Backgrounds

### Color formats

\`\`\`css
color: red;               /* named color */
color: #e94560;           /* hex */
color: rgb(233, 69, 96);  /* rgb */
color: rgba(0,0,0,0.5);   /* rgb + alpha (opacity) */
color: hsl(340, 80%, 59%);/* hue, saturation, lightness */
\`\`\`

### Text color vs background color

\`\`\`css
p {
  color: #333;             /* text color */
  background-color: #f5f5f5; /* background */
}
\`\`\`

### Background images

\`\`\`css
body {
  background-image: url('bg.jpg');
  background-size: cover;     /* fill the area */
  background-position: center;
  background-repeat: no-repeat;
}
\`\`\`

### Gradient backgrounds

\`\`\`css
.hero {
  background: linear-gradient(135deg, #667eea, #764ba2);
}
\`\`\``,
    exercise: 'Give the body a dark background (#121212). Style the .card with a white background, dark text, and a left border of 4px solid #0078d4.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="card">\n      <h2>Card Title</h2>\n      <p>This card has custom colors and a border accent.</p>\n    </div>\n  </body>\n</html>',
      css: '/* Style body and .card */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="card">\n      <h2>Card Title</h2>\n      <p>This card has custom colors and a border accent.</p>\n    </div>\n  </body>\n</html>',
      css: 'body {\n  background: #121212;\n  padding: 40px;\n}\n\n.card {\n  background: #fff;\n  color: #222;\n  border-left: 4px solid #0078d4;\n  padding: 20px;\n  max-width: 400px;\n}',
      js: '',
    },
  },

  {
    id: 18,
    module: 'CSS',
    title: 'Typography',
    type: 'exercise',
    theory: `## Typography

Typography controls how text looks and feels.

### Font properties

\`\`\`css
p {
  font-family: 'Georgia', serif;  /* typeface + fallback */
  font-size: 18px;                /* size */
  font-weight: bold;              /* bold, normal, 100-900 */
  font-style: italic;             /* italic, normal */
  line-height: 1.6;               /* space between lines */
  letter-spacing: 0.05em;         /* space between letters */
}
\`\`\`

### Text alignment & decoration

\`\`\`css
h1 {
  text-align: center;       /* left, right, center, justify */
  text-decoration: none;    /* underline, none */
  text-transform: uppercase;/* uppercase, lowercase, capitalize */
}
\`\`\`

### Web-safe fonts vs Google Fonts

Web-safe fonts (Arial, Georgia, Courier) are always available. For custom fonts, use Google Fonts:

\`\`\`html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
\`\`\`

\`\`\`css
body { font-family: 'Inter', sans-serif; }
\`\`\``,
    exercise: 'Set the body font to Georgia. Make h1 centred, uppercase, and with letter-spacing of 3px. Set paragraph line-height to 1.8.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Beautiful Typography</h1>\n    <p>Good typography is invisible. It guides the reader through the content without calling attention to itself. Spacing, size, and weight all play a role.</p>\n  </body>\n</html>',
      css: '/* Apply typography styles */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Beautiful Typography</h1>\n    <p>Good typography is invisible. It guides the reader through the content without calling attention to itself. Spacing, size, and weight all play a role.</p>\n  </body>\n</html>',
      css: 'body {\n  font-family: Georgia, serif;\n  padding: 40px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\nh1 {\n  text-align: center;\n  text-transform: uppercase;\n  letter-spacing: 3px;\n}\n\np {\n  line-height: 1.8;\n}',
      js: '',
    },
  },

  {
    id: 19,
    module: 'CSS',
    title: 'The Box Model',
    type: 'exercise',
    theory: `## The Box Model

Every HTML element is a rectangular box. The **box model** describes the layers around that box.

\`\`\`
+---------------------------+
|         margin            |
|  +---------------------+  |
|  |      border         |  |
|  |  +--------------+   |  |
|  |  |   padding    |   |  |
|  |  |  +--------+  |   |  |
|  |  |  | content|  |   |  |
|  |  |  +--------+  |   |  |
|  |  +--------------+   |  |
|  +---------------------+  |
+---------------------------+
\`\`\`

### Properties

\`\`\`css
.box {
  width: 300px;
  height: 200px;
  padding: 20px;          /* inside space */
  border: 2px solid #333; /* border */
  margin: 16px;           /* outside space */
}
\`\`\`

### box-sizing

By default, padding and border add to the width. Use \`border-box\` to include them:

\`\`\`css
* {
  box-sizing: border-box; /* width includes padding + border */
}
\`\`\`

### Shorthand

\`\`\`css
/* top right bottom left */
margin: 10px 20px 10px 20px;
/* vertical horizontal */
padding: 10px 20px;
\`\`\``,
    exercise: 'Create a .box with width 250px, padding 24px, a 2px solid border, and margin: auto to centre it.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="box">\n      <h2>Box Model</h2>\n      <p>Inspect this element in DevTools to see margin, border, and padding.</p>\n    </div>\n  </body>\n</html>',
      css: '* { box-sizing: border-box; }\nbody { padding: 40px; }\n\n/* Style .box */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="box">\n      <h2>Box Model</h2>\n      <p>Inspect this element in DevTools to see margin, border, and padding.</p>\n    </div>\n  </body>\n</html>',
      css: '* { box-sizing: border-box; }\nbody { padding: 40px; }\n\n.box {\n  width: 250px;\n  padding: 24px;\n  border: 2px solid #0078d4;\n  margin: auto;\n  background: #f0f4ff;\n}',
      js: '',
    },
  },

  {
    id: 20,
    module: 'CSS',
    title: 'Display & Visibility',
    type: 'exercise',
    theory: `## Display & Visibility

The \`display\` property controls how an element generates its box.

### Common values

\`\`\`css
display: block;        /* full width, new line */
display: inline;       /* stays in text flow, no width/height */
display: inline-block; /* in text flow, but width/height work */
display: none;         /* removes from layout entirely */
display: flex;         /* flexbox container */
display: grid;         /* grid container */
\`\`\`

### Visibility vs display:none

\`\`\`css
.hidden { display: none; }      /* removed from layout */
.invisible { visibility: hidden; } /* invisible but takes space */
.transparent { opacity: 0; }    /* invisible but takes space */
\`\`\`

### Practical example

Making \`<li>\` items horizontal:

\`\`\`css
li {
  display: inline-block;
  margin-right: 16px;
}
\`\`\``,
    exercise: 'Make the nav links display as inline-block with padding. Hide the .secret div using display:none.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <nav>\n      <ul>\n        <li><a href="#">Home</a></li>\n        <li><a href="#">About</a></li>\n        <li><a href="#">Contact</a></li>\n      </ul>\n    </nav>\n    <div class="secret">You should not see me!</div>\n    <p>Normal content here.</p>\n  </body>\n</html>',
      css: 'ul { list-style: none; padding: 0; }\na { text-decoration: none; color: #0078d4; }\n\n/* Make li inline-block and hide .secret */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <nav>\n      <ul>\n        <li><a href="#">Home</a></li>\n        <li><a href="#">About</a></li>\n        <li><a href="#">Contact</a></li>\n      </ul>\n    </nav>\n    <div class="secret">You should not see me!</div>\n    <p>Normal content here.</p>\n  </body>\n</html>',
      css: 'ul { list-style: none; padding: 0; }\na { text-decoration: none; color: #0078d4; }\n\nli {\n  display: inline-block;\n  margin-right: 16px;\n}\n\nli a {\n  padding: 8px 12px;\n  background: #f0f4ff;\n  border-radius: 4px;\n}\n\n.secret {\n  display: none;\n}',
      js: '',
    },
  },

  {
    id: 21,
    module: 'CSS',
    title: 'Flexbox Basics',
    type: 'exercise',
    theory: `## Flexbox Basics

Flexbox is a one-dimensional layout system. Set \`display: flex\` on a **container** and its children become **flex items**.

### Main axis alignment

\`\`\`css
.container {
  display: flex;
  justify-content: flex-start;  /* start (default) */
  justify-content: center;      /* centred */
  justify-content: flex-end;    /* end */
  justify-content: space-between; /* equal gaps between */
  justify-content: space-around;  /* gaps around each */
}
\`\`\`

### Cross axis alignment

\`\`\`css
.container {
  align-items: stretch;   /* default - fills height */
  align-items: center;    /* vertically centred */
  align-items: flex-start;/* top aligned */
  align-items: flex-end;  /* bottom aligned */
}
\`\`\`

### Centring with flexbox

\`\`\`css
.centred {
  display: flex;
  justify-content: center;
  align-items: center;
}
\`\`\``,
    exercise: 'Create a .navbar with display:flex, space-between justification, and centre-aligned items. Add a logo span on the left and links on the right.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="navbar">\n      <span class="logo">MyBrand</span>\n      <div class="links">\n        <a href="#">Home</a>\n        <a href="#">About</a>\n        <a href="#">Contact</a>\n      </div>\n    </div>\n  </body>\n</html>',
      css: 'body { margin: 0; font-family: sans-serif; }\na { text-decoration: none; color: white; margin-left: 16px; }\n\n/* Style .navbar */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="navbar">\n      <span class="logo">MyBrand</span>\n      <div class="links">\n        <a href="#">Home</a>\n        <a href="#">About</a>\n        <a href="#">Contact</a>\n      </div>\n    </div>\n  </body>\n</html>',
      css: 'body { margin: 0; font-family: sans-serif; }\na { text-decoration: none; color: white; margin-left: 16px; }\n\n.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: #1a1a2e;\n  padding: 16px 24px;\n  color: white;\n}\n\n.logo {\n  font-size: 20px;\n  font-weight: bold;\n  color: #e94560;\n}',
      js: '',
    },
  },

  {
    id: 22,
    module: 'CSS',
    title: 'Flexbox Layout',
    type: 'exercise',
    theory: `## Flexbox Layout

### Direction

\`\`\`css
flex-direction: row;          /* default - left to right */
flex-direction: column;       /* top to bottom */
flex-direction: row-reverse;  /* right to left */
\`\`\`

### Wrapping

\`\`\`css
flex-wrap: nowrap;  /* default - stays on one line */
flex-wrap: wrap;    /* wraps to next line when needed */
\`\`\`

### Gap

\`\`\`css
.container {
  display: flex;
  gap: 16px;       /* space between items */
}
\`\`\`

### Flex item sizing

\`\`\`css
.item {
  flex: 1;      /* grow to fill available space equally */
  flex: 0 0 200px; /* fixed 200px, no grow/shrink */
}
\`\`\`

### Alignment shorthand: \`flex\`

\`flex: grow shrink basis\`

\`\`\`css
flex: 1 1 auto; /* default growing behaviour */
\`\`\``,
    exercise: 'Create a .card-grid with display:flex, flex-wrap:wrap, and gap:16px. Each .card should be flex: 1 1 200px.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="card-grid">\n      <div class="card">Card 1</div>\n      <div class="card">Card 2</div>\n      <div class="card">Card 3</div>\n      <div class="card">Card 4</div>\n    </div>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 20px; }\n.card { background: #0078d4; color: white; padding: 24px; border-radius: 8px; }\n\n/* Style .card-grid */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="card-grid">\n      <div class="card">Card 1</div>\n      <div class="card">Card 2</div>\n      <div class="card">Card 3</div>\n      <div class="card">Card 4</div>\n    </div>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 20px; }\n.card { background: #0078d4; color: white; padding: 24px; border-radius: 8px; }\n\n.card-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n\n.card {\n  flex: 1 1 200px;\n}',
      js: '',
    },
  },

  {
    id: 23,
    module: 'CSS',
    title: 'CSS Grid Basics',
    type: 'exercise',
    theory: `## CSS Grid Basics

CSS Grid is a two-dimensional layout system - rows AND columns at once.

### Defining a grid

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 200px 1fr 1fr; /* 3 columns */
  grid-template-rows: auto;
  gap: 16px;
}
\`\`\`

### The \`fr\` unit

\`fr\` = fraction of available space.

\`\`\`css
grid-template-columns: 1fr 2fr; /* second column is twice as wide */
\`\`\`

### Repeat shorthand

\`\`\`css
grid-template-columns: repeat(3, 1fr); /* 3 equal columns */
\`\`\`

### Placing items

\`\`\`css
.item {
  grid-column: 1 / 3;  /* span from line 1 to line 3 */
  grid-row: 1 / 2;
}
\`\`\`

### Auto-fit responsive columns

\`\`\`css
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
\`\`\``,
    exercise: 'Create a .grid with 3 equal columns using repeat(3, 1fr) and gap: 16px. Make the first .item span 2 columns.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="grid">\n      <div class="item featured">Featured</div>\n      <div class="item">Item 2</div>\n      <div class="item">Item 3</div>\n      <div class="item">Item 4</div>\n    </div>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 20px; }\n.item { background: #252526; color: #d4d4d4; padding: 20px; border-radius: 6px; }\n.featured { background: #0078d4; color: white; }\n\n/* Define .grid */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="grid">\n      <div class="item featured">Featured</div>\n      <div class="item">Item 2</div>\n      <div class="item">Item 3</div>\n      <div class="item">Item 4</div>\n    </div>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 20px; }\n.item { background: #252526; color: #d4d4d4; padding: 20px; border-radius: 6px; }\n.featured { background: #0078d4; color: white; }\n\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}\n\n.featured {\n  grid-column: 1 / 3;\n}',
      js: '',
    },
  },

  {
    id: 24,
    module: 'CSS',
    title: 'Positioning',
    type: 'exercise',
    theory: `## Positioning

The \`position\` property controls how an element is placed.

### Values

\`\`\`css
position: static;    /* default - normal flow */
position: relative;  /* offset from its normal position */
position: absolute;  /* removed from flow, positioned to nearest
                        positioned ancestor */
position: fixed;     /* relative to viewport, stays on scroll */
position: sticky;    /* relative until scroll threshold, then fixed */
\`\`\`

### Offset properties

Used with relative, absolute, fixed, sticky:

\`\`\`css
top: 20px;
right: 0;
bottom: 0;
left: 50%;
\`\`\`

### z-index

Controls stacking order (higher = on top):

\`\`\`css
.modal { z-index: 1000; }
.overlay { z-index: 999; }
\`\`\`

### Common pattern - absolute inside relative

\`\`\`css
.card { position: relative; }
.badge { position: absolute; top: 8px; right: 8px; }
\`\`\``,
    exercise: 'Create a .card with position:relative. Add a .badge inside it positioned absolute at top-right with a coloured background.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="card">\n      <div class="badge">NEW</div>\n      <h2>Product Title</h2>\n      <p>A great product at a great price.</p>\n    </div>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 40px; }\n.card { background: #f5f5f5; padding: 24px; width: 280px; border-radius: 8px; }\n\n/* Position .badge absolutely inside .card */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="card">\n      <div class="badge">NEW</div>\n      <h2>Product Title</h2>\n      <p>A great product at a great price.</p>\n    </div>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 40px; }\n.card { background: #f5f5f5; padding: 24px; width: 280px; border-radius: 8px; position: relative; }\n\n.badge {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  background: #e94560;\n  color: white;\n  font-size: 11px;\n  font-weight: bold;\n  padding: 4px 8px;\n  border-radius: 4px;\n}',
      js: '',
    },
  },

  {
    id: 25,
    module: 'CSS',
    title: 'Pseudo-classes',
    type: 'exercise',
    theory: `## Pseudo-classes

Pseudo-classes style elements based on their **state** or **position**.

### Interaction states

\`\`\`css
a:hover  { color: red; }    /* mouse over */
a:focus  { outline: 2px solid blue; } /* keyboard focus */
a:active { opacity: 0.7; }  /* being clicked */
input:disabled { opacity: 0.4; }
input:checked { accent-color: green; }
\`\`\`

### Structural pseudo-classes

\`\`\`css
li:first-child  { font-weight: bold; }
li:last-child   { border-bottom: none; }
li:nth-child(2) { color: red; }
li:nth-child(odd) { background: #f5f5f5; }
li:nth-child(even) { background: #e0e0e0; }
\`\`\`

### :not()

\`\`\`css
p:not(.intro) { font-size: 14px; }
\`\`\`

### Transition on hover

\`\`\`css
button {
  background: blue;
  transition: background 0.2s;
}
button:hover { background: darkblue; }
\`\`\``,
    exercise: 'Style a button with a hover effect. Use nth-child(odd) to stripe a list. Add :focus styling to an input.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <button>Hover Me</button>\n    <ul>\n      <li>Item 1</li>\n      <li>Item 2</li>\n      <li>Item 3</li>\n      <li>Item 4</li>\n    </ul>\n    <input type="text" placeholder="Focus me">\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 20px; }\nul { list-style: none; padding: 0; width: 200px; }\nli { padding: 8px 12px; }\n\n/* Add hover, nth-child, and focus styles */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <button>Hover Me</button>\n    <ul>\n      <li>Item 1</li>\n      <li>Item 2</li>\n      <li>Item 3</li>\n      <li>Item 4</li>\n    </ul>\n    <input type="text" placeholder="Focus me">\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 20px; }\nul { list-style: none; padding: 0; width: 200px; }\nli { padding: 8px 12px; }\n\nbutton {\n  background: #0078d4;\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 4px;\n  cursor: pointer;\n  transition: background 0.2s;\n  margin-bottom: 16px;\n}\nbutton:hover { background: #005a9e; }\n\nli:nth-child(odd) { background: #f0f0f0; }\nli:nth-child(even) { background: #e0e0e0; }\n\ninput {\n  display: block;\n  margin-top: 16px;\n  padding: 8px;\n  border: 2px solid #ccc;\n  border-radius: 4px;\n  outline: none;\n  transition: border-color 0.2s;\n}\ninput:focus { border-color: #0078d4; }',
      js: '',
    },
  },

  {
    id: 26,
    module: 'CSS',
    title: 'Transitions & Animations',
    type: 'exercise',
    theory: `## Transitions & Animations

### Transitions

Smoothly animate a change from one state to another:

\`\`\`css
.button {
  background: blue;
  transition: background 0.3s ease, transform 0.2s;
}
.button:hover {
  background: darkblue;
  transform: scale(1.05);
}
\`\`\`

Syntax: \`transition: property duration timing-function delay\`

Common timing functions: \`ease\`, \`linear\`, \`ease-in\`, \`ease-out\`

### Keyframe animations

\`\`\`css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.box {
  animation: fadeIn 0.5s ease forwards;
}
\`\`\`

\`animation\` shorthand: \`name duration timing fill-mode\`

### Looping

\`\`\`css
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.1); }
}
.badge { animation: pulse 1.5s ease infinite; }
\`\`\``,
    exercise: 'Create a .box that fades in on load using @keyframes. Add a button that scales up on hover using transition.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="box">I fade in!</div>\n    <button class="btn">Hover me</button>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 40px; }\n.box { background: #0078d4; color: white; padding: 24px; border-radius: 8px; width: 200px; margin-bottom: 20px; }\n.btn { padding: 12px 24px; background: #e94560; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 16px; }\n\n/* Add @keyframes and transition */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div class="box">I fade in!</div>\n    <button class="btn">Hover me</button>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 40px; }\n.box { background: #0078d4; color: white; padding: 24px; border-radius: 8px; width: 200px; margin-bottom: 20px; }\n.btn { padding: 12px 24px; background: #e94560; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 16px; }\n\n@keyframes fadeIn {\n  from { opacity: 0; transform: translateY(16px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n\n.box {\n  animation: fadeIn 0.6s ease forwards;\n}\n\n.btn {\n  transition: transform 0.2s ease, box-shadow 0.2s;\n}\n.btn:hover {\n  transform: scale(1.08);\n  box-shadow: 0 4px 16px rgba(233, 69, 96, 0.4);\n}',
      js: '',
    },
  },

  {
    id: 27,
    module: 'CSS',
    title: 'CSS Review Exercise',
    type: 'exercise',
    theory: `## CSS Review Exercise

Style the restaurant page from Chapter 14.

### Requirements

- Dark theme: body background \`#121212\`, text \`#e0e0e0\`
- \`<header>\` with a gradient background and white text
- \`<nav>\` links styled as pill buttons (inline-block, padding, border-radius)
- \`<main>\` sections with card-like styling (background, padding, border-radius, box-shadow)
- Table with alternating row colours using \`nth-child\`
- Reservation form inputs with focus styling
- Footer with centred, muted text
- Hover effects on nav links and the submit button

### Approach

Write your CSS in the CSS tab. Use classes and semantic selectors to keep it organised. Aim for a cohesive look across all sections.`,
    exercise: 'Style the restaurant page: dark theme, styled header, pill nav links, card sections, striped table, and hover effects.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset="UTF-8">\n    <title>La Bella Restaurant</title>\n  </head>\n  <body>\n    <header>\n      <h1>La Bella Restaurant</h1>\n      <nav>\n        <a href="#menu">Menu</a>\n        <a href="#hours">Hours</a>\n        <a href="#reserve">Reserve</a>\n      </nav>\n    </header>\n    <main>\n      <section>\n        <h2>Welcome</h2>\n        <p>Experience the finest Italian cuisine in the heart of the city.</p>\n      </section>\n      <article id="menu">\n        <h2>Our Menu</h2>\n        <table>\n          <thead><tr><th>Dish</th><th>Description</th><th>Price</th></tr></thead>\n          <tbody>\n            <tr><td>Margherita Pizza</td><td>Tomato, mozzarella, basil</td><td>$14</td></tr>\n            <tr><td>Fettuccine Alfredo</td><td>Cream, parmesan</td><td>$16</td></tr>\n            <tr><td>Tiramisu</td><td>Classic Italian dessert</td><td>$8</td></tr>\n          </tbody>\n        </table>\n      </article>\n      <section id="reserve">\n        <h2>Reservation</h2>\n        <form>\n          <p><label>Name: <input type="text"></label></p>\n          <p><label>Date: <input type="date"></label></p>\n          <button type="submit">Reserve</button>\n        </form>\n      </section>\n    </main>\n    <footer><p>2025 La Bella Restaurant</p></footer>\n  </body>\n</html>',
      css: '/* Style the restaurant page with a dark theme */\n',
      js: '',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset="UTF-8">\n    <title>La Bella Restaurant</title>\n  </head>\n  <body>\n    <header>\n      <h1>La Bella Restaurant</h1>\n      <nav>\n        <a href="#menu">Menu</a>\n        <a href="#hours">Hours</a>\n        <a href="#reserve">Reserve</a>\n      </nav>\n    </header>\n    <main>\n      <section>\n        <h2>Welcome</h2>\n        <p>Experience the finest Italian cuisine in the heart of the city.</p>\n      </section>\n      <article id="menu">\n        <h2>Our Menu</h2>\n        <table>\n          <thead><tr><th>Dish</th><th>Description</th><th>Price</th></tr></thead>\n          <tbody>\n            <tr><td>Margherita Pizza</td><td>Tomato, mozzarella, basil</td><td>$14</td></tr>\n            <tr><td>Fettuccine Alfredo</td><td>Cream, parmesan</td><td>$16</td></tr>\n            <tr><td>Tiramisu</td><td>Classic Italian dessert</td><td>$8</td></tr>\n          </tbody>\n        </table>\n      </article>\n      <section id="reserve">\n        <h2>Reservation</h2>\n        <form>\n          <p><label>Name: <input type="text"></label></p>\n          <p><label>Date: <input type="date"></label></p>\n          <button type="submit">Reserve</button>\n        </form>\n      </section>\n    </main>\n    <footer><p>2025 La Bella Restaurant</p></footer>\n  </body>\n</html>',
      css: '* { box-sizing: border-box; margin: 0; padding: 0; }\nbody { background: #121212; color: #e0e0e0; font-family: Georgia, serif; }\n\nheader {\n  background: linear-gradient(135deg, #1a0a00, #8b0000);\n  padding: 32px 40px;\n  text-align: center;\n}\nheader h1 { color: #f5c518; font-size: 2.5rem; margin-bottom: 16px; }\n\nnav a {\n  display: inline-block;\n  margin: 0 8px;\n  padding: 8px 20px;\n  background: rgba(255,255,255,0.1);\n  color: white;\n  text-decoration: none;\n  border-radius: 20px;\n  transition: background 0.2s;\n}\nnav a:hover { background: #f5c518; color: #121212; }\n\nmain { max-width: 800px; margin: 40px auto; padding: 0 20px; }\n\nsection, article {\n  background: #1e1e1e;\n  border-radius: 8px;\n  padding: 24px;\n  margin-bottom: 24px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.4);\n}\n\nh2 { color: #f5c518; margin-bottom: 16px; }\n\ntable { width: 100%; border-collapse: collapse; }\nth { background: #8b0000; color: white; padding: 10px; text-align: left; }\ntd { padding: 10px; border-bottom: 1px solid #333; }\ntr:nth-child(even) td { background: #2a2a2a; }\n\ninput {\n  background: #2a2a2a;\n  border: 1px solid #444;\n  color: #e0e0e0;\n  padding: 8px;\n  border-radius: 4px;\n  margin-left: 8px;\n  outline: none;\n}\ninput:focus { border-color: #f5c518; }\n\nbutton {\n  margin-top: 16px;\n  padding: 10px 24px;\n  background: #8b0000;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n  font-size: 15px;\n  transition: background 0.2s;\n}\nbutton:hover { background: #f5c518; color: #121212; }\n\nfooter { text-align: center; padding: 24px; color: #666; }',
      js: '',
    },
  },

  // MODULE 3: JavaScript (chapters 28-40)

  {
    id: 28,
    module: 'JavaScript',
    title: 'Intro to JavaScript',
    type: 'exercise',
    theory: `## Intro to JavaScript

JavaScript makes pages **interactive** - it can respond to clicks, update content, fetch data, and much more.

### Where does JS live?

**Inline** (avoid):
\`\`\`html
<button onclick="alert('hi')">Click</button>
\`\`\`

**Internal** - in a \`<script>\` tag:
\`\`\`html
<script>
  console.log('Hello!');
</script>
\`\`\`

**External** - best practice:
\`\`\`html
<script src="app.js" defer></script>
\`\`\`

### console.log

Your best friend while learning. Prints values to the browser console (F12 > Console).

\`\`\`js
console.log('Hello, World!');
console.log(42);
console.log(2 + 2);
\`\`\`

### Comments

\`\`\`js
// Single line comment

/* Multi-line
   comment */
\`\`\`

In this editor, write JS in the JS tab. Click Run to execute. Output appears in the Console panel below the preview.`,
    exercise: 'In the JS tab, write three console.log statements: your name, your age, and the result of 7 * 6.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Open the Console panel below to see output!</h1>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 40px; }',
      js: '// Write your three console.log statements here\n',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Open the Console panel below to see output!</h1>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 40px; }',
      js: 'console.log("Alice");\nconsole.log(25);\nconsole.log(7 * 6);',
    },
  },

  {
    id: 29,
    module: 'JavaScript',
    title: 'Variables & Data Types',
    type: 'exercise',
    theory: `## Variables & Data Types

Variables store values. Use \`let\` for values that change, \`const\` for values that stay the same.

\`\`\`js
let score = 0;          // can be reassigned
const MAX = 100;        // cannot be reassigned
\`\`\`

Avoid \`var\` - it has confusing scope rules.

### Data types

\`\`\`js
// String
let name = "Alice";
let greeting = \`Hello, \${name}!\`;  // template literal

// Number
let age = 28;
let price = 9.99;

// Boolean
let isLoggedIn = true;
let hasPaid = false;

// Null (intentional empty value)
let result = null;

// Undefined (declared but not assigned)
let x;
console.log(x); // undefined

// Array
let fruits = ["apple", "banana", "cherry"];

// Object
let user = { name: "Bob", age: 30 };
\`\`\`

### typeof

\`\`\`js
typeof "hello"  // "string"
typeof 42       // "number"
typeof true     // "boolean"
\`\`\``,
    exercise: 'Declare: a const for your name, a let for your score (start at 0), a boolean for isWinning, and log all three with typeof.',
    starterCode: {
      html: '<h1>Variables</h1>',
      css: '',
      js: '// Declare your variables and log them\n',
    },
    solution: {
      html: '<h1>Variables</h1>',
      css: '',
      js: 'const name = "Alice";\nlet score = 0;\nlet isWinning = false;\n\nconsole.log(name, typeof name);\nconsole.log(score, typeof score);\nconsole.log(isWinning, typeof isWinning);',
    },
  },

  {
    id: 30,
    module: 'JavaScript',
    title: 'Operators & Expressions',
    type: 'exercise',
    theory: `## Operators & Expressions

### Arithmetic

\`\`\`js
5 + 3   // 8
10 - 4  // 6
3 * 7   // 21
15 / 4  // 3.75
15 % 4  // 3 (remainder / modulo)
2 ** 10 // 1024 (exponent)
\`\`\`

### Comparison (returns boolean)

\`\`\`js
5 === 5   // true  (strict equal - same value AND type)
5 !== 3   // true  (not equal)
5 > 3     // true
5 <= 5    // true
"5" == 5  // true  (loose - avoid this)
"5" === 5 // false (strict)
\`\`\`

Always use \`===\` and \`!==\` - they avoid type coercion bugs.

### Logical

\`\`\`js
true && false  // false (AND - both must be true)
true || false  // true  (OR - at least one must be true)
!true          // false (NOT)
\`\`\`

### String operators

\`\`\`js
"Hello" + " " + "World"  // "Hello World" (concatenation)
\`\`\``,
    exercise: 'Log: the remainder of 17 divided by 5, whether 8 is greater than 3 AND less than 10, and a greeting string using + concatenation.',
    starterCode: {
      html: '<h1>Operators</h1>',
      css: '',
      js: '// Try different operators\n',
    },
    solution: {
      html: '<h1>Operators</h1>',
      css: '',
      js: 'console.log(17 % 5);\nconsole.log(8 > 3 && 8 < 10);\n\nconst firstName = "John";\nconst lastName = "Doe";\nconsole.log("Hello, " + firstName + " " + lastName + "!");',
    },
  },

  {
    id: 31,
    module: 'JavaScript',
    title: 'Conditionals',
    type: 'exercise',
    theory: `## Conditionals

Conditionals run different code depending on whether a condition is true or false.

### if / else if / else

\`\`\`js
const score = 85;

if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else if (score >= 70) {
  console.log("C");
} else {
  console.log("F");
}
\`\`\`

### Ternary operator

A one-line shorthand for simple if/else:

\`\`\`js
const age = 20;
const status = age >= 18 ? "adult" : "minor";
console.log(status); // "adult"
\`\`\`

### switch

\`\`\`js
const day = "Monday";
switch (day) {
  case "Monday":
    console.log("Start of the week");
    break;
  case "Friday":
    console.log("Almost weekend!");
    break;
  default:
    console.log("Midweek");
}
\`\`\``,
    exercise: 'Write an if/else if/else that logs a grade (A/B/C/F) based on a score variable. Then use a ternary to log "pass" or "fail" for the same score.',
    starterCode: {
      html: '<h1>Conditionals</h1>',
      css: '',
      js: 'const score = 73;\n\n// Write your if/else if/else here\n\n// Write your ternary here\n',
    },
    solution: {
      html: '<h1>Conditionals</h1>',
      css: '',
      js: 'const score = 73;\n\nif (score >= 90) {\n  console.log("Grade: A");\n} else if (score >= 80) {\n  console.log("Grade: B");\n} else if (score >= 70) {\n  console.log("Grade: C");\n} else {\n  console.log("Grade: F");\n}\n\nconst result = score >= 60 ? "pass" : "fail";\nconsole.log("Result:", result);',
    },
  },

  {
    id: 32,
    module: 'JavaScript',
    title: 'Functions',
    type: 'exercise',
    theory: `## Functions

Functions are reusable blocks of code. Define once, call many times.

### Function declaration

\`\`\`js
function greet(name) {
  return "Hello, " + name + "!";
}

console.log(greet("Alice")); // "Hello, Alice!"
\`\`\`

### Arrow functions

A shorter syntax for function expressions:

\`\`\`js
const greet = (name) => "Hello, " + name + "!";

// Multi-line arrow function needs braces and return
const add = (a, b) => {
  const result = a + b;
  return result;
};
\`\`\`

### Default parameters

\`\`\`js
function greet(name = "stranger") {
  return "Hello, " + name + "!";
}
greet();        // "Hello, stranger!"
greet("Bob");   // "Hello, Bob!"
\`\`\`

### Return values

A function without a \`return\` statement returns \`undefined\`. Once \`return\` executes, the function stops.`,
    exercise: 'Write a function called "multiply" that takes two numbers and returns their product. Write an arrow function called "isEven" that returns true if a number is even. Log a call to each.',
    starterCode: {
      html: '<h1>Functions</h1>',
      css: '',
      js: '// Write multiply and isEven here\n',
    },
    solution: {
      html: '<h1>Functions</h1>',
      css: '',
      js: 'function multiply(a, b) {\n  return a * b;\n}\n\nconst isEven = (n) => n % 2 === 0;\n\nconsole.log(multiply(6, 7));\nconsole.log(isEven(4));\nconsole.log(isEven(7));',
    },
  },

  {
    id: 33,
    module: 'JavaScript',
    title: 'Arrays',
    type: 'exercise',
    theory: `## Arrays

Arrays store ordered lists of values.

\`\`\`js
const fruits = ["apple", "banana", "cherry"];
\`\`\`

### Accessing elements (zero-indexed)

\`\`\`js
fruits[0]  // "apple"
fruits[2]  // "cherry"
fruits[fruits.length - 1]  // last item
\`\`\`

### Common methods

\`\`\`js
fruits.push("date");     // add to end
fruits.pop();            // remove from end
fruits.unshift("avocado"); // add to start
fruits.shift();          // remove from start

fruits.length            // number of items

fruits.includes("banana") // true

fruits.indexOf("cherry") // 2

fruits.join(", ")        // "apple, banana, cherry"
\`\`\`

### slice and splice

\`\`\`js
fruits.slice(1, 3)   // ["banana", "cherry"] - does not mutate
fruits.splice(1, 1)  // removes 1 item at index 1 - mutates!
\`\`\``,
    exercise: 'Create an array of 4 colours. Push a 5th colour. Remove the first one with shift(). Log the array and its length.',
    starterCode: {
      html: '<h1>Arrays</h1>',
      css: '',
      js: '// Create and manipulate your colours array\n',
    },
    solution: {
      html: '<h1>Arrays</h1>',
      css: '',
      js: 'const colours = ["red", "green", "blue", "yellow"];\n\ncolours.push("purple");\ncolours.shift();\n\nconsole.log(colours);\nconsole.log("Length:", colours.length);',
    },
  },

  {
    id: 34,
    module: 'JavaScript',
    title: 'Loops',
    type: 'exercise',
    theory: `## Loops

Loops repeat code for each item or until a condition is false.

### for loop

\`\`\`js
for (let i = 0; i < 5; i++) {
  console.log(i); // 0 1 2 3 4
}
\`\`\`

### while loop

\`\`\`js
let count = 0;
while (count < 3) {
  console.log(count);
  count++;
}
\`\`\`

### for...of (best for arrays)

\`\`\`js
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(fruit);
}
\`\`\`

### forEach

\`\`\`js
fruits.forEach((fruit, index) => {
  console.log(index, fruit);
});
\`\`\`

### map (returns a new array)

\`\`\`js
const prices = [10, 20, 30];
const discounted = prices.map(p => p * 0.9);
// [9, 18, 27]
\`\`\``,
    exercise: 'Use a for loop to log numbers 1-10. Use forEach to log each item in an array of 3 animals. Use map to double an array of numbers.',
    starterCode: {
      html: '<h1>Loops</h1>',
      css: '',
      js: '// for loop: 1 to 10\n\n// forEach: animals\nconst animals = ["cat", "dog", "bird"];\n\n// map: double numbers\nconst numbers = [3, 6, 9];\n',
    },
    solution: {
      html: '<h1>Loops</h1>',
      css: '',
      js: 'for (let i = 1; i <= 10; i++) {\n  console.log(i);\n}\n\nconst animals = ["cat", "dog", "bird"];\nanimals.forEach(animal => console.log(animal));\n\nconst numbers = [3, 6, 9];\nconst doubled = numbers.map(n => n * 2);\nconsole.log(doubled);',
    },
  },

  {
    id: 35,
    module: 'JavaScript',
    title: 'Objects',
    type: 'exercise',
    theory: `## Objects

Objects store data as **key-value pairs** - like a record or dictionary.

\`\`\`js
const user = {
  name: "Alice",
  age: 28,
  isAdmin: false,
};
\`\`\`

### Accessing values

\`\`\`js
user.name      // "Alice"  (dot notation)
user["name"]   // "Alice"  (bracket notation)
\`\`\`

### Adding and updating

\`\`\`js
user.email = "alice@example.com"; // add new property
user.age = 29;                    // update existing
\`\`\`

### Methods (functions in objects)

\`\`\`js
const user = {
  name: "Alice",
  greet() {
    return "Hi, I am " + this.name;
  }
};
user.greet(); // "Hi, I am Alice"
\`\`\`

### Iterating with for...in

\`\`\`js
for (const key in user) {
  console.log(key, user[key]);
}
\`\`\`

### Object.keys / values / entries

\`\`\`js
Object.keys(user)    // ["name", "age", "isAdmin"]
Object.values(user)  // ["Alice", 28, false]
\`\`\``,
    exercise: 'Create a "book" object with title, author, year, and a method called "describe" that returns a sentence about the book. Log the method call.',
    starterCode: {
      html: '<h1>Objects</h1>',
      css: '',
      js: '// Create your book object\n',
    },
    solution: {
      html: '<h1>Objects</h1>',
      css: '',
      js: 'const book = {\n  title: "The Pragmatic Programmer",\n  author: "Andrew Hunt",\n  year: 1999,\n  describe() {\n    return this.title + " by " + this.author + " (" + this.year + ")";\n  }\n};\n\nconsole.log(book.describe());\nconsole.log(Object.keys(book));',
    },
  },

  {
    id: 36,
    module: 'JavaScript',
    title: 'DOM Selection',
    type: 'exercise',
    theory: `## DOM Selection

The **DOM** (Document Object Model) is JavaScript's representation of the HTML page. You can select and modify elements using JS.

### Selecting elements

\`\`\`js
// By id - returns one element
const title = document.getElementById("title");

// By CSS selector - returns first match
const btn = document.querySelector(".btn");
const header = document.querySelector("h1");

// By CSS selector - returns all matches (NodeList)
const items = document.querySelectorAll("li");
const cards = document.querySelectorAll(".card");
\`\`\`

### Iterating a NodeList

\`\`\`js
items.forEach(item => {
  console.log(item.textContent);
});
\`\`\`

### Checking if element exists

\`\`\`js
const el = document.querySelector("#maybe");
if (el) {
  // safe to use el
}
\`\`\``,
    exercise: 'Use getElementById to get the h1, querySelector to get the first .item, and querySelectorAll to get all li elements. Log the text content of each.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1 id="page-title">DOM Selection</h1>\n    <ul>\n      <li class="item">First</li>\n      <li class="item">Second</li>\n      <li class="item">Third</li>\n    </ul>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 20px; }',
      js: '// Select elements and log their text\n',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1 id="page-title">DOM Selection</h1>\n    <ul>\n      <li class="item">First</li>\n      <li class="item">Second</li>\n      <li class="item">Third</li>\n    </ul>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 20px; }',
      js: 'const title = document.getElementById("page-title");\nconsole.log(title.textContent);\n\nconst firstItem = document.querySelector(".item");\nconsole.log(firstItem.textContent);\n\nconst allItems = document.querySelectorAll("li");\nallItems.forEach(item => console.log(item.textContent));',
    },
  },

  {
    id: 37,
    module: 'JavaScript',
    title: 'DOM Manipulation',
    type: 'exercise',
    theory: `## DOM Manipulation

Once you have selected an element, you can change it.

### Content

\`\`\`js
el.textContent = "New text";   // plain text (safe)
el.innerHTML = "<b>Bold</b>";  // parsed as HTML (use carefully)
\`\`\`

### Styles

\`\`\`js
el.style.color = "red";
el.style.fontSize = "24px";
el.style.display = "none";
\`\`\`

### Classes

\`\`\`js
el.classList.add("active");
el.classList.remove("active");
el.classList.toggle("active");   // add if absent, remove if present
el.classList.contains("active"); // true or false
\`\`\`

### Attributes

\`\`\`js
el.getAttribute("href");
el.setAttribute("href", "https://example.com");
\`\`\`

### Creating and inserting elements

\`\`\`js
const newDiv = document.createElement("div");
newDiv.textContent = "I was created by JS!";
document.body.appendChild(newDiv);
\`\`\``,
    exercise: 'Select the h1 and change its text and colour. Select the button and toggle a class on the box when it is clicked.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1 id="title">Original Title</h1>\n    <div id="box" style="width:100px;height:100px;background:blue;"></div>\n    <button id="btn">Toggle</button>\n  </body>\n</html>',
      css: '.highlighted { background: orange !important; border-radius: 50%; }',
      js: '// Change h1 text and color\n// Toggle .highlighted on #box when #btn is clicked\n',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1 id="title">Original Title</h1>\n    <div id="box" style="width:100px;height:100px;background:blue;margin:16px 0;"></div>\n    <button id="btn">Toggle</button>\n  </body>\n</html>',
      css: '.highlighted { background: orange !important; border-radius: 50%; transition: all 0.3s; }',
      js: 'const title = document.getElementById("title");\ntitle.textContent = "Changed by JavaScript!";\ntitle.style.color = "#e94560";\n\nconst box = document.getElementById("box");\nconst btn = document.getElementById("btn");\n\nbtn.addEventListener("click", () => {\n  box.classList.toggle("highlighted");\n});',
    },
  },

  {
    id: 38,
    module: 'JavaScript',
    title: 'Events',
    type: 'exercise',
    theory: `## Events

Events let you respond to user interactions.

### addEventListener

\`\`\`js
const btn = document.querySelector("button");

btn.addEventListener("click", function(event) {
  console.log("Clicked!", event);
});
\`\`\`

The second argument is the **event handler** - a function that runs when the event fires.

### Common events

\`\`\`js
element.addEventListener("click", handler);
element.addEventListener("mouseover", handler);
element.addEventListener("mouseout", handler);
input.addEventListener("input", handler);    // every keystroke
input.addEventListener("change", handler);   // on blur/enter
form.addEventListener("submit", handler);
\`\`\`

### The event object

\`\`\`js
input.addEventListener("input", (e) => {
  console.log(e.target.value); // current input value
});

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the form from reloading the page
});
\`\`\`

### Removing listeners

\`\`\`js
btn.removeEventListener("click", handler);
\`\`\``,
    exercise: 'Add a click listener to the button that changes the paragraph text. Add an input listener that shows the typed text live in the preview div.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <p id="message">Click the button to change me.</p>\n    <button id="btn">Change Text</button>\n    <hr>\n    <input id="nameInput" placeholder="Type your name...">\n    <p>Hello, <span id="preview">...</span>!</p>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 20px; }\nbutton { margin: 8px 0; padding: 8px 16px; }',
      js: '// Add your event listeners here\n',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <p id="message">Click the button to change me.</p>\n    <button id="btn">Change Text</button>\n    <hr>\n    <input id="nameInput" placeholder="Type your name...">\n    <p>Hello, <span id="preview">...</span>!</p>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; padding: 20px; }\nbutton { margin: 8px 0; padding: 8px 16px; }',
      js: 'const btn = document.getElementById("btn");\nconst message = document.getElementById("message");\n\nbtn.addEventListener("click", () => {\n  message.textContent = "Text changed by a click event!";\n  message.style.color = "#0078d4";\n});\n\nconst nameInput = document.getElementById("nameInput");\nconst preview = document.getElementById("preview");\n\nnameInput.addEventListener("input", (e) => {\n  preview.textContent = e.target.value || "...";\n});',
    },
  },

  {
    id: 39,
    module: 'JavaScript',
    title: 'Mini Project: Counter',
    type: 'exercise',
    theory: `## Mini Project: Counter

Put it all together. Build a click counter with DOM, events, and state.

### What to build

- A display showing the current count (starts at 0)
- Three buttons: **Increment (+1)**, **Decrement (-1)**, **Reset**
- The count should not go below 0 (show "0" minimum)
- The display colour changes: green when positive, grey at zero

### Concepts used

- Variables to store state (\`let count\`)
- DOM selection and manipulation
- Event listeners
- Conditionals for colour logic
- Functions to keep code DRY

### Suggested structure

\`\`\`js
let count = 0;

function updateDisplay() {
  countEl.textContent = count;
  countEl.style.color = count > 0 ? "green" : "grey";
}

incrementBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});
\`\`\``,
    exercise: 'Build the counter: display + 3 buttons (increment, decrement, reset). Count cannot go below 0. Change display colour based on count.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Counter</h1>\n    <div id="count">0</div>\n    <div class="controls">\n      <button id="dec">- Decrement</button>\n      <button id="reset">Reset</button>\n      <button id="inc">+ Increment</button>\n    </div>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; text-align: center; padding: 40px; }\n#count { font-size: 80px; font-weight: bold; margin: 20px; color: grey; }\n.controls { display: flex; gap: 12px; justify-content: center; }\nbutton { padding: 12px 24px; font-size: 16px; border: none; border-radius: 6px; cursor: pointer; }\n#inc { background: #4ec9b0; color: white; }\n#dec { background: #f44747; color: white; }\n#reset { background: #555; color: white; }',
      js: 'let count = 0;\n\n// Select elements and wire up the buttons\n',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Counter</h1>\n    <div id="count">0</div>\n    <div class="controls">\n      <button id="dec">- Decrement</button>\n      <button id="reset">Reset</button>\n      <button id="inc">+ Increment</button>\n    </div>\n  </body>\n</html>',
      css: 'body { font-family: sans-serif; text-align: center; padding: 40px; }\n#count { font-size: 80px; font-weight: bold; margin: 20px; color: grey; }\n.controls { display: flex; gap: 12px; justify-content: center; }\nbutton { padding: 12px 24px; font-size: 16px; border: none; border-radius: 6px; cursor: pointer; }\n#inc { background: #4ec9b0; color: white; }\n#dec { background: #f44747; color: white; }\n#reset { background: #555; color: white; }',
      js: 'let count = 0;\nconst countEl = document.getElementById("count");\n\nfunction updateDisplay() {\n  countEl.textContent = count;\n  countEl.style.color = count > 0 ? "#4ec9b0" : "grey";\n}\n\ndocument.getElementById("inc").addEventListener("click", () => {\n  count++;\n  updateDisplay();\n});\n\ndocument.getElementById("dec").addEventListener("click", () => {\n  if (count > 0) count--;\n  updateDisplay();\n});\n\ndocument.getElementById("reset").addEventListener("click", () => {\n  count = 0;\n  updateDisplay();\n});',
    },
  },

  {
    id: 40,
    module: 'JavaScript',
    title: 'Mini Project: Color Changer',
    type: 'exercise',
    theory: `## Mini Project: Color Changer

Your final project. Build an interactive background colour changer.

### What to build

- A page with a large coloured background area
- Five colour buttons (each button has its own colour)
- Clicking a button changes the background to that colour with a **smooth CSS transition**
- A "Random" button generates and applies a random hex colour
- The current hex code is displayed as text

### Key techniques

- CSS transition on background-color
- Generating random colours in JS
- Updating text content dynamically
- Using data-* attributes on buttons to store their colour value

\`\`\`js
// Random hex colour generator
function randomHex() {
  return "#" + Math.floor(Math.random() * 0xFFFFFF)
    .toString(16)
    .padStart(6, "0");
}
\`\`\`

### Milestone

When you complete this chapter, you have learned the full foundational stack: **HTML structure + CSS style + JavaScript interactivity**. You are ready to build real web projects!`,
    exercise: 'Build the colour changer: 5 colour buttons + a Random button. Clicking changes the background with a transition. Show the hex code.',
    starterCode: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div id="display">\n      <p id="hex-code">#ffffff</p>\n    </div>\n    <div id="controls">\n      <button data-color="#e94560">Red</button>\n      <button data-color="#0078d4">Blue</button>\n      <button data-color="#4ec9b0">Teal</button>\n      <button data-color="#dcdcaa">Yellow</button>\n      <button data-color="#1e1e1e">Dark</button>\n      <button id="random">Random</button>\n    </div>\n  </body>\n</html>',
      css: '* { box-sizing: border-box; margin: 0; }\nbody { font-family: sans-serif; display: flex; flex-direction: column; height: 100vh; }\n#display {\n  flex: 1;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.5s ease;\n}\n#hex-code { font-size: 32px; font-weight: bold; color: rgba(0,0,0,0.4); font-family: monospace; }\n#controls { display: flex; gap: 8px; padding: 16px; justify-content: center; background: #1e1e1e; }\nbutton { padding: 10px 18px; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: bold; color: white; transition: transform 0.1s; }\nbutton:hover { transform: scale(1.08); }\n#random { background: #555; }',
      js: '// Wire up colour buttons and random button\n',
    },
    solution: {
      html: '<!DOCTYPE html>\n<html>\n  <body>\n    <div id="display">\n      <p id="hex-code">#ffffff</p>\n    </div>\n    <div id="controls">\n      <button data-color="#e94560">Red</button>\n      <button data-color="#0078d4">Blue</button>\n      <button data-color="#4ec9b0">Teal</button>\n      <button data-color="#dcdcaa">Yellow</button>\n      <button data-color="#1e1e1e">Dark</button>\n      <button id="random">Random</button>\n    </div>\n  </body>\n</html>',
      css: '* { box-sizing: border-box; margin: 0; }\nbody { font-family: sans-serif; display: flex; flex-direction: column; height: 100vh; }\n#display {\n  flex: 1;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.5s ease;\n}\n#hex-code { font-size: 32px; font-weight: bold; color: rgba(0,0,0,0.4); font-family: monospace; }\n#controls { display: flex; gap: 8px; padding: 16px; justify-content: center; background: #1e1e1e; }\nbutton { padding: 10px 18px; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: bold; color: white; transition: transform 0.1s; }\nbutton:hover { transform: scale(1.08); }\n#random { background: #555; }',
      js: 'const display = document.getElementById("display");\nconst hexCode = document.getElementById("hex-code");\n\nfunction setColor(color) {\n  display.style.background = color;\n  hexCode.textContent = color;\n  hexCode.style.color = color === "#1e1e1e" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)";\n}\n\ndocument.querySelectorAll("[data-color]").forEach(btn => {\n  btn.style.background = btn.dataset.color;\n  btn.addEventListener("click", () => setColor(btn.dataset.color));\n});\n\ndocument.getElementById("random").addEventListener("click", () => {\n  const hex = "#" + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, "0");\n  setColor(hex);\n});',
    },
  },
];
