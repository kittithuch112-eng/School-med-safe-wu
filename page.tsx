'use client';

import { useMemo, useState } from 'react';

type Symptom = { id: string; label: string; icon: string; questions: string[] };
type RequestRecord = { id: string; date: string; symptom: string; status: string; note: string };

const symptoms: Symptom[] = [
  { id: 'fever', label: 'มีไข้ / ตัวร้อน', icon: '🌡️', questions: ['เริ่มมีอาการตั้งแต่เมื่อใด', 'มีหนาวสั่นหรือไม่', 'มีผื่นหรือหายใจลำบากร่วมด้วยหรือไม่'] },
  { id: 'headache', label: 'ปวดศีรษะ', icon: '🤕', questions: ['เริ่มปวดเมื่อใด', 'ปวดรุนแรงหรือเกิดขึ้นฉับพลันหรือไม่', 'มีอาเจียน คอแข็ง หรือหมดสติหรือไม่'] },
  { id: 'stomach', label: 'ปวดท้อง', icon: '🩺', questions: ['ปวดบริเวณใด', 'ปวดรุนแรงขึ้นหรือไม่', 'มีอาเจียนหรือถ่ายเป็นเลือดหรือไม่'] },
  { id: 'cough', label: 'ไอ / เจ็บคอ', icon: '😷', questions: ['เริ่มมีอาการเมื่อใด', 'มีหายใจลำบากหรือเจ็บหน้าอกหรือไม่', 'มีไข้ร่วมด้วยหรือไม่'] },
  { id: 'allergy', label: 'น้ำมูก / จาม', icon: '🤧', questions: ['มีผื่นหรือหน้าบวมร่วมด้วยหรือไม่', 'มีหายใจลำบากหรือเสียงหวีดหรือไม่', 'เริ่มมีอาการเมื่อใด'] },
  { id: 'pain', label: 'ปวดเมื่อย', icon: '🦵', questions: ['ปวดบริเวณใด', 'เกิดจากอุบัติเหตุหรือไม่', 'มีบวมผิดรูปหรือเดินลงน้ำหนักไม่ได้หรือไม่'] },
  { id: 'nausea', label: 'คลื่นไส้ / อาเจียน', icon: '🤢', questions: ['อาเจียนกี่ครั้ง', 'ดื่มน้ำได้หรือไม่', 'มีเลือดปนหรือปวดท้องรุนแรงหรือไม่'] },
  { id: 'wound', label: 'แผล / บาดเจ็บ', icon: '🩹', questions: ['เกิดเหตุอย่างไร', 'เลือดออกมากหรือไม่', 'มีแผลลึกหรือสงสัยกระดูกหักหรือไม่'] }
];

const emergencySigns = ['หมดสติหรือปลุกไม่ตื่น', 'หายใจลำบาก / หายใจผิดปกติ', 'ชัก', 'เลือดออกมากหรือหยุดไม่ได้', 'หน้าบวม ลิ้นบวม หรือสงสัยแพ้รุนแรง', 'เจ็บหน้าอกรุนแรง'];

