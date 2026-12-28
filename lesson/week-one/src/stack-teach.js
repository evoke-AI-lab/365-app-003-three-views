import { $, $$, on, btn, esc, panel, icon } from './dom.js'
import { distributions, pos, impact, names } from './stack-proof.js'
import { twins } from './twins.js'
import { total, same } from '../../first-five/src/solid.js'
export const tally = (n) => BigInt(n).toLocaleString('en')
export function compareStacks(target){
  const d=distributions(target)
  if(d && d.min!==d.max)twins(d,d.min)
}
export function proof({ h, selection, target, history, index, objective }) {
  const D = distributions(target)
  if (!D) return
  const n = target.n,
    p = pos(selection, n),
    removed = impact(h, selection)
  const unique = D.min === D.max
  const maximize = objective === 'max'
  let selected = maximize ? D.max : D.min
  const display = (v) =>
    `<div class="proofGrid" style="--n:${n}" aria-label="按上視圖排列的高度">${Array.from({ length: n }, (_, j) =>
      v
        .slice((n - 1 - j) * n, (n - j) * n)
        .map((v) => `<b data-z="${v}">${v || '·'}</b>`)
        .join(''),
    ).join('')}</div>`
  const diagram = (v) =>
    `<div class="solGrid">${display(v)}<small>${history.some((x) => same(x, v)) ? icon('Check', 14) + ' 已砌成' : '正面'}</small></div>`
  const answer = panel(
    maximize ? '怎樣證明已是最多？' : '怎樣證明已是最少？',
    `
 <div class="firstProof">
 <div><div class="wlabel">${n} × ${n} 底板　·　所有合法高度表</div><h3>${unique ? '只能是 ' + D.min : D.min + ' 至 ' + D.max} 塊</h3><p>共 ${tally(D.count)} 種砌法，三視圖保持不變。</p></div>
 <div class="myProof">${display(h)}<small>目前 ${total(h)} 塊</small></div></div>
 ${BigInt(D.count) > 1n ? btn('twins', '同步旋轉兩種砌法', 'Boxes', 'pairProof') : ''}
 ${
   removed.length
     ? `<h4>抽走 ${p} 最上方的一塊，哪幅圖會改變？</h4><div class="proofLine">${removed
         .map(
           (
             r,
           ) => `<div><strong>${names[r.side]}</strong> <span class="${r.changes ? 'changed' : ''}">${r.changes ? '會變' : '不變'}</span>
 <p>${
   r.changes
     ? '只有這塊積木投影到該格。'
     : r.side === 'top'
       ? '下方還有 ' + (r.line.length - 1) + ' 塊。'
       : r.line
           .filter((a) => a[0] !== selection)
           .map((a) => pos(a[0], n))
           .join('、') + ' 仍可遮擋該格。'
 }</p></div>`,
         )
         .join('')}</div>`
     : ''
 }
 ${maximize ? `<h4>逐柱數，為甚麼最多只有 ${D.max} 塊？</h4>
 <p class="reasonBox">上面圖決定哪幾格必須留空。其餘每格的柱高，均不能超過正面圖和右面圖所示的較低上限。把每根柱都砌到這個上限，再將各柱的高度相加，便得到 ${D.max} 塊。</p>
 <details><summary>延伸探究：最少可以用多少塊？</summary>` : ''}
 <h4>逐層數，為甚麼至少要 ${D.bound} 塊？</h4>
 <div class="bounds">${D.groups.map((g) => `<div><b>第 ${g.height} 層</b><span>${g.height === 1 ? '上面圖有 ' + g.minimum + ' 個底格。' : '正面要 ' + g.front + ' 列，右面要 ' + g.right + ' 排。'}</span><b>≥ ${g.minimum}</b></div>`).join('')}</div>
 <p>每塊積木只能佔一列和一排。上層取兩者中較大的數，逐層相加便得到一個下限。</p>
 <p class="reasonBox">${D.bound === D.min ? '按下方「' + D.min + ' 塊」可查看剛好達到下限的砌法。' + (index === 0 ? '在四個底格上加兩塊積木。第二層要放在對角位置，才能同時覆蓋兩列和兩排。' : '所以不可能再少。') : '下限未必可以達到。空格不能放積木，上層要由下層承托。逐格試遍可行高度並核對三個視圖後，發現至少要 ' + D.min + ' 塊才有解。'}</p>
 ${maximize ? '</details>' : ''}
 <h4>${unique ? '驗證這個數量' : '選擇數量並驗證'}</h4>
 <div class="countStrip">${D.rows.map(([count, v]) => `<button data-w="tryCount" data-v="${count}" aria-label="${count} 塊，${v} 種" style="--weight:${Math.ceil(Math.sqrt(Number(v) / Math.max(...D.rows.map((q) => Number(q[1])))) * 90) + 6}%"><b>${count}</b> 塊</button>`).join('')}</div>
 <div class="proofCount" aria-live="polite"></div>
 <div class="solStrip"></div>
 <details class="wminor"><summary>怎樣數出所有砌法？</summary><p>底格有積木才可疊成柱。每柱從 1 層開始嘗試，直至正面和右面容許的較小高度。每次記下已達標的列和排，再按積木數量合計狀態相同的砌法。最後只計算全部達標的高度表。每張表只計一次，方向以底板標記為準。</p></details>`,
    'proofBox',
    btn('closeProof', '繼續挑戰', 'ArrowRight', 'fill'),
  )
  const choose = (v) => {
    const [count, amount] = D.rows.find((q) => q[0] === +v)
    selected = count
    for (const b of $$('[data-w=tryCount]', answer))
      b.setAttribute('aria-pressed', String(+b.dataset.v === count))
    $('.proofCount', answer).textContent =
      count + ' 塊有 ' + tally(amount) + ' 種砌法' + (amount > 8n ? '，以下展示其中 8 種。' : '。')
    $('.solStrip', answer).innerHTML = D.samples(count).map(diagram).join('')
  }
  on({ twins: () => twins(D, selected), tryCount: choose, closeProof: () => answer.close() }, answer)
  if (maximize) {
    const extension = $('details:not(.wminor)', answer)
    extension.addEventListener('toggle', () => choose(extension.open ? D.min : D.max))
  }
  choose(selected)
}
