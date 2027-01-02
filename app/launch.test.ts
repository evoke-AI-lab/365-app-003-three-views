import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { activityText } from '@/lib/i18n'

describe('Classroom 005', () => {
  it('uses the new brand on the toolbar, projection and printout', () => {
    for (const file of ['frame', 'board', 'records']) {
      const source = readFileSync('lesson/room/' + file + '.mjs', 'utf-8')
      expect(source.includes('alt="Open Starling 365"')).toBe(true)
      expect(source.includes('alt="DD365"')).toBe(false)
    }
    for (const variant of ['logo', 'reverse']) {
      const svg = readFileSync('lesson/room/' + variant + '.svg', 'utf8')
      expect(svg).toContain('viewBox="0 0 440 160"')
      expect(svg).toContain('aria-label="Open Starling 365"')
    }
  })

  it('renders the activity controls in either language and keeps unknown labels', () => {
    const labels = [
      [
        '六塊和八塊的投影相同嗎？',
        'Six or eight. Same views?'
      ],
      [
        '高度表',
        'Heights'
      ],
      [
        '追同一格',
        'Trace a square'
      ]
    ]
    for (const [zh, en] of labels) {
      expect(activityText('en', zh)).toBe(en)
      expect(activityText('zh-HK', zh)).toBe(zh)
    }
    expect(activityText('en', '已要求下載，請核對檔案。')).toBe('Check your downloads for the file.')
    expect(activityText('en', '已開啟工作檔')).toBe('Project opened')
    expect(activityText('en', '正面 B 列 · 第 2 層，目標有積木，現時沿線 1 塊')).toBe('Front, column B, level 2. Target filled. Cubes on this line: 1.')
    expect(activityText('en', '上面 A1，目標有積木，現時沿線 2 塊')).toBe('Top, A1. Target filled. Cubes on this line: 2.')
    expect(activityText('en', 'A-7')).toBe('A-7')
  })
})
