// LearnPixel article data and shared helpers.
// The exported articles keep the public site fast, portable, and Netlify-ready.
(function () {
  "use strict";

  const config = {
    siteName: "LearnPixel",
    siteUrl: "https://learnpixel.netlify.app",
    contactEmail: "siyalshoaib562@gmail.com",
    supabaseUrl: "https://ckqomrcqxqchbgnuxwzf.supabase.co",
    supabaseKey: "sb_publishable_QUikNzmRUZ9LqsqTNyQORg_3NnypOIi"
  };

  const fallbackArticles = [{"id":19,"title":"What Is DPI?","tool":"Illustrator","image":"https://images.unsplash.com/photo-1693031630369-bd429a57f115?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJpbnRpbmd8ZW58MHx8MHx8fDA%3D","content":"If you've ever printed a photo or designed something for print, you've probably seen the term DPI. It is an important concept that affects the quality of printed images.\n\nWhat Is DPI?\n\nDPI (Dots Per Inch) measures how many tiny ink dots a printer places within one inch of paper.\n\nA higher DPI means more dots are printed in the same space, resulting in sharper and more detailed prints.\n\nWhy Is DPI Important?\n\nDPI determines the quality of printed materials such as:\n\nPhotos\nPosters\nFlyers\nBusiness cards\nBrochures\n\nThe higher the DPI, the smoother and clearer the printed image will appear.\n\nDPI vs. PPI\n\nThese terms are often confused, but they are different.\n\nDPI (Dots Per Inch) is used for printing.\nPPI (Pixels Per Inch) is used for digital screens.\n\nFor example, a photo on your computer is measured in PPI. When you print it, the printer uses DPI to reproduce the image on paper.\n\nWhat DPI Should You Use?\n\nHere are some common DPI values:\n\n72 DPI: Low-quality prints (mainly for web images)\n150 DPI: Draft or large posters viewed from a distance\n300 DPI: Standard quality for photos and professional printing\n600 DPI or higher: High-detail printing for magazines and fine artwork\nConclusion\n\nDPI, or Dots Per Inch, measures the quality of printed images. A higher DPI produces sharper and more detailed prints. Understanding DPI helps you prepare designs that look professional when printed.","created_at":"2026-07-03T11:53:05.68394+00:00"}, 
 {"id":18,"title":"What Is PPI? Understanding Pixels Per Inch (PPI) for Beginners","tool":"Photoshop","image":"https://images.unsplash.com/flagged/photo-1566850533054-f79b7940f2eb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D","content":"What is PPI?\n\nWhen shopping for a monitor, smartphone, or tablet, you may come across the term PPI. It is an important factor that affects how sharp and clear a screen looks.\n\nWhat Is PPI?\n\nPPI (Pixels Per Inch) is the number of pixels packed into one inch of a display.\n\nA higher PPI means more pixels fit into the same space, making images, text, and icons appear sharper.\n\nWhy Is PPI Important?\n\nPPI determines the sharpness of a display. A screen with a higher PPI will usually look clearer than one with a lower PPI, even if both have the same resolution.\n\nFor example, a 6-inch phone with a 1080p display looks much sharper than a 24-inch monitor with the same resolution because its pixels are packed more closely together.\n\nPPI vs. Resolution\n\nThese two terms are often confused.\n\nResolution is the total number of pixels on a screen.\nPPI tells you how tightly those pixels are packed.\n\nTwo displays can have the same resolution but different PPI values.\n\nTypical PPI Values\n100–150 PPI: Basic desktop monitors\n150–250 PPI: High-quality laptops\n300+ PPI: Most modern smartphones and premium tablets\nDoes Higher PPI Always Mean Better?\n\nGenerally, yes. A higher PPI produces sharper images and smoother text. However, after a certain point, the human eye may not easily notice the difference during normal use.\n\nConclusion\n\nPPI, or Pixels Per Inch, measures the pixel density of a display. The higher the PPI, the sharper and clearer the screen appears. Understanding PPI helps you compare displays and choose the right device for your needs, whether you're designing graphics, editing photos, or simply enjoying high-quality visuals.","created_at":"2026-07-03T11:48:59.932256+00:00"}, 
 {"id":17,"title":"What Is Resolution?","tool":"Illustrator","image":"https://plus.unsplash.com/premium_photo-1722859269438-dcacf0c6f26a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVzb2x1dGlvbnxlbnwwfHwwfHx8MA%3D%3D","content":"Have you ever seen terms like 720p, 1080p, or 4K when buying a TV, monitor, or smartphone? These all refer to resolution, which determines how clear and detailed an image appears.\n\nWhat Is Resolution?\n\nResolution is the number of pixels that make up an image or display. It is usually written as width × height.\n\nFor example:\n\n1280 × 720 (HD)\n1920 × 1080 (Full HD)\n3840 × 2160 (4K)\n\nThe higher the resolution, the more pixels there are, resulting in a sharper and more detailed image.\n\nResolution vs. Pixels\n\nA pixel is a tiny square of color.\n\nResolution is the total number of pixels arranged across an image or screen.\n\nThink of it like this:\n\nPixel = one LEGO brick\nResolution = the complete LEGO model\nWhy Does Resolution Matter?\n\nResolution affects how clear text, images, and videos look. Higher resolutions provide:\n\nSharper images\nBetter video quality\nClearer text\nMore detail\n\nThis is especially important for graphic designers, photographers, and web designers.\n\nCommon Resolutions\nResolution\tName\n1280 × 720\tHD\n1920 × 1080\tFull HD\n2560 × 1440\tQHD\n3840 × 2160\t4K UHD\nDoes Higher Resolution Always Mean Better?\n\nNot always. While a higher resolution can display more detail, image quality also depends on factors like image compression, color accuracy, and screen quality.\n\nConclusion\n\nResolution is the total number of pixels in an image or display. More pixels usually mean a sharper and more detailed picture, but resolution is only one part of overall image quality. Understanding this concept will help you choose better displays and create better designs.","created_at":"2026-07-03T11:40:04.747687+00:00"}, 
 {"id":16,"title":"What is Pixel?","tool":"Illustrator","image":"https://images.unsplash.com/photo-1763888450540-9b59abff803b?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D","content":"If you've ever used a phone, computer, or TV, you've seen pixels—even if you didn't realize it. Pixels are the tiny building blocks that make up every digital image you see on a screen.\n\nWhat Is a Pixel?\n\nA pixel (short for picture element) is the smallest unit of a digital image or display. Each pixel displays a single color. Millions of these tiny colored squares work together to create photos, videos, text, and graphics.\n\nThink of a mosaic made from thousands of small tiles. Each tile is like a pixel. One tile alone doesn't show much, but together they form a complete picture.\n\nHow Do Pixels Work?\n\nEvery pixel can display a specific color. On most screens, each pixel is made up of three smaller parts:\n\nRed (R)\nGreen (G)\nBlue (B)\n\nThese are called RGB subpixels. By changing the brightness of each one, the screen can create millions of different colors.\n\nFor example:\n\nRed + Green = Yellow\nRed + Blue = Magenta\nGreen + Blue = Cyan\nRed + Green + Blue (full brightness) = White\nWhat Is Resolution?\n\nResolution tells you how many pixels an image or screen contains. It is written as width × height.\n\nExamples:\n\n1280 × 720 = HD\n1920 × 1080 = Full HD\n2560 × 1440 = QHD\n3840 × 2160 = 4K\n\nMore pixels usually mean a sharper and more detailed image.\n\nPixels in Graphic Design\n\nPixels are essential in graphic design. When designing logos, banners, social media posts, or websites, designers work with pixel dimensions such as:\n\n1080 × 1080 pixels (Instagram post)\n1920 × 1080 pixels (YouTube thumbnail or desktop wallpaper)\n1200 × 630 pixels (social media sharing image)\n\nChoosing the correct pixel size helps your designs look clear on different devices.\n\nPixels vs. Inches\n\nPixels measure digital size, while inches measure physical size.\n\nFor example, two images can both be 1000 × 1000 pixels, but one may print larger than the other depending on its print settings.\n\nWhy Are Pixels Important?\n\nPixels affect:\n\nImage quality\nScreen clarity\nPhoto editing\nWebsite design\nUser experience\n\nUnderstanding pixels helps you create sharper images and better digital designs.\n\nConclusion\n\nA pixel is the smallest part of a digital image. Although each pixel is tiny, millions of them combine to create the clear and colorful images we see every day. Learning about pixels is one of the first steps toward understanding graphic design, photography, and digital displays.","created_at":"2026-07-03T11:38:48.256614+00:00"}];

  function slugify(value) {
    return String(value || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "article";
  }

  function stripHtml(value) {
    const node = document.createElement("div");
    node.textContent = String(value || "");
    return node.textContent;
  }

  function normalizeArticle(article) {
    const title = stripHtml(article.title || "Untitled tutorial");
    const content = stripHtml(article.content || "");
    const tool = stripHtml(article.tool || "Design");
    const createdAt = article.created_at || new Date().toISOString();

    return {
      id: String(article.id || slugify(title)),
      title,
      tool,
      category: tool,
      image: article.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      content,
      created_at: createdAt,
      slug: slugify(title),
      excerpt: getExcerpt(content),
      readingTime: estimateReadingTime(content)
    };
  }

  function sortNewestFirst(a, b) {
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  }

  function estimateReadingTime(content) {
    const words = String(content || "").trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 220));
  }

  function getExcerpt(content, limit) {
    const maxLength = limit || 150;
    const clean = String(content || "").replace(/\s+/g, " ").trim();
    return clean.length > maxLength ? `${clean.slice(0, maxLength).trim()}...` : clean;
  }

  function getArticleUrl(article) {
    return `article.html?id=${encodeURIComponent(article.id)}&slug=${encodeURIComponent(article.slug)}`;
  }

  function getCategories(articles) {
    return Array.from(new Set(articles.map((article) => article.category).filter(Boolean))).sort();
  }

  function getArticleById(articles, id) {
    return articles.find((article) => article.id === String(id) || article.slug === String(id));
  }

  function getFeaturedArticles(articles) {
    return articles.slice(0, Math.min(2, articles.length));
  }

  function getRelatedArticles(articles, currentArticle, limit) {
    const maxItems = limit || 3;
    const sameCategory = articles.filter((article) => article.id !== currentArticle.id && article.category === currentArticle.category);
    const others = articles.filter((article) => article.id !== currentArticle.id && article.category !== currentArticle.category);
    return sameCategory.concat(others).slice(0, maxItems);
  }

  const normalizedFallbackArticles = Object.freeze(fallbackArticles.map(normalizeArticle).sort(sortNewestFirst));

  window.LEARNPIXEL_CONFIG = Object.freeze(config);
  window.LEARNPIXEL_ARTICLES = normalizedFallbackArticles;
  window.LearnPixelArticles = Object.freeze({
    slugify,
    normalizeArticle,
    sortNewestFirst,
    estimateReadingTime,
    getExcerpt,
    getArticleUrl,
    getCategories,
    getArticleById,
    getFeaturedArticles,
    getRelatedArticles
  });
})();
