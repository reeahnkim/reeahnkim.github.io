import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';

// Share images, rendered at build time: /og/site.png for the site and
// /og/<project id>.png for each project page.

interface OgProps {
  eyebrow: string;
  title: string;
  description: string;
}

export const getStaticPaths = (async () => {
  const projects = await getCollection('projects');
  return [
    {
      params: { slug: 'site' },
      props: {
        eyebrow: new URL(import.meta.env.SITE).host,
        title: 'Reeahn Kim',
        description: 'I study how vision models work with cameras.',
      } satisfies OgProps,
    },
    ...projects.map((project) => ({
      params: { slug: project.id },
      props: {
        eyebrow: 'Reeahn Kim · Projects',
        title: project.data.title,
        description: project.data.description,
      } satisfies OgProps,
    })),
  ];
}) satisfies GetStaticPaths;

// Same palette as global.css.
const COLOR = {
  bg: '#ffffff',
  ink: '#222820',
  muted: '#5a6157',
  matcha: '#e4efdf',
  butter: '#fff3bd',
  green: '#38533b',
};

const require = createRequire(import.meta.url);
const font = (path: string) => readFile(require.resolve(path));

// Inter stands in for the system font the site uses, which can't be bundled.
// Satori reads WOFF but not WOFF2.
const [interRegular, interSemibold] = await Promise.all([
  font('@fontsource/inter/files/inter-latin-400-normal.woff'),
  font('@fontsource/inter/files/inter-latin-600-normal.woff'),
]);

const truncate = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

type Node = { type: string; props: { style: Record<string, unknown>; children?: Node | Node[] | string } };
const div = (style: Record<string, unknown>, children?: Node | Node[] | string): Node => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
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
            div(
              {
                width: 36,
                height: 36,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 18,
                backgroundColor: COLOR.green,
              },
              div({ width: 12, height: 12, borderRadius: 6, backgroundColor: COLOR.butter }),
            ),
            div({}, eyebrow),
          ]),
          div({ flexDirection: 'column', gap: 26 }, [
            div({ fontSize: titleSize, fontWeight: 600, letterSpacing: -0.02 * titleSize, lineHeight: 1.1 }, title),
            div({ maxWidth: 1000, fontSize: 36, lineHeight: 1.4, color: COLOR.muted }, truncate(description, 130)),
          ]),
        ],
      ),
      div({ height: 18, backgroundColor: COLOR.matcha }),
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
