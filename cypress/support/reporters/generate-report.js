const report = require('multiple-cucumber-html-reporter');
const path = require('path');
const fs = require('fs');

const jsonReportPath = path.resolve('cypress/reports/cucumber-report.json');

if (!fs.existsSync(jsonReportPath)) {
  console.error('Relatório JSON não encontrado. Execute os testes primeiro.');
  process.exit(1);
}

report.generate({
  jsonDir: 'cypress/reports',
  reportPath: 'cypress/reports/html',
  metadata: {
    browser: {
      name: 'chrome',
      version: 'latest',
    },
    device: 'Desktop',
    platform: {
      name: 'Windows',
      version: '11',
    },
  },
  customData: {
    title: 'Relatório de Testes - Automation QA',
    data: [
      { label: 'Projeto', value: 'Automation QA - F1RST' },
      { label: 'Framework', value: 'Cypress + Cucumber' },
      { label: 'Linguagem', value: 'JavaScript' },
      {
        label: 'Executado em',
        value: new Date().toLocaleString('pt-BR'),
      },
    ],
  },
});

console.log('Relatório gerado com sucesso em: cypress/reports/html/index.html');
