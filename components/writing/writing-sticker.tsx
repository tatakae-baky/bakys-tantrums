import { Sticker } from "trazo-stickers";
import type { StickerDef } from "trazo-stickers/svg";

export function WritingSticker({
  sticker,
  size = 36,
  className,
}: {
  sticker: StickerDef;
  size?: number | string;
  className?: string;
}) {
  return <Sticker def={sticker} size={size} className={className} />;
}
