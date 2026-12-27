module.exports = function (eleventyConfig) {
  // Copy assets to output folder
  eleventyConfig.addPassthroughCopy("src/assets");
  
  // Copy images to output folder
  eleventyConfig.addPassthroughCopy("src/images");
  
  // Copy fonts to output folder
  eleventyConfig.addPassthroughCopy("src/fonts");
  
  // Watch files for changes
  eleventyConfig.addWatchTarget("src/");
  
  // Return the config object
  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "../includes",
      data: "../data"
    },
    templateFormats: ["html", "njk", "md", "11ty.js"],
    htmlOutputExtension: "html",
    watchTarget: "src/"
  };
};
