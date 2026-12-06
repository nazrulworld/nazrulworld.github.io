// All site content lives here. Edit this file to update the website.

export const profile = {
  name: 'Md Nazrul Islam',
  headline: 'Bridging modern Python with healthcare interoperability.',
  role: 'Software developer · Healthcare IT',
  location: 'Copenhagen, Denmark',
  company: { name: 'Zitelab ApS', url: 'https://zitelab.dk' },
  summary: [
    'I am a software developer with over 10 years of experience building enterprise-grade applications. My focus is healthcare IT systems, with a strong background in both Python and Java.',
    'I am the author and maintainer of fhir.resources, the widely used Python library for working with HL7® FHIR® data models. For the past 7 years I have worked on national-scale healthcare IT infrastructure in Denmark, and I advocate for modern programming practices in regulated healthcare environments.',
  ],
  links: [
    { label: 'GitHub', url: 'https://github.com/nazrulworld' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nazrulworld/' },
    { label: 'Blog', url: 'https://nazrulworld.wordpress.com/' },
    { label: 'X', url: 'https://x.com/nazrulworld' },
    {label: 'PyPi', url: 'https://pypi.org/user/nazrulworld/' },
  ],
};

export type Project = {
  name: string;
  repo: string; // owner/name on GitHub
  description: string;
  language: 'Python' | 'Java';
  pypi?: string;
  docs?: string;
  highlights?: string[];
};

export const flagship: Project = {
  name: 'fhir.resources',
  repo: 'nazrulworld/fhir.resources',
  description:
    'Pydantic-powered Python models for every HL7® FHIR® resource and data type: R5, R4B and STU3, with validation and JSON, XML and YAML support built in.',
  language: 'Python',
  pypi: 'fhir.resources',
  docs: 'fhir.resources',
  highlights: ['FHIR R5 · R4B · STU3', 'Pydantic v2 validation', 'JSON · XML · YAML'],
};

export const projects: Project[] = [
    {
    name: 'FHIR Resource Access Control Manager',
    repo: 'nazrulworld/fhir-resource-access-control-manager',
    description: 'A typed Python toolkit implementing the HL7 SMART App Launch specification (v2.2.0). You use it to build your own SMART-enabled FHIR authorization server and to protect your FHIR resource server.',
    language: 'Python',
    pypi: 'fhir-resource-access-control-manager',
    docs: 'fhir-resource-access-control-manager',
  },
  {
    name: 'FHIR Validation Service',
    repo: 'nazrulworld/fhir-validation-service',
    description: 'A high-performance, horizontally scalable FHIR validation service built with Vert.x, HAPI FHIR, PostgreSQL and Redis.',
    language: 'Java',
    docs: '/fhir-validation-service/',
  },
  {
    name: 'FHIR Validation Service pyclient',
    repo: 'nazrulworld/fhir-validation-service-pyclient',
    description: 'Typed Python SDK, sync and async, for the FHIR Validation Service (FVS)',
    language: 'Python',
    pypi: 'fhir-validation-service-pyclient',
    docs: '/fhir-validation-service-pyclient/',
  },
  {
    name: 'fhir-core',
    repo: 'nazrulworld/fhir-core',
    description: 'The core library for FHIR in Python, powered by Pydantic v2.',
    language: 'Python',
    pypi: 'fhir-core',
  },
  {
    name: 'fhirpath',
    repo: 'nazrulworld/fhirpath',
    description: 'A FHIRPath implementation in Python: query and navigate FHIR data with the standard path language.',
    language: 'Python',
    pypi: 'fhirpath',
  },
  {
    name: 'fhirspec',
    repo: 'nazrulworld/fhirspec',
    description: 'Loads the FHIR specification for code generation and tooling.',
    language: 'Python',
    pypi: 'fhirspec',
  },
];

export const earlierWork = [
  { name: 'plone.app.fhirfield', url: 'https://github.com/nazrulworld/plone.app.fhirfield', note: 'FHIR field for Plone' },
  { name: 'collective.recipe.vscode', url: 'https://pypi.org/project/collective.recipe.vscode/', note: 'collective.recipe.vscode is the buildout recipe for Visual Studio Code lover who wants python autocomplete and intelliSense features'},
  { name: 'fhir-validation-service-pyclient', url: 'https://github.com/nazrulworld/fhir-validation-service-pyclient', note: 'Typed sync + async Python SDK for the validation service' },
  { name: 'plone.recipe.sublimetext', url: 'https://pypi.org/project/plone.recipe.sublimetext/', note: 'plone.recipe.sublimetext is the buildout recipe for ST3 lover who wants python IDE like features while developing python Buildout based project.' },
];

export const expertise = [
  {
    title: 'Identity & authentication',
    body: 'National identity and sign-in systems used by Danish citizens and professionals.',
    items: ['MitID', 'NemID', 'SEB'],
  },
  {
    title: 'Healthcare service integration',
    body: 'Integration with national healthcare and public-sector services.',
    items: ['FMK (Fælles Medicinkort)', 'KIH (Klinisk Integreret Hjemmemonitorering)', 'Digital Post'],
  },
  {
    title: 'Security frameworks',
    body: 'Federated security and token-based authorization across organisations.',
    items: ['STS with SAML', 'Microsoft ADFS', 'OAuth 2.0', 'OpenID Connect', 'UMA2'],
  },
  {
    title: 'FHIR & RESTful APIs',
    body: 'Design, implementation and integration of FHIR-based APIs aligned with HL7 standards.',
    items: ['FHIR REST', 'SMART on FHIR', 'International Patient Access'],
  },
  {
    title: 'Clinical research data',
    body: 'Observational health data platforms and common data models.',
    items: ['OHDSI Atlas', 'OHDSI WebAPI', 'OMOP CDM'],
  },
  {
    title: 'Distributed systems',
    body: 'Microservice architectures in Python and Java, built for throughput and reliability.',
    items: ['Celery task queues', 'Distributed messaging', 'Performance optimisation', 'Automated test pipelines'],
  },
];

export const standards = [
  { short: 'FHIR', long: 'HL7 Fast Healthcare Interoperability Resources' },
  { short: 'CDA', long: 'Clinical Document Architecture' },
  { short: 'SMART', long: 'SMART on FHIR app launch & authorization' },
  { short: 'IPA', long: 'International Patient Access' },
];

export const stack = [
  'Python', 'Java', 'Pydantic', 'Celery', 'Vert.x', 'HAPI FHIR',
  'PostgreSQL', 'Redis', 'OAuth 2.0 / OIDC', 'SAML', 'Plone', 'Guillotina',
];
