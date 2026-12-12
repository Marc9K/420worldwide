import { EleventyHtmlBasePlugin } from "@11ty/eleventy";

const highlight = (text) => `<span class="highlight-420">${text}</span>`;

const vendorAssets = {
  "node_modules/bootstrap/dist/css/bootstrap.min.css": "assets/vendor/bootstrap/bootstrap.min.css",
  "node_modules/bootstrap-icons/font/bootstrap-icons.min.css": "assets/vendor/bootstrap-icons/bootstrap-icons.min.css",
  "node_modules/bootstrap-icons/font/fonts": "assets/vendor/bootstrap-icons/fonts",
};

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);

  eleventyConfig.addShortcode("brand", () => `<span class="brand">${highlight("420")}'Clock</span>`);
  eleventyConfig.addShortcode("fourtwenty", () => highlight("4:20"));
  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy(vendorAssets);

  return {
    dir: { input: "src", output: "_site" },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk",
  };
}
