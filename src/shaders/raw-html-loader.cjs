module.exports = function rawHtmlLoader(source) {
  return `module.exports = ${JSON.stringify(source)};`;
};
