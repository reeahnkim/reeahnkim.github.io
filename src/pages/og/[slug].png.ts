import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

// The share image for the site, rendered at build time as /og/site.png.

interface OgProps {
  eyebrow: string;
  title: string;
  description: string;
}

export const getStaticPaths = (async () => {
  return [
    {
      params: { slug: 'site' },
      props: {
        eyebrow: new URL(import.meta.env.SITE).host,
        title: 'Reeahn Kim',
        description: 'I study how vision models work with cameras.',
      } satisfies OgProps,
    },
  ];
}) satisfies GetStaticPaths;

// Same palette as global.css.
const COLOR = {
  bg: '#ffffff',
  ink: '#111845',
  muted: '#4b5487',
  aqua: '#def4fd',
};

const require = createRequire(import.meta.url);
const font = (path: string) => readFile(require.resolve(path));

// Inter stands in for the system font the site uses, which can't be bundled.
// Satori reads WOFF but not WOFF2.
const [interRegular, interSemibold] = await Promise.all([
  font('@fontsource/inter/files/inter-latin-400-normal.woff'),
  font('@fontsource/inter/files/inter-latin-600-normal.woff'),
]);

// Reeahn's RA logo, from the same file as the home-screen icon. The build runs from the site root.
const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), 'public', 'apple-touch-icon.png'))).toString('base64')}`;

const truncate = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

type Node = {
  type: string;
  props: { style: Record<string, unknown>; children?: Node | Node[] | string; [attr: string]: unknown };
};
const div = (style: Record<string, unknown>, children?: Node | Node[] | string): Node => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
});
const img = (src: string, size: number): Node => ({
  type: 'img',
  props: { src, width: size, height: size, style: {} },
});

export const GET: APIRoute<OgProps> = async ({ props }) => {
  const { eyebrow, title, description } = props;
  const titleSize = title.length > 24 ? 68 : 92;

  const tree = div(
    {
      width: '100%',
      height: '100%',
      flexDirection: 'column',
      backgroundColor: COLOR.bg,
      color: COLOR.ink,
      fontFamily: 'Inter',
    },
    [
      div(
        {
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '76px 88px 68px',
        },
        [
          div({ alignItems: 'center', gap: 18, fontSize: 30, color: COLOR.muted }, [
            img(logo, 48),
            div({}, eyebrow),
          ]),
          div({ flexDirection: 'column', gap: 26 }, [
            div({ fontSize: titleSize, fontWeight: 600, letterSpacing: -0.02 * titleSize, lineHeight: 1.1 }, title),
            div({ maxWidth: 1000, fontSize: 36, lineHeight: 1.4, color: COLOR.muted }, truncate(description, 130)),
          ]),
        ],
      ),
      div({ height: 18, backgroundColor: COLOR.aqua }),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Inter', data: interRegular, weight: 400, style: 'normal' },
      { name: 'Inter', data: interSemibold, weight: 600, style: 'normal' },
    ],
  });

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
