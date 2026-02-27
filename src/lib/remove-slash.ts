export const removeTrailingSlash = (str='') =>
  str.endsWith("/") ? str.slice(0, -1) : str;

export const removeLeadingSlash = (str='') =>
  str.startsWith("/") ? str.slice(1) : str;

export const trimSlashes = (str='') =>
  str.replace(/^\/+|\/+$/g, "")