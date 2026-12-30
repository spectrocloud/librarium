// Stand-in for @theme/IdealImage from @docusaurus/plugin-ideal-image. The real component reads the image data that
// the plugin's webpack loader creates. This one renders a plain image.
import React from "react";

export default function IdealImage({ img, alt, className }) {
  const src = typeof img === "string" ? img : (img?.src?.src ?? img?.default);
  return <img src={src} alt={alt} className={className} />;
}
