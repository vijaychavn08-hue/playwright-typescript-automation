module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: [
      'src/bdd/support/**/*.ts',
      'src/bdd/steps/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'summary',
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
    ],
    formatOptions: {
      snippetInterface: 'async-await',
    },
    parallel: 1,
    timeout: 30000,
  },
};
