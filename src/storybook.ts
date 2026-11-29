import type { Linter } from "eslint";
import { baseConfigs } from "./configs/base.ts";
import { reactConfigs, reactDisableTypeChecked } from "./configs/react.ts";
import { storybookConfigs } from "./configs/storybook.ts";
import { untypedFilesConfigs } from "./configs/untyped.ts";

const config: Linter.Config[] = [
  ...baseConfigs,
  ...reactConfigs,
  ...storybookConfigs,
  ...untypedFilesConfigs(reactDisableTypeChecked),
];

export default config;
