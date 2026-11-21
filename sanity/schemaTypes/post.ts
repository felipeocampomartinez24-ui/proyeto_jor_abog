import { defineField, defineType } from 'sanity';

export const post = defineType({
  name: 'post',
  title: 'Artículo Editorial',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (Rule) => Rule.required().error('El título es obligatorio.'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL amigable)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required().error('El slug es obligatorio.'),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          { title: 'Noticias jurídicas', value: 'noticias-juridicas' },
          { title: 'Bitácora de viaje', value: 'bitacora-de-viaje' },
          { title: 'Cúspides e historias', value: 'cuspides-e-historias' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required().error('Selecciona una categoría.'),
    }),
    defineField({
      name: 'author',
      title: 'Autor',
      type: 'string',
      validation: (Rule) => Rule.required().error('El nombre del autor es obligatorio.'),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Fecha de publicación',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required().error('La fecha de publicación es obligatoria.'),
    }),
    defineField({
      name: 'readingTime',
      title: 'Tiempo estimado de lectura',
      type: 'string',
      description: 'Ejemplo: "8 min"',
      initialValue: '8 min',
    }),
    defineField({
      name: 'featured',
      title: 'Destacar en el Hero principal',
      type: 'boolean',
      description: 'Si está activo, este artículo puede mostrarse como portada principal en Inicio.',
      initialValue: false,
    }),
    defineField({
      name: 'mainImage',
      title: 'Imagen principal (16:9)',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Texto alternativo (Accesibilidad y SEO)',
          validation: (Rule) => Rule.required().error('El texto alternativo es importante para la accesibilidad.'),
        }),
      ],
    }),
    defineField({
      name: 'excerpt',
      title: 'Extracto / Resumen',
      type: 'text',
      rows: 3,
      validation: (Rule) =>
        Rule.required()
          .max(320)
          .error('El extracto es obligatorio y no debe superar los 320 caracteres.'),
    }),
    defineField({
      name: 'body',
      title: 'Cuerpo del artículo',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Subtítulo H2', value: 'h2' },
            { title: 'Subtítulo H3', value: 'h3' },
            { title: 'Cita / Jurisprudencia', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: 'Negrita', value: 'strong' },
              { title: 'Cursiva', value: 'em' },
              { title: 'Subrayado', value: 'underline' },
            ],
          },
        },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Texto alternativo / Pie de foto',
            },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author',
      media: 'mainImage',
      category: 'category',
    },
    prepare(selection) {
      const { author, category } = selection;
      return {
        ...selection,
        subtitle: `${category ? `[${category}] ` : ''}${author ? `por ${author}` : ''}`,
      };
    },
  },
});
