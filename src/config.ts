export type ClassPropName = "class" | "className";

export type StyleFormat = "string" | "object";

export interface CoatxConfig {
  /** Attribute key emitted for CSS classes: `"class"` (HTML/Ilha/Solid/Astro/Vue) or `"className"` (React/Preact). */
  classProp: ClassPropName;
  /** Inline style output format: `"string"` (HTML/Ilha/Astro) or `"object"` (React). */
  styleFormat: StyleFormat;
}

export interface ConfigureCoatxOptions {
  classProp?: ClassPropName;
  styleFormat?: StyleFormat;
}

const DEFAULT_CONFIG: CoatxConfig = {
  classProp: "class",
  styleFormat: "string",
};

let currentConfig: CoatxConfig = { ...DEFAULT_CONFIG };

/**
 * Configure global attribute output for all `coatx` recipes and `theme()`.
 *
 * When setting `classProp: "className"` without an explicit `styleFormat`,
 * `styleFormat` automatically defaults to `"object"` for React compatibility.
 */
export const configureCoatx = (options: ConfigureCoatxOptions): CoatxConfig => {
  const nextClassProp = options.classProp ?? currentConfig.classProp;

  let nextStyleFormat: StyleFormat;

  if (options.styleFormat !== undefined) {
    nextStyleFormat = options.styleFormat;
  } else if (options.classProp === undefined) {
    nextStyleFormat = currentConfig.styleFormat;
  } else {
    nextStyleFormat = options.classProp === "className" ? "object" : "string";
  }

  currentConfig = {
    classProp: nextClassProp,
    styleFormat: nextStyleFormat,
  };

  return { ...currentConfig };
};

/** Read the active global `coatx` output configuration. */
export const getCoatxConfig = (): Readonly<CoatxConfig> => ({
  ...currentConfig,
});

/** Reset `coatx` output configuration back to defaults (`class` + `string`). */
export const resetCoatxConfig = (): CoatxConfig => {
  currentConfig = { ...DEFAULT_CONFIG };

  return { ...currentConfig };
};
