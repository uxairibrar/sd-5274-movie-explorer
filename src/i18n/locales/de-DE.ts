import type { MessageSchema } from '../index'

/** German UI messages. Typed against the English schema, so missing keys fail type-checking. */
const deDE: MessageSchema = {
  app: {
    title: 'Movie Explorer',
  },
  home: {
    intro: 'Suche nach Filmen, sieh dir Details an und speichere deine Favoriten.',
  },
}

export default deDE
