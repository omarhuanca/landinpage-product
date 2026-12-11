import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import QRCode from "qrcode";
import { QR_OPTIONS } from "../../lib/qr";

// Un PNG de 1024 px por producto, generado en el build (archivo estático, sin servidor).
export const getStaticPaths = (async () =>
  (await getCollection("products")).map((entry) => ({
    params: { id: entry.id },
    props: { url: entry.data.url },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await QRCode.toBuffer(props.url, { ...QR_OPTIONS, type: "png", width: 1024 });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