export default function Home() {
  const [view, setView] = useState<'home'|'assessment'|'result'|'profile'|'history'|'help'>('home');
  const [selected, setSelected] = useState<Symptom | null>(null);
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [allergy, setAllergy] = useState('unknown');
  const [allergyDetail, setAllergyDetail] = useState('');
  const [severity, setSeverity] = useState('mild');
  const [answers, setAnswers] = useState<Record<string,string>>({});
  const [redFlags, setRedFlags] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [records, setRecords] = useState<RequestRecord[]>([]);
  const [studentId, setStudentId] = useState('DEMO-001');

  const emergency = redFlags.length > 0 || severity === 'severe';
  const validProfile = Number(age) > 0 && Number(age) < 100 && Number(weight) > 0 && Number(weight) < 300;
  const assessmentStatus = useMemo(() => emergency ? 'URGENT' : allergy !== 'no' || !validProfile ? 'REVIEW' : 'ADULT_REVIEW', [emergency, allergy, validProfile]);

  function beginAssessment(item: Symptom) {
    setSelected(item); setAnswers({}); setRedFlags([]); setSeverity('mild'); setSubmitted(false); setView('assessment');
  }
  function submitAssessment() {
    if (!selected) return;
    const id = `DEMO-${Date.now().toString().slice(-6)}`;
    const status = emergency ? 'ส่งต่อด่วน' : 'รอผู้รับผิดชอบตรวจสอบ';
    setRecords(prev => [{ id, date: new Date().toLocaleString('th-TH'), symptom: selected.label, status, note: 'ข้อมูลตัวอย่างในโหมดทดลอง' }, ...prev]);
    setSubmitted(true); setView('result');
  }
  function reset() { setSelected(null); setView('home'); }

  return <main className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={reset} aria-label="กลับหน้าหลัก">
        <img className="school-logo" src="/phromkhiri-school-logo.jpeg" alt="ตราโรงเรียนพรหมคีรีพิทยาคม" />
        <span className="brand-copy">
          <b>School MedSafe</b>
          <small>STUDENT HEALTH PORTAL</small>
          <strong>โรงเรียนพรหมคีรีพิทยาคม</strong>
        </span>
      </button>
      <div className="topbar-right">
        <div className="sponsor-copy">
          <span>สนับสนุนโดย</span>
          <b>สำนักวิชาเภสัชศาสตร์</b>
          <strong>มหาวิทยาลัยวลัยลักษณ์</strong>
        </div>
        <img className="sponsor-logo" src="/walailak-pharmacy-logo.png" alt="ตราสำนักวิชาเภสัชศาสตร์ มหาวิทยาลัยวลัยลักษณ์" />
        <span className="demo-pill">DEMO MODE</span>
      </div>
    </header>

    <div className="notice"><span>ⓘ</span><span><b>ระบบสาธิต:</b> ข้อมูลยังไม่ถูกส่งไปฐานข้อมูล ห้ามกรอกข้อมูลสุขภาพจริงหรือใช้ระบบนี้เพื่อจ่ายยา</span></div>

    <div className="layout">
      <aside className="sidebar">
        <div className="student-card"><div className="avatar">น</div><div><b>นักเรียนตัวอย่าง</b><small>รหัส {studentId}</small></div></div>
        <nav className="nav-list" aria-label="เมนูหลัก">
          <button className={view==='home'?'active':''} onClick={reset}>⌂ <span>หน้าหลัก</span></button>
          <button className={view==='profile'?'active':''} onClick={()=>setView('profile')}>♙ <span>ข้อมูลสุขภาพ</span></button>
          <button className={view==='history'?'active':''} onClick={()=>setView('history')}>◷ <span>ประวัติการขอรับบริการ</span></button>
          <button className={view==='help'?'active':''} onClick={()=>setView('help')}>♡ <span>ขอความช่วยเหลือ</span></button>
        </nav>
        <div className="sidebar-note"><span>🛡️</span><b>Safety first</b><p>การจ่ายยาต้องมีผู้ใหญ่ที่โรงเรียนมอบหมายเป็นผู้ตรวจสอบและรับผิดชอบ</p></div>
      </aside>

      <section className="content">
        {view==='home' && <>
          <div className="page-heading"><div><p className="eyebrow">STUDENT PORTAL</p><h1>ห้องพยาบาลออนไลน์</h1><p className="muted">สวัสดี นักเรียน เลือกเมนูเพื่อเริ่มต้นใช้งาน</p></div><div className="date-chip">✦ ดูแลสุขภาพอย่างปลอดภัย</div></div>
          <div className="welcome-card"><div><span className="welcome-kicker">YOUR HEALTH MATTERS</span><h2>วันนี้รู้สึกไม่สบาย<br/>หรือมีอาการอะไรไหม?</h2><p>แจ้งอาการเพื่อให้ระบบช่วยเก็บข้อมูลเบื้องต้นและส่งต่อให้ผู้ดูแล</p><button className="primary-btn" onClick={()=>document.getElementById('symptom-list')?.scrollIntoView({behavior:'smooth'})}>เริ่มประเมินอาการ <span>→</span></button></div><div className="welcome-art">✚<span>♥</span></div></div>
          <div className="section-title" id="symptom-list"><div><h2>เลือกอาการที่พบ</h2><p className="muted">เลือกอาการที่ใกล้เคียงที่สุด</p></div><span className="step-label">STEP 01</span></div>
          <div className="symptom-grid">{symptoms.map(s=><button className="symptom-card" key={s.id} onClick={()=>beginAssessment(s)}><span className="symptom-icon">{s.icon}</span><b>{s.label}</b><span className="card-arrow">↗</span></button>)}</div>
          <div className="emergency-banner"><div className="emergency-icon">!</div><div><b>มีอาการรุนแรงหรือฉุกเฉิน?</b><p>อย่ารอกรอกข้อมูล เรียกครูหรือผู้ใหญ่ใกล้ตัวทันที</p></div><button onClick={()=>setView('help')}>ดูวิธีขอความช่วยเหลือ →</button></div>
        </>}

        {view==='assessment' && selected && <>
          <button className="back-link" onClick={reset}>← กลับหน้าหลัก</button>
          <div className="page-heading"><div><p className="eyebrow">HEALTH ASSESSMENT · STEP 02</p><h1>แบบประเมินอาการ</h1><p className="muted">ข้อมูลนี้ใช้เพื่อส่งต่อให้ผู้ดูแล ไม่ใช่การวินิจฉัยโรค</p></div></div>
          <div className="form-card"><div className="selected-symptom"><span>{selected.icon}</span><div><small>อาการที่เลือก</small><b>{selected.label}</b></div></div>
            <div className="form-section"><h3>ข้อมูลพื้นฐาน</h3><div className="form-grid"><label>อายุ (ปี)<input type="number" min="1" max="99" placeholder="เช่น 15" value={age} onChange={e=>setAge(e.target.value)}/></label><label>น้ำหนัก (กิโลกรัม)<input type="number" min="1" max="299" step="0.1" placeholder="เช่น 48" value={weight} onChange={e=>setWeight(e.target.value)}/></label></div><label>ประวัติแพ้ยา<select value={allergy} onChange={e=>setAllergy(e.target.value)}><option value="unknown">ไม่ทราบ / ยังไม่ได้ยืนยัน</option><option value="no">ยืนยันว่าไม่มีประวัติแพ้ยา</option><option value="yes">มีประวัติแพ้ยา</option></select></label>{allergy==='yes'&&<label>ระบุชื่อยาหรืออาการแพ้<textarea value={allergyDetail} onChange={e=>setAllergyDetail(e.target.value)} placeholder="ระบุเท่าที่ทราบ" rows={2}/></label>}</div>
            <div className="form-section"><h3>รายละเอียดอาการ</h3><label>ระดับอาการที่รู้สึก<select value={severity} onChange={e=>setSeverity(e.target.value)}><option value="mild">เล็กน้อย</option><option value="moderate">ปานกลาง</option><option value="severe">รุนแรง / ทนไม่ไหว</option></select></label>{selected.questions.map((q,i)=><label key={q}>{q}<input value={answers[String(i)]||''} onChange={e=>setAnswers(a=>({...a,[String(i)]:e.target.value}))} placeholder="พิมพ์คำตอบ (ถ้าทราบ)"/></label>)}</div>
            <div className="form-section danger-section"><h3>ตรวจสอบสัญญาณอันตราย</h3><p className="muted">เลือกทุกข้อที่กำลังเกิดขึ้น หากไม่มีให้เว้นว่าง</p>{emergencySigns.map(flag=><label className="check-row" key={flag}><input type="checkbox" checked={redFlags.includes(flag)} onChange={e=>setRedFlags(a=>e.target.checked?[...a,flag]:a.filter(x=>x!==flag))}/><span>{flag}</span></label>)}</div>
            <div className="form-actions"><button className="secondary-btn" onClick={reset}>ยกเลิก</button><button className="primary-btn" onClick={submitAssessment}>ส่งข้อมูลให้ผู้ดูแลตรวจสอบ →</button></div>
          </div>
        </>}

        {view==='result' && <>
          <div className="page-heading"><div><p className="eyebrow">ASSESSMENT RESULT</p><h1>รับข้อมูลเรียบร้อย</h1><p className="muted">ผลด้านล่างเป็นสถานะการส่งต่อในระบบสาธิต</p></div></div>
          <div className="result-card"><div className="result-icon">{emergency?'!':'✓'}</div><h2>{emergency?'ต้องขอความช่วยเหลือทันที':'รอผู้รับผิดชอบตรวจสอบ'}</h2><p>{emergency?'เรียกครูหรือผู้ใหญ่ใกล้ตัวทันที หากเป็นเหตุฉุกเฉินให้โทร 1669':'ข้อมูลอาการถูกเตรียมเพื่อส่งต่อให้ผู้รับผิดชอบ การประเมินผ่านระบบไม่ใช่การอนุมัติให้ใช้ยา'}</p><div className="result-detail"><span>อาการ</span><b>{selected?.label}</b><span>สถานะ</span><b>{emergency?'URGENT':'ADULT REVIEW REQUIRED'}</b><span>การจ่ายยา</span><b className="blocked">ยังไม่อนุญาต</b></div><div className="blocked-note">🛡️ นักเรียนไม่สามารถหยิบหรือรับประทานยาเองได้ ต้องมีผู้ใหญ่ที่โรงเรียนมอบหมายเป็นผู้รับผิดชอบ</div><button className="primary-btn full" onClick={reset}>กลับหน้าหลัก</button></div>
        </>}

        {view==='profile' && <><div className="page-heading"><div><p className="eyebrow">MY HEALTH PROFILE</p><h1>ข้อมูลสุขภาพ</h1><p className="muted">ข้อมูลตัวอย่างในโหมดสาธิต</p></div></div><div className="form-card"><label>รหัสนักเรียน<input value={studentId} onChange={e=>setStudentId(e.target.value)} /></label><div className="form-grid"><label>อายุ (ปี)<input value={age} onChange={e=>setAge(e.target.value)} type="number" placeholder="ยังไม่มีข้อมูล"/></label><label>น้ำหนัก (กก.)<input value={weight} onChange={e=>setWeight(e.target.value)} type="number" placeholder="ยังไม่มีข้อมูล"/></label></div><label>ประวัติแพ้ยา<select value={allergy} onChange={e=>setAllergy(e.target.value)}><option value="unknown">ไม่ทราบ / ยังไม่ได้ยืนยัน</option><option value="no">ไม่มีประวัติแพ้ยา</option><option value="yes">มีประวัติแพ้ยา</option></select></label>{allergy==='yes'&&<label>รายละเอียด<textarea value={allergyDetail} onChange={e=>setAllergyDetail(e.target.value)}/></label>}<div className="info-box">ข้อมูลในหน้านี้ยังไม่ถูกบันทึกลงฐานข้อมูล และไม่ควรใช้ข้อมูลสาธิตแทนเวชระเบียนจริง</div></div></>}

        {view==='history' && <><div className="page-heading"><div><p className="eyebrow">SERVICE HISTORY</p><h1>ประวัติการขอรับบริการ</h1><p className="muted">รายการตัวอย่างที่เกิดขึ้นระหว่างทดลองใช้งานหน้านี้</p></div></div>{records.length===0?<div className="empty-state"><span>◷</span><h3>ยังไม่มีรายการ</h3><p>เมื่อทดลองส่งแบบประเมิน รายการจะแสดงที่นี่ชั่วคราว</p></div>:<div className="history-list">{records.map(r=><div className="history-item" key={r.id}><div><b>{r.symptom}</b><small>{r.date} · {r.id}</small></div><span className={r.status==='ส่งต่อด่วน'?'status-danger':'status-wait'}>{r.status}</span></div>)}</div>}</>}

        {view==='help' && <><div className="page-heading"><div><p className="eyebrow">EMERGENCY SUPPORT</p><h1>ขอความช่วยเหลือ</h1><p className="muted">หากมีอาการฉุกเฉิน อย่ารอทำแบบประเมิน</p></div></div><div className="help-card"><div className="help-symbol">!</div><h2>เรียกครูหรือผู้ใหญ่ที่อยู่ใกล้ที่สุดทันที</h2><p>หากหมดสติ ชัก หายใจลำบาก แพ้รุนแรง หรือมีเลือดออกมาก ให้ขอความช่วยเหลือฉุกเฉิน</p><a href="tel:1669" className="call-button">โทร 1669</a><small>สายด่วนการแพทย์ฉุกเฉินประเทศไทย</small></div></>}

        <footer className="footer">School MedSafe · Student Health & Medication Safety <span>Prototype v1.0</span></footer>
      </section>
    </div>
  </main>;
}
