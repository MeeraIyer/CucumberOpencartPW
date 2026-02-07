module.exports = {
  default: {
    require: [
      'src/step-definitions/**/*.ts',
      'src/hooks/**/*.ts',
      "src/world/CucumberWorld.ts"

    ],
    paths: [
      'src/features/**/*.feature'
    ],
    requireModule: [
      'ts-node/register'
    ],
    publishQuiet: true,
    format: [
       "json:reports/report.json",
      "progress"]
  }
};
