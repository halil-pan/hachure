import { fileURLToPath } from 'node:url';
import { defineCollection } from 'astro:content';
import { docsCollection, titleFromFile } from '@cloudflare/nimbus-docs/content';
import { documents } from './lib/documents.mjs';

const pattern = `{${Object.keys(documents).map((slug) => slug + '.md').join(',')}}`;
const docs = docsCollection({ base: '../../..', pattern });

export const collections = {
  docs: defineCollection({
    schema: docs.schema,
    loader: {
      ...docs.loader,
      load(context) {
        return docs.loader.load({
          ...context,
          parseData(props) {
            const file = props.filePath && fileURLToPath(new URL(props.filePath, context.config.root));
            const title = props.data.title ?? titleFromFile(file, props.id);
            return context.parseData({ ...props, data: { ...props.data, title } });
          },
        });
      },
    },
  }),
};
