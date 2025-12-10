import type { StorybookConfig } from '@storybook/react-webpack5';
import path from 'path';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  staticDirs: ['../public'],
  typescript: {
    check: false,
    reactDocgen: 'react-docgen-typescript',
  },
  webpackFinal: async (config) => {
    if (config.resolve) {
      config.resolve.alias = {
        ...config.resolve.alias,
        '@': path.resolve(__dirname, '../src'),
      };
      config.resolve.extensions = [
        ...config.resolve.extensions || [],
        '.ts',
        '.tsx',
      ];
    }
    
    if (config.module?.rules) {
      const fileLoaderRule = config.module.rules.find(rule =>
        rule && typeof rule === 'object' && 'test' in rule && rule.test instanceof RegExp && rule.test.test('.svg')
      );
      if (fileLoaderRule && typeof fileLoaderRule === 'object' && 'exclude' in fileLoaderRule) {
        fileLoaderRule.exclude = /\.svg$/;
      }

      config.module.rules.push({
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader',
          {
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: [require('@tailwindcss/postcss'), require('autoprefixer')],
              },
            },
          },
        ],
        include: path.resolve(__dirname, '../'),
      });
    }
    
    return config;
  },
};

export default config;
