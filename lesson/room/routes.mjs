import { dd365Files } from '../../lib/i18n.ts'

export const design = {
  main: {
    head: '#app > header.mast',
    guide: 'w:learn',
    demo: 'w:stage',
    nav: ['d:levels', 'd:creator'],
    undo: 'd:undo',
    redo: 'd:redo',
    files: [
      {
        action: 'd:compare',
        caption: dd365Files.main_primary_1,
      },
      {
        action: 'd:files',
        caption: dd365Files.main_primary_2,
      },
    ],
    save: 'd:files>d:save',
    open: 'd:files>d:load',
  },
}
