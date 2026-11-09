import { ImageResponse } from "next/og";
import { BrandIcon } from "@/lib/brand-icon";

type Props = { params: Promise<{ size: string }> };

export async function GET(_request: Request, { params }: Props) {
  const { size } = await params;
  const dimension = size === "512" ? 512 : 192;

  return new ImageResponse(<BrandIcon size={dimension} />, {
    width: dimension,
    height: dimension,
  });
}
