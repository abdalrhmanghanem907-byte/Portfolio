export const CV_DOWNLOAD_PATH = '/Abdalrhman-Ghanem-CV.pdf'

export const CV_DOWNLOAD_LABEL = 'Download CV'

/** Attributes required for links that open in a new tab. */
export function externalLinkProps(isExternal?: boolean) {
  return {
    target: isExternal ? '_blank' : undefined,
    rel: isExternal ? 'noopener noreferrer' : undefined,
  }
}
