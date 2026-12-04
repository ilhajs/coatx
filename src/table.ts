import * as stylex from "@stylexjs/stylex";

import { toAttrs } from "./attrs.js";
import type { CoatxAttrs } from "./attrs.js";
import { colors, fonts } from "./tokens.stylex.js";

export interface TablePartOptions {
  class?: string;
  style?: string;
}

export interface TableRowOptions {
  selected?: boolean;
  class?: string;
  style?: string;
}

const MUTED_HALF = `color-mix(in oklab, ${colors.muted} 50%, transparent)`;
const FINE_HOVER = "@media (hover: hover) and (pointer: fine)";

export const tableStyles = stylex.create({
  body: {
    backgroundColor: "transparent",
  },
  caption: {
    color: colors.mutedForeground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    marginTop: "1rem",
    textAlign: "center",
  },
  cell: {
    paddingBlock: "0.5rem",
    paddingInline: "0.5rem",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
  },
  container: {
    overflowX: "auto",
    position: "relative",
    width: "100%",
  },
  footer: {
    backgroundColor: MUTED_HALF,
    borderTopColor: colors.border,
    borderTopStyle: "solid",
    borderTopWidth: 1,
    fontWeight: 500,
  },
  head: {
    color: colors.foreground,
    fontWeight: 500,
    height: "2.5rem",
    paddingInline: "0.5rem",
    textAlign: "left",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
  },
  header: {
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
  },
  row: {
    backgroundColor: {
      default: "transparent",
      ":hover": {
        default: null,
        [FINE_HOVER]: MUTED_HALF,
      },
    },
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    transitionDuration: "150ms",
    transitionProperty: "background-color, color",
  },
  rowSelected: {
    backgroundColor: colors.muted,
  },
  table: {
    borderCollapse: "collapse",
    captionSide: "bottom",
    color: colors.foreground,
    fontFamily: fonts.sans,
    fontSize: "0.875rem",
    width: "100%",
  },
});

/** Horizontally scrollable table wrapper. */
export const tableContainer = (options: TablePartOptions = {}): CoatxAttrs =>
  toAttrs([tableStyles.container], options);

/** Semantic `<table>` recipe. */
export const table = (options: TablePartOptions = {}): CoatxAttrs =>
  toAttrs([tableStyles.table], options);

/** `<thead>` recipe. */
export const tableHeader = (options: TablePartOptions = {}): CoatxAttrs =>
  toAttrs([tableStyles.header], options);

/** `<tbody>` recipe. */
export const tableBody = (options: TablePartOptions = {}): CoatxAttrs =>
  toAttrs([tableStyles.body], options);

/** `<tfoot>` recipe. */
export const tableFooter = (options: TablePartOptions = {}): CoatxAttrs =>
  toAttrs([tableStyles.footer], options);

/** `<tr>` recipe with optional selected highlight. */
export const tableRow = (options: TableRowOptions = {}): CoatxAttrs => {
  const { class: extraClass, selected = false, style: extraStyle } = options;

  return toAttrs([tableStyles.row, selected && tableStyles.rowSelected], {
    class: extraClass,
    style: extraStyle,
  });
};

/** `<th>` column header cell recipe. */
export const tableHead = (options: TablePartOptions = {}): CoatxAttrs =>
  toAttrs([tableStyles.head], options);

/** `<td>` data cell recipe. */
export const tableCell = (options: TablePartOptions = {}): CoatxAttrs =>
  toAttrs([tableStyles.cell], options);

/** `<caption>` recipe. */
export const tableCaption = (options: TablePartOptions = {}): CoatxAttrs =>
  toAttrs([tableStyles.caption], options);
