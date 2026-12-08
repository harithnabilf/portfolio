// Pull requests merged into other people's projects.
// Add new ones at the top of each list once they are merged.

export interface Contribution {
  repo: string;
  about: string;
  pulls: { number: number; title: string }[];
}

export const contributions: Contribution[] = [
  {
    repo: 'pandas-dev/pandas-stubs',
    about: 'The public type stubs for pandas.',
    pulls: [
      { number: 2172, title: 'TST: run zuban on tests/frame/test_arithmetic.py' },
      { number: 2143, title: 'TST: run zuban on test_floating, test_extension_array and test_datetime_array' },
      { number: 2142, title: 'TST: run zuban on tests/extension and two tests/scalars files' },
    ],
  },
  {
    repo: 'openslop/openslop',
    about: 'An open-source AI production studio for films, shows and music videos.',
    pulls: [
      { number: 1582, title: 'refactor(skills): pull model skills per model through read_model_attributes' },
      { number: 1557, title: 'fix(image-asset): three avatar views and a three-quarter location angle' },
      { number: 1555, title: 'feat(models): group model pickers by provider' },
    ],
  },
  {
    repo: 'conorbronsdon/avoid-ai-writing',
    about: 'A skill that finds and rewrites AI writing patterns.',
    pulls: [
      { number: 487, title: 'fix(categories): link the detector README by absolute URL in bundled copies' },
      { number: 482, title: 'fix(fp-measure): add --help/-h usage text' },
    ],
  },
];

export const mergedCount = contributions.reduce((n, c) => n + c.pulls.length, 0);
