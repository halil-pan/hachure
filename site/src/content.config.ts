import { fileURLToPath } from 'node:url';
import { defineCollection } from 'astro:content';
import { docsCollection, titleFromFile } from '@cloudflare/nimbus-docs/content';

const colorDoc = docsCollection({ base: '../../..', pattern: 'guidelines/colors.md' });

export const collections = {
  docs: defineCollection({
    schema: colorDoc.schema,
    loader: {
      ...colorDoc.loader,
      load(context) {
        return colorDoc.loader.load({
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
