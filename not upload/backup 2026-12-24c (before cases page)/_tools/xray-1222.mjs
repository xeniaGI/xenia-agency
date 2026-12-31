// 12-22: Xray fixes. Step 2 gets a second metric (cost per booking) above a larger, centred ROAS panel.
// Step 3 becomes a clean exploded view like the production page preview. Guarded: safe to re-run.
import fs from 'fs';
let s = fs.readFileSync('xray.html', 'utf8');
if (!s.includes('data-k="cpb"')) {
  const mark = '<svg viewBox="0 0 100 108"><use href="#gi-mark"/></svg>';
  const db = '<svg viewBox="0 0 240 100"><use href="#dumbbell"/></svg>';
  s = s.replace('          <!-- step 2: return on ad spend by platform -->', `          <!-- step 2: cost per booking, a second metric above the return panel -->
          <div class="td-panel td-cpb" data-k="cpb">
            <p class="td-panel__h">Cost per booking <small>sample test</small></p>
            <div class="td-cpb__row td-cpb__row--win"><span class="td-row__name"><i class="td-yt"></i>YouTube</span><b>$9.80</b></div>
            <div class="td-cpb__row"><span class="td-row__name"><i class="td-fb">f</i>Facebook</span><b>$14.20</b></div>
          </div>

          <!-- step 2: return on ad spend by platform -->`);
  s = s.replace('          <!-- step 4: printed cards', `          <!-- step 3: every layer of the ad, pulled apart and labelled -->
          <div class="td-x" data-k="x">
            <span class="td-x__l td-x__l--bg" style="--z:0"><em>Background</em></span>
            <span class="td-x__l td-x__l--logo" style="--z:1">${mark}<em>Logo</em></span>
            <span class="td-x__l td-x__l--db" style="--z:2">${db}<em>Dumbbell</em></span>
            <span class="td-x__l td-x__l--text" style="--z:3"><strong>Train your brand.</strong><em>Headline</em></span>
            <span class="td-x__l td-x__l--cta" style="--z:4"><b>Join us</b><em>Button</em></span>
          </div>

          <!-- step 4: printed cards`);
  fs.writeFileSync('xray.html', s);
  console.log('xray patched', s.includes('data-k="cpb"'), s.includes('data-k="x"'));
}
