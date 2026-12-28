"""Run with Playwright and Chromium. No server required."""
from pathlib import Path
import os,sys
from playwright.sync_api import sync_playwright
target=Path(sys.argv[1]) if len(sys.argv)>1 else next(Path(__file__).resolve().parents[1].glob('happy-path*.html'))
url=target.resolve().as_uri()
def check_syntax(tab, source, panel):
    assert tab.locator(source+' .syn-key').count()>0
    assert tab.locator(source+' .syn-fn').count()>0
    assert tab.evaluate('''source=>{
        const text=document.querySelector(source).textContent;
        const temp=document.createElement("code");
        temp.innerHTML=codePaint.html(text);
        return temp.textContent===text;
    }''',source)
    box=tab.locator(panel)
    assert box.evaluate("""node=>{
      node.open=true;
      const spec=node.callSpec;
      for(const lang of ['ts','js']){
        node.querySelector('[data-lang="'+lang+'"]').click();
        const code=node.querySelector("code");
        if(code.dataset.language!==lang || !code.querySelector('.syn-key') ||
            !code.querySelector('.syn-fn') || !code.querySelector('.syn-comment') ||
            !code.textContent.includes('wasm.'+spec.fn+'(') ||
            !code.textContent.includes('// Returns '+spec.result) ||
            (lang==='ts')!==code.textContent.includes('type Lab'))return false;
      }
      node.open=false;
      return true;
    }""")

with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN') or None)
    t=b.new_page(offline=True,viewport={'width':1280,'height':910})
    t.set_default_timeout(5000)
    errors=[]
    t.on('pageerror',lambda err:errors.append(str(err)))
    t.goto(url)
    assert 'ready' in t.locator('#runtime').inner_text()
    assert t.locator('.question').count()==50 and t.locator('blockquote').count()==40
    for n in range(1,11):
        t.goto(url+'#lab-'+str(n))
        el=t.locator('#lab-'+str(n))
        el.wait_for(state='visible')
        assert 'fn ' in t.locator(f'#src-{n}').text_content()
        assert t.evaluate('''n=>document.getElementById("lab-"+n).getBoundingClientRect().top<250''',n) or t.wait_for_function('n=>document.getElementById("lab-"+n).getBoundingClientRect().top<250',arg=n) is not None
        el.locator('[data-preset]').last.click()
        assert int(t.locator(f'#lab{n}-count').text_content())>0
        check_syntax(t, f'#src-{n}',f'#call-{n}')
        if n==2: assert t.locator('#l2-code .syn-key').count()
        if n==3:
            t.locator('#l3-presets [data-preset=title]').click()
            assert 'LenderKilled' in t.locator('#receipt-3').text_content()
            assert t.locator('#receipt-3 details').count()==4
        if n==4:
            t.locator('#l4-presets [data-preset=course]').click()
            text=t.locator('#receipt-4').text_content()
            assert all(x in text for x in ('linear_not_consumed','use_after_move','Wasm returned 3'))
        if n==5:
            t.locator('#l5-presets [data-preset=loop]').click()
            t.locator('#l5-clock [data-val=test]').click()
            assert '42,000' in t.locator('#receipt-5').text_content()
            t.locator('#l5-clock [data-val=live]').click()
            assert '1,000,000' in t.locator('#receipt-5').text_content()
        if n==7:
            for op,out in [('upper','GRACE'),('size','grace2'),('rev','ecarg')]:
                el.locator(f'[data-val={op}]').click()
                assert out in t.locator('#receipt-7').text_content()
        if n==8:
            t.locator('#l8-presets [data-preset=course]').click()
            assert 'scope ends  = 5 ms' in t.locator('#l8-code').text_content()
            t.locator('#l8-cancel').uncheck()
            assert 'scope ends  = 50 ms' in t.locator('#l8-code').text_content()
        t.locator(f'#lesson-{n} .question').evaluate_all("""qs=>qs.forEach(q=>{
           q.querySelectorAll('.opt').forEach(b=>b.click());
           q.querySelector('.opt[data-letter="'+q.dataset.correct+'"]').click();
        })""")
    t.reload()
    assert '50 / 50' in t.locator('#score').text_content()
    for w in [320,390,768,1100,1440]:
        t.set_viewport_size(dict(width=w,height=800))
        for i in range(11):
            name='lesson-'+str(i) if i else 'overview'
            t.goto(url+'#'+name)
            t.locator('#'+name).wait_for(state='visible')
            assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,name)
    assert not errors,errors
    b.close()
    print('Passed 10 labs, 50 quizzes, progress and 55 viewport checks.')
