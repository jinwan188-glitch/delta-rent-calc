import { useState, useMemo, useEffect } from 'react';
import './App.css';

const RATIO = 36;
const HELMET_PRICE = 2;
const ARMOR_PRICE = 3;
const AWM_PRICE = 0.9;

export default function App() {
  const [mAmount, setMAmount] = useState('');
  const [safebox, setSafebox] = useState('');
  const [stamina, setStamina] = useState('');
  const [weight, setWeight] = useState('');
  const [helmet, setHelmet] = useState('');
  const [armor, setArmor] = useState('');
  const [awm, setAWM] = useState('');
  const [knife, setKnife] = useState('');
  const [showResult, setShowResult] = useState(false);

  const result = useMemo(() => {
    const mM = parseFloat(mAmount) || 0;
    const cH = parseFloat(helmet) || 0;
    const cA = parseFloat(armor) || 0;
    const cW = parseFloat(awm) || 0;
    const mp = (mM * 100) / RATIO;
    const hp = cH * HELMET_PRICE;
    const ap = cA * ARMOR_PRICE;
    const wp = cW * AWM_PRICE;
    return {
      total: mp + hp + ap + wp,
      has: mM > 0 || cH > 0 || cA > 0 || cW > 0,
    };
  }, [mAmount, helmet, armor, awm]);

  useEffect(() => {
    setShowResult(false);
  }, [mAmount, safebox, stamina, weight, helmet, armor, awm, knife]);

  return (
    <div className="app">
      <div className="big-title">主页私信上架</div>
      <div className="header">专业估价 · 安全可靠</div>

      {/* 哈夫币 | 安全箱 */}
      <div className="card">
        <div className="row-2">
          <div className="f">
            <span className="f-label">哈夫币 (M)</span>
            <div className="input-row">
              <input type="number" className="input input-suf" placeholder="数量" value={mAmount} onChange={e => setMAmount(e.target.value)} />
              <span className="suf">M</span>
            </div>
          </div>
          <div className="f">
            <span className="f-label">安全箱</span>
            <div className="sel-wrap">
              <select className="sel" value={safebox} onChange={e => setSafebox(e.target.value)}>
                <option value="">无</option>
                <option value="基础1×2">基础 1×2</option>
                <option value="进阶2×2">进阶 2×2</option>
                <option value="高级2×3">高级 2×3</option>
                <option value="顶级3×3">顶级 3×3</option>
              </select>
              <div className="sel-arrow" />
            </div>
          </div>
        </div>
      </div>

      {/* 体力 | 负重 */}
      <div className="card">
        <div className="row-2">
          <div className="f">
            <span className="f-label">体力等级</span>
            <div className="sel-wrap">
              <select className="sel" value={stamina} onChange={e => setStamina(e.target.value)}>
                <option value="">无</option>
                {[1,2,3,4,5,6,7].map(n => <option key={n} value={n}>Lv.{n}</option>)}
              </select>
              <div className="sel-arrow" />
            </div>
          </div>
          <div className="f">
            <span className="f-label">负重等级</span>
            <div className="sel-wrap">
              <select className="sel" value={weight} onChange={e => setWeight(e.target.value)}>
                <option value="">无</option>
                {[1,2,3,4,5,6,7].map(n => <option key={n} value={n}>Lv.{n}</option>)}
              </select>
              <div className="sel-arrow" />
            </div>
          </div>
        </div>
      </div>

      {/* 六级头 | 六级甲 */}
      <div className="card">
        <div className="row-2">
          <div className="f">
            <span className="f-label">六级头</span>
            <div className="input-row">
              <input type="number" className="input input-suf" placeholder="数量" value={helmet} onChange={e => setHelmet(e.target.value)} />
              <span className="suf">个</span>
            </div>
          </div>
          <div className="f">
            <span className="f-label">六级甲</span>
            <div className="input-row">
              <input type="number" className="input input-suf" placeholder="数量" value={armor} onChange={e => setArmor(e.target.value)} />
              <span className="suf">个</span>
            </div>
          </div>
        </div>
      </div>

      {/* AWM | 刀皮 */}
      <div className="card">
        <div className="row-2">
          <div className="f">
            <span className="f-label">AWM子弹</span>
            <div className="input-row">
              <input type="number" className="input input-suf" placeholder="数量" value={awm} onChange={e => setAWM(e.target.value)} />
              <span className="suf">发</span>
            </div>
          </div>
          <div className="f">
            <span className="f-label">刀皮</span>
            <input type="text" className="input" placeholder="名称" value={knife} onChange={e => setKnife(e.target.value)} />
          </div>
        </div>
      </div>

      {/* 计算按钮 */}
      <button className="calc-btn" onClick={() => setShowResult(true)}>
        计算估值
      </button>

      {/* 弹窗 */}
      {showResult && (
        <div className="modal-overlay" onClick={() => setShowResult(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="res-label">账号估值</div>
            {result.has ? (
              <div className="res-price">¥ {result.total.toFixed(2)}</div>
            ) : (
              <p style={{color:'var(--muted)',fontSize:'.82rem',padding:'8px 0'}}>请在上方填写账号信息</p>
            )}
            <button className="modal-close" onClick={() => setShowResult(false)}>关闭</button>
          </div>
        </div>
      )}

      <footer className="footer">认证商行 · 企业认证 · 谨防私下交易</footer>
    </div>
  );
}
