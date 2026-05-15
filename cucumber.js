module.exports = {

  default: {

    require: [
      'src/StepDefinitions/*.ts',
      'src/hooks/*.ts'
    ],

    requireModule: ['ts-node/register'],

    format: ['progress'],

    paths: ['features/*.feature']
  }
}