import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MantineProvider } from '@mantine/core';
import { http, HttpResponse } from 'msw';
import {
  createMantineTheme,
  DiscoveryIndexPanel,
  type Fonts,
  type TenStringArray,
} from '@gen3/frontend';
import discoveryConfig from '../../../config/heal/discovery.json';
import healThemeColors from '../../../config/heal/themeColors.json';
import healThemeFonts from '../../../config/heal/themeFonts.json';
import studies from './discoveryStudies.testData.json';

type Configuration = ComponentProps<
  typeof DiscoveryIndexPanel
>['configuration'];

const healTheme = createMantineTheme(
  healThemeFonts as unknown as Fonts,
  healThemeColors as unknown as Record<string, TenStringArray>,
);

const meta = {
  title: 'Discovery/DiscoveryIndexPanel',
  component: DiscoveryIndexPanel,
  decorators: [
    (Story) => (
      <MantineProvider theme={healTheme}>
        <Story />
      </MantineProvider>
    ),
  ],
  args: {
    configuration: discoveryConfig
      .metadataConfig[0] as unknown as Configuration,
    indexSelector: null,
  },
  parameters: {
    msw: {
      handlers: [
        http.post('*/frontend-api/discovery', () =>
          HttpResponse.json({
            displayedData: studies,
            hits: studies.length,
            suggestions: [],
            tagCategoryData: [],
            advancedSearchFilterValues: [],
          }),
        ),
      ],
    },
  },
} satisfies Meta<typeof DiscoveryIndexPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
