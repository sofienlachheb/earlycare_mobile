import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Heart, Activity, AlertCircle, TrendingUp, Brain, Droplet, User, ChevronRight, ChevronLeft, CheckCircle, Info, Target, Calendar, Bell, Download, Sparkles, Apple, Bluetooth, WifiOff, Clock, Battery, Zap, BarChart3, X } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

// ─────────────────────────────────────────────
// حساب التقرير كـ HTML نصي يُحوّل إلى Blob
// ─────────────────────────────────────────────
const generateReport = (healthData, healthScore, biologicalAge, risks, bmi, hrAnalysis) => {
  const now = new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
  const getRiskLabel = (r) => r < 20 ? 'منخفض ✅' : r < 40 ? 'متوسط ⚠️' : 'مرتفع 🔴';

  return `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
<meta charset="UTF-8"/>
<style>
  body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background:#f0f4f8; color:#1e293b; margin:0; padding:30px; direction:rtl; }
  .page { max-width:750px; margin:0 auto; background:#fff; border-radius:16px; padding:40px; box-shadow:0 4px 24px rgba(0,0,0,0.08); }
  h1 { text-align:center; color:#0d9488; font-size:28px; margin-bottom:4px; }
  .subtitle { text-align:center; color:#64748b; margin-bottom:8px; }
  .date { text-align:center; color:#94a3b8; font-size:13px; margin-bottom:28px; }
  .section-title { color:#0d9488; font-size:18px; border-bottom:2px solid #e2e8f0; padding-bottom:6px; margin:24px 0 12px; }
  .row { display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #f1f5f9; }
  .row-label { color:#475569; }
  .row-value { font-weight:600; color:#1e293b; }
  .cards { display:flex; gap:12px; margin:16px 0; }
  .card { flex:1; background:#f8fafc; border-radius:12px; padding:16px; text-align:center; border:1px solid #e2e8f0; }
  .card-num { font-size:32px; font-weight:700; }
  .card-label { font-size:12px; color:#64748b; margin-top:4px; }
  .green { color:#16a34a; } .yellow { color:#ca8a04; } .red { color:#dc2626; } .teal { color:#0d9488; } .purple { color:#9333ea; } .orange { color:#ea580c; }
  .risk-bar-bg { background:#e2e8f0; border-radius:8px; height:12px; margin-top:6px; overflow:hidden; }
  .risk-bar { height:100%; border-radius:8px; }
  .risk-item { margin:10px 0; }
  .risk-name { display:flex; justify-content:space-between; font-weight:600; }
  .rec { background:#f0fdfa; border-left:4px solid #0d9488; padding:10px 14px; margin:8px 0; border-radius:0 8px 8px 0; font-size:14px; }
  .hr-box { background:#fef2f2; border:1px solid #fecaca; border-radius:12px; padding:16px; margin:16px 0; }
  .hr-box .section-title { color:#dc2626; border-color:#fecaca; }
  .footer { text-align:center; color:#94a3b8; font-size:12px; margin-top:32px; }
</style>
</head>
<body>
<div class="page">
  <h1>📊 تقرير الصحة الشامل</h1>
  <div class="subtitle">${healthData.name || 'المستخدم'}</div>
  <div class="date">تاريخ التقرير: ${now}</div>

  <!-- الملخص -->
  <div class="cards">
    <div class="card"><div class="card-num teal">${healthScore}</div><div class="card-label">درجة الصحة / 100</div></div>
    <div class="card"><div class="card-num purple">${biologicalAge}</div><div class="card-label">العمر الصحي</div></div>
    <div class="card"><div class="card-num orange">${bmi}</div><div class="card-label">BMI</div></div>
  </div>

  <!-- المعلومات الأساسية -->
  <div class="section-title">👤 المعلومات الأساسية</div>
  <div class="row"><span class="row-label">الاسم</span><span class="row-value">${healthData.name || '—'}</span></div>
  <div class="row"><span class="row-label">العمر</span><span class="row-value">${healthData.age} سنة</span></div>
  <div class="row"><span class="row-label">الجنس</span><span class="row-value">${healthData.gender === 'male' ? 'ذكر' : 'أنثى'}</span></div>
  <div class="row"><span class="row-label">الطول</span><span class="row-value">${healthData.height} سم</span></div>
  <div class="row"><span class="row-label">الوزن</span><span class="row-value">${healthData.weight} كجم</span></div>

  <!-- نمط الحياة -->
  <div class="section-title">🏃 نمط الحياة</div>
  <div class="row"><span class="row-label">التدخين</span><span class="row-value">${healthData.smoking ? 'نعم 🚬' : 'لا ✅'}</span></div>
  <div class="row"><span class="row-label">النشاط البدني</span><span class="row-value">${healthData.exerciseLevel === 'low' ? 'منخفض' : healthData.exerciseLevel === 'moderate' ? 'متوسط' : 'عالي'}</span></div>
  <div class="row"><span class="row-label">ساعات الرياضة أسبوعياً</span><span class="row-value">${healthData.exerciseHours} ساعة</span></div>

  <!-- التغذية والنوم -->
  <div class="section-title">🥗 التغذية والنوم</div>
  <div class="row"><span class="row-label">جودة التغذية</span><span class="row-value">${healthData.dietQuality === 'poor' ? 'ضعيف' : healthData.dietQuality === 'fair' ? 'مقبول' : healthData.dietQuality === 'good' ? 'جيد' : 'ممتاز'}</span></div>
  <div class="row"><span class="row-label">ساعات النوم</span><span class="row-value">${healthData.sleepHours} ساعة</span></div>
  <div class="row"><span class="row-label">مستوى التوتر</span><span class="row-value">${healthData.stressLevel}/10</span></div>
  <div class="row"><span class="row-label">أكواب الماء يومياً</span><span class="row-value">${healthData.waterIntake}</span></div>

  <!-- القياسات الحيوية -->
  <div class="section-title">🩺 القياسات الحيوية</div>
  <div class="row"><span class="row-label">ضغط الدم</span><span class="row-value">${healthData.bloodPressureSystolic}/${healthData.bloodPressureDiastolic} mmHg</span></div>
  <div class="row"><span class="row-label">الكوليسترول الكلي</span><span class="row-value">${healthData.cholesterolTotal} mg/dL</span></div>
  <div class="row"><span class="row-label">HDL</span><span class="row-value">${healthData.cholesterolHDL} mg/dL</span></div>
  <div class="row"><span class="row-label">LDL</span><span class="row-value">${healthData.cholesterolLDL} mg/dL</span></div>
  <div class="row"><span class="row-label">سكر الدم</span><span class="row-value">${healthData.bloodSugar} mg/dL</span></div>
  <div class="row"><span class="row-label">HbA1c</span><span class="row-value">${healthData.hba1c}%</span></div>
  <div class="row"><span class="row-label">محيط الخصر</span><span class="row-value">${healthData.waistCircumference} سم</span></div>

  <!-- نبض القلب -->
  ${hrAnalysis ? `
  <div class="hr-box">
    <div class="section-title">❤️ بيانات نبض القلب</div>
    <div class="row"><span class="row-label">المتوسط</span><span class="row-value">${hrAnalysis.average} نبضة/دقيقة</span></div>
    <div class="row"><span class="row-label">الأدنى</span><span class="row-value">${hrAnalysis.min} نبضة/دقيقة</span></div>
    <div class="row"><span class="row-label">الأعلى</span><span class="row-value">${hrAnalysis.max} نبضة/دقيقة</span></div>
    <div class="row"><span class="row-label">التباين (HRV)</span><span class="row-value">${hrAnalysis.variability} bpm</span></div>
    <div class="row"><span class="row-label">الحالة</span><span class="row-value">${hrAnalysis.status.text}</span></div>
  </div>` : ''}

  <!-- المخاطر -->
  <div class="section-title">📈 تقييم المخاطر الصحية</div>
  <div class="risk-item">
    <div class="risk-name"><span>أمراض القلب والأوعية الدموية</span><span>${getRiskLabel(risks.cardiovascular)} (${risks.cardiovascular}%)</span></div>
    <div class="risk-bar-bg"><div class="risk-bar" style="width:${risks.cardiovascular}%;background:${risks.cardiovascular<20?'#16a34a':risks.cardiovascular<40?'#ca8a04':'#dc2626'}"></div></div>
  </div>
  <div class="risk-item">
    <div class="risk-name"><span>السكري النوع 2</span><span>${getRiskLabel(risks.diabetes)} (${risks.diabetes}%)</span></div>
    <div class="risk-bar-bg"><div class="risk-bar" style="width:${risks.diabetes}%;background:${risks.diabetes<20?'#16a34a':risks.diabetes<40?'#ca8a04':'#dc2626'}"></div></div>
  </div>
  <div class="risk-item">
    <div class="risk-name"><span>الإجهاد التأكسدي</span><span>${getRiskLabel(risks.oxidativeStress)} (${risks.oxidativeStress}%)</span></div>
    <div class="risk-bar-bg"><div class="risk-bar" style="width:${risks.oxidativeStress}%;background:${risks.oxidativeStress<20?'#16a34a':risks.oxidativeStress<40?'#ca8a04':'#dc2626'}"></div></div>
  </div>

  <!-- التوصيات -->
  <div class="section-title">🎯 توصيات مخصصة</div>
  ${healthData.smoking ? '<div class="rec">🚭 الإقلاع عن التدخين يخفض مخاطر القلب بنسبة 50% خلال 5 سنوات.</div>' : ''}
  ${healthData.exerciseLevel === 'low' ? '<div class="rec">🏋️ زيادة النشاط البدني — ممارسة 30 دقيقة يومياً تخفض مخاطر القلب بنسبة 25%.</div>' : ''}
  ${healthData.sleepHours < 7 ? '<div class="rec">😴 تحسين النوم — الهدف 7–8 ساعات يومياً.</div>' : ''}
  ${healthData.stressLevel > 7 ? '<div class="rec">🧘 إدارة التوتر — جرب التأمل أو اليوجا لتخفيض التوتر بنسبة 15%.</div>' : ''}
  ${parseFloat(bmi) > 25 ? '<div class="rec">⚖️ إدارة الوزن — خسارة 5–10% من الوزن تحسّن الصحة بشكل ملحوظ.</div>' : ''}
  ${(healthData.dietQuality === 'poor' || healthData.dietQuality === 'fair') ? '<div class="rec">🥦 تحسين التغذية — نظام غذائي غني بالفواكه والخضروات.</div>' : ''}

  <div class="footer">⚠️ هذا التقرير للاستعلام فقط وليس بديلاً عن الاستشارة الطبية المهنية.<br/>أنشئ بواسطة تطبيق الصحة الذكي</div>
</div>
</body>
</html>`;
};

const HealthApp = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [currentPage, setCurrentPage] = useState('profile');
  const [animateScore, setAnimateScore] = useState(false);

  // ─── Bluetooth / Heart Rate ───
  const [isConnected, setIsConnected] = useState(false);
  const [currentHeartRate, setCurrentHeartRate] = useState(null);
  const [heartRateHistory, setHeartRateHistory] = useState([]);
  const [deviceInfo, setDeviceInfo] = useState(null);
  const [batteryLevel, setBatteryLevel] = useState(null);
  const [demoMode, setDemoMode] = useState(false);
  const [btError, setBtError] = useState(null);   // رسالة الخطأ
  const [isConnecting, setIsConnecting] = useState(false);
  const bluetoothDeviceRef = useRef(null);
  const demoIntervalRef = useRef(null);

  // ─── Health Data ───
  const [healthData, setHealthData] = useState({
    name: '', age: 35, gender: 'male', height: 175, weight: 75,
    smoking: false, alcohol: 'none', exerciseLevel: 'moderate', exerciseHours: 4, exerciseTypes: [],
    dietQuality: 'good', sleepHours: 7, stressLevel: 6, waterIntake: 8,
    familyHistory: { heartDisease: false, diabetes: false, stroke: false, cancer: false },
    personalHistory: { hypertension: false, diabetes: false, heartDisease: false },
    bloodPressureSystolic: 120, bloodPressureDiastolic: 80,
    cholesterolTotal: 180, cholesterolHDL: 55, cholesterolLDL: 100,
    bloodSugar: 95, hba1c: 5.2, waistCircumference: 85
  });

  const updateHealthData = (field, value) =>
    setHealthData(prev => ({ ...prev, [field]: value }));

  // ─── Bluetooth ─── (works only outside sandbox; graceful fallback inside)
  const connectToDevice = useCallback(async () => {
    setBtError(null);
    if (!navigator.bluetooth) {
      setBtError('متصفحك لا يدعم Web Bluetooth.\nاستخدم Chrome أو Edge على حاسوب أو جهاز Android.');
      return;
    }
    setIsConnecting(true);
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ services: ['heart_rate'] }],
        optionalServices: ['battery_service']
      });
      const server = await device.gatt.connect();
      const service = await server.getPrimaryService('heart_rate');
      const characteristic = await service.getCharacteristic('heart_rate_measurement');
      await characteristic.startNotifications();

      const handler = (e) => {
        const hr = e.target.value.getUint8(1);
        setCurrentHeartRate(hr);
        setHeartRateHistory(prev => {
          const entry = {
            time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            bpm: hr
          };
          return [...prev, entry].slice(-50);
        });
      };
      characteristic.addEventListener('characteristicvaluechanged', handler);

      // بطارية
      try {
        const bs = await server.getPrimaryService('battery_service');
        const bc = await bs.getCharacteristic('battery_level');
        setBatteryLevel((await bc.readValue()).getUint8(0));
      } catch (_) { /* لا توجد خدمة بطارية */ }

      bluetoothDeviceRef.current = device;
      device.addEventListener('gattserverdisconnected', () => stopConnection());
      setDeviceInfo({ name: device.name || 'جهاز غير معروف' });
      setIsConnected(true);
    } catch (err) {
      setBtError('فشل الاتصال. تأكد أن الجهاز مقترن وأن Bluetooth مشغّل.');
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const stopConnection = useCallback(() => {
    if (bluetoothDeviceRef.current?.gatt?.connected) {
      try { bluetoothDeviceRef.current.gatt.disconnect(); } catch (_) {}
    }
    bluetoothDeviceRef.current = null;
    if (demoIntervalRef.current) { clearInterval(demoIntervalRef.current); demoIntervalRef.current = null; }
    setIsConnected(false);
    setCurrentHeartRate(null);
    setDeviceInfo(null);
    setBatteryLevel(null);
    setDemoMode(false);
    setBtError(null);
  }, []);

  // ─── Demo Mode ───
  const startDemo = useCallback(() => {
    stopConnection();
    setDemoMode(true);
    setIsConnected(true);
    setDeviceInfo({ name: 'ساعة تجريبية (Demo)' });
    setBatteryLevel(85);
    let base = 72, trend = 0;
    demoIntervalRef.current = setInterval(() => {
      trend += (Math.random() - 0.5) * 0.4;
      trend = Math.max(-6, Math.min(6, trend));
      const hr = Math.max(58, Math.min(105, Math.round(base + trend + (Math.random() * 6 - 3))));
      setCurrentHeartRate(hr);
      setHeartRateHistory(prev => {
        const entry = {
          time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          bpm: hr
        };
        return [...prev, entry].slice(-50);
      });
    }, 1800);
  }, [stopConnection]);

  useEffect(() => () => { if (demoIntervalRef.current) clearInterval(demoIntervalRef.current); }, []);

  // ─── Analysis helpers ───
  const calculateBMI = () => (healthData.weight / Math.pow(healthData.height / 100, 2)).toFixed(1);

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { text: 'نحافة', color: 'text-yellow-400' };
    if (bmi < 25)  return { text: 'طبيعي', color: 'text-green-400' };
    if (bmi < 30)  return { text: 'زيادة وزن', color: 'text-orange-400' };
    return { text: 'سمنة', color: 'text-red-400' };
  };

  const analyzeHeartRate = () => {
    if (heartRateHistory.length === 0) return null;
    const rates = heartRateHistory.map(h => h.bpm);
    const avg = rates.reduce((a, b) => a + b, 0) / rates.length;
    const min = Math.min(...rates);
    const max = Math.max(...rates);
    const stdDev = Math.sqrt(rates.reduce((s, r) => s + (r - avg) ** 2, 0) / rates.length);
    const getStatus = (bpm) => {
      if (bpm < 60)  return { text: 'منخفض', color: 'text-blue-400', note: 'قد يكون طبيعياً للرياضيين' };
      if (bpm <= 82) return { text: 'ممتاز', color: 'text-green-400', note: 'نبض قلب صحي ✅' };
      if (bpm <= 92) return { text: 'جيد', color: 'text-yellow-400', note: 'ضمن المعدل الطبيعي' };
      if (bpm <= 110) return { text: 'مرتفع قليلاً', color: 'text-orange-400', note: 'قد تحتاج استشارة طبية' };
      return { text: 'مرتفع', color: 'text-red-400', note: 'يُنصح بمراجعة الطبيب' };
    };
    return { average: Math.round(avg), min, max, variability: Math.round(stdDev), status: getStatus(avg) };
  };

  const calculateRisks = () => {
    const bmi = parseFloat(calculateBMI());
    const age = healthData.age;
    const hr = analyzeHeartRate();
    let cv = age * 0.3;
    if (healthData.smoking) cv += 15;
    if (healthData.familyHistory.heartDisease) cv += 10;
    if (bmi > 25) cv += (bmi - 25) * 1.5;
    if (healthData.bloodPressureSystolic > 140) cv += 12;
    if (healthData.exerciseLevel === 'low') cv += 8;
    if (healthData.exerciseLevel === 'high') cv -= 8;
    if (healthData.stressLevel > 7) cv += 5;
    if (hr) { if (hr.average > 80) cv += 5; if (hr.variability < 10) cv += 4; }
    cv = Math.max(5, Math.min(75, cv));

    let db = age * 0.4;
    if (healthData.familyHistory.diabetes) db += 15;
    if (bmi > 25) db += (bmi - 25) * 2;
    if (healthData.waistCircumference > 90) db += 10;
    if (healthData.bloodSugar > 100) db += 8;
    if (healthData.exerciseLevel === 'low') db += 10;
    db = Math.max(5, Math.min(75, db));

    let ox = age * 0.25;
    if (healthData.smoking) ox += 12;
    if (healthData.stressLevel > 7) ox += 8;
    if (healthData.sleepHours < 7) ox += 6;
    if (healthData.dietQuality === 'poor') ox += 10;
    if (healthData.exerciseLevel === 'high') ox -= 8;
    if (hr && hr.variability < 15) ox += 5;
    ox = Math.max(10, Math.min(70, ox));

    return { cardiovascular: Math.round(cv), diabetes: Math.round(db), oxidativeStress: Math.round(ox) };
  };

  const calculateHealthScore = () => {
    const r = calculateRisks();
    let s = Math.round(100 - (r.cardiovascular + r.diabetes + r.oxidativeStress) / 3);
    if (isConnected && heartRateHistory.length > 10) s += 2;
    return Math.min(100, s);
  };

  const calculateBiologicalAge = () => {
    const hs = calculateHealthScore();
    return Math.round(healthData.age + ((100 - hs) / 10) - 2);
  };

  const getRiskLevel = (risk) => {
    if (risk < 20) return { text: 'منخفض', color: 'text-green-400', barColor: 'bg-green-500' };
    if (risk < 40) return { text: 'متوسط', color: 'text-yellow-400', barColor: 'bg-yellow-500' };
    return { text: 'مرتفع', color: 'text-red-400', barColor: 'bg-red-500' };
  };

  useEffect(() => {
    if (currentPage === 'analysis') { setAnimateScore(true); setTimeout(() => setAnimateScore(false), 1000); }
  }, [currentPage]);

  // ─── Download Report ───
  const downloadReport = () => {
    const risks = calculateRisks();
    const healthScore = calculateHealthScore();
    const biologicalAge = calculateBiologicalAge();
    const bmi = calculateBMI();
    const hrAnalysis = analyzeHeartRate();
    const html = generateReport(healthData, healthScore, biologicalAge, risks, bmi, hrAnalysis);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `تقرير_صحي_${healthData.name || 'المستخدم'}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // ─────────────────────────────────────────────
  // SUB-COMPONENTS
  // ─────────────────────────────────────────────
  const steps = [
    { title: 'المعلومات الأساسية', icon: User },
    { title: 'نمط الحياة', icon: Activity },
    { title: 'التغذية والنوم', icon: Droplet },
    { title: 'التاريخ الطبي', icon: Heart },
    { title: 'القياسات الحيوية', icon: Brain }
  ];

  // ─── RiskCard ───
  const RiskCard = ({ title, icon: Icon, risk, average, color, details }) => {
    const level = getRiskLevel(risk);
    return (
      <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-600/40">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-slate-700"><Icon className={color} size={24} /></div>
            <div>
              <h3 className="text-white font-bold text-lg">{title}</h3>
              <span className={`text-sm ${level.color} font-medium`}>{level.text}</span>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${level.color}`}>{risk}%</div>
            <div className="text-xs text-gray-400">المعدل: {average}%</div>
          </div>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden mb-4">
          <div className={`h-full ${level.barColor} transition-all duration-1000`} style={{ width: `${risk}%` }} />
        </div>
        <div className="space-y-1">
          {details.map((d, i) => <p key={i} className="text-sm text-gray-300">{d}</p>)}
        </div>
      </div>
    );
  };

  // ─── HeartRateMonitor ───
  const HeartRateMonitor = () => {
    const hrAnalysis = analyzeHeartRate();
    return (
      <div className="bg-gradient-to-br from-red-500/10 to-pink-500/10 border-2 border-red-500/30 rounded-2xl p-6 mb-6">
        {/* title row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <h2 className="text-xl font-bold text-red-300 flex items-center gap-2">
            <Heart className="animate-pulse" size={24} /> مراقبة نبض القلب المباشر
          </h2>
          {!isConnected ? (
            <div className="flex flex-wrap gap-2">
              <button onClick={connectToDevice} disabled={isConnecting}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 disabled:from-gray-600 disabled:to-gray-600 text-white rounded-xl font-bold transition-all text-sm">
                <Bluetooth size={18} />{isConnecting ? 'جاري الاتصال...' : 'ربط ساعة ذكية'}
              </button>
              <button onClick={startDemo}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white rounded-xl font-bold transition-all text-sm">
                <Sparkles size={18} />وضع تجريبي
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              {batteryLevel && <div className="flex items-center gap-1 text-green-400 text-sm"><Battery size={16} />{batteryLevel}%</div>}
              <button onClick={stopConnection} className="flex items-center gap-1 px-3 py-1.5 bg-red-500/20 border border-red-500/40 text-red-300 rounded-lg hover:bg-red-500/30 transition-all text-sm">
                <WifiOff size={16} />قطع الاتصال
              </button>
            </div>
          )}
        </div>

        {/* error banner */}
        {btError && (
          <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-4">
            <AlertCircle className="text-red-400 flex-shrink-0 mt-0.5" size={20} />
            <div className="flex-1">
              <p className="text-red-300 text-sm whitespace-pre-line">{btError}</p>
            </div>
            <button onClick={() => setBtError(null)}><X className="text-gray-500 hover:text-gray-300" size={18} /></button>
          </div>
        )}

        {/* idle state */}
        {!isConnected && (
          <div className="text-center py-8">
            <Bluetooth className="mx-auto mb-3 text-gray-500" size={52} />
            <p className="text-gray-400 mb-1">لم يتم الاتصال بجهاز بعد</p>
            <p className="text-gray-500 text-sm mb-4">اضغط على "ربط ساعة ذكية" أو جرّب الوضع التجريبي</p>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 max-w-lg mx-auto mb-5">
              <p className="text-blue-300 text-xs text-center">
                💡 Web Bluetooth يعمل فقط على <strong>Chrome / Edge</strong> وعلى جهاز حقيقي (لا يعمل على iOS Safari)<br/>
                للتجربة الفورية استخدم زر <strong>"وضع تجريبي"</strong>
              </p>
            </div>
            <div className="flex justify-center gap-3 flex-wrap">
              {['Apple Watch','Mi Band','Fitbit','Samsung'].map(n => (
                <div key={n} className="bg-slate-800/50 rounded-lg px-3 py-2 text-center">
                  <span className="text-xs text-gray-400">{n}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* connected state */}
        {isConnected && (
          <div>
            <div className="flex items-center gap-2 text-sm mb-4">
              <CheckCircle className="text-green-400" size={16} />
              <span className="text-gray-400">متصل بـ: <span className="text-white font-bold">{deviceInfo?.name}</span></span>
              {demoMode && <span className="px-2 py-0.5 bg-purple-500/20 border border-purple-500/40 text-purple-300 rounded-full text-xs font-bold">تجريبي</span>}
            </div>

            {/* cards row */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="bg-gradient-to-br from-red-600/20 to-pink-600/20 border border-red-500/40 rounded-xl p-4 text-center">
                <p className="text-gray-400 text-xs mb-1">النبض الحالي</p>
                <p className="text-5xl font-bold text-red-300 animate-pulse">{currentHeartRate || '—'}</p>
                <p className="text-gray-500 text-xs mt-1">نبضة/دقيقة</p>
              </div>
              <div className="bg-slate-800/50 border border-slate-600/40 rounded-xl p-4 text-center">
                <p className="text-gray-400 text-xs mb-1">المتوسط</p>
                <p className="text-5xl font-bold text-blue-300">{hrAnalysis?.average || '—'}</p>
                <p className={`text-xs mt-1 font-medium ${hrAnalysis?.status?.color || 'text-gray-500'}`}>{hrAnalysis?.status?.text || '—'}</p>
              </div>
              <div className="bg-slate-800/50 border border-slate-600/40 rounded-xl p-4 text-center">
                <p className="text-gray-400 text-xs mb-1">النطاق</p>
                <p className="text-3xl font-bold text-purple-300">{hrAnalysis ? `${hrAnalysis.min}–${hrAnalysis.max}` : '—'}</p>
                <p className="text-gray-500 text-xs mt-1">التباين: {hrAnalysis?.variability ?? '—'} bpm</p>
              </div>
            </div>

            {/* live chart */}
            {heartRateHistory.length > 1 && (
              <div className="bg-slate-800/30 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-white flex items-center gap-1"><TrendingUp size={16} /> المراقبة المباشرة</span>
                  <span className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12} /> {heartRateHistory.length} قراءة</span>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={heartRateHistory}>
                    <defs>
                      <linearGradient id="gHR" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.35}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="time" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 10 }} interval="preserveStartEnd" />
                    <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 11 }} domain={['dataMin - 5', 'dataMax + 5']} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: 8, color: '#e2e8f0' }} />
                    <Area type="monotone" dataKey="bpm" stroke="#ef4444" strokeWidth={2} fill="url(#gHR)" name="نبض القلب" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* status note */}
            {hrAnalysis && (
              <div className="bg-slate-800/50 rounded-xl p-3 border border-blue-500/20 flex items-start gap-2">
                <Info className="text-blue-400 flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-gray-300 text-sm">{hrAnalysis.status.note}</p>
                  {hrAnalysis.variability < 15 && <p className="text-yellow-400 text-xs mt-1">💡 تباين منخفض — قد يشير إلى إجهاد أو قلة نشاط.</p>}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // ─────────────────────────────────────────────
  // PROFILE PAGE
  // ─────────────────────────────────────────────
  const ProfilePage = () => {
    const progress = ((currentStep + 1) / steps.length) * 100;

    const dietButtons = [
      { value: 'poor',      label: 'ضعيف',  active: 'bg-red-500/20 border-red-500 text-red-300' },
      { value: 'fair',      label: 'مقبول',  active: 'bg-yellow-500/20 border-yellow-500 text-yellow-300' },
      { value: 'good',      label: 'جيد',    active: 'bg-teal-500/20 border-teal-500 text-teal-300' },
      { value: 'excellent', label: 'ممتاز',  active: 'bg-green-500/20 border-green-500 text-green-300' }
    ];

    const renderStep = () => {
      switch (currentStep) {
        case 0: return (
          <div className="space-y-5">
            <div>
              <label className="block text-teal-200 mb-2 font-medium">الاسم الكامل</label>
              <input type="text" value={healthData.name} onChange={e => updateHealthData('name', e.target.value)}
                className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-4 text-white focus:border-teal-400 focus:outline-none" placeholder="أدخل اسمك..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-teal-200 mb-2 font-medium">العمر</label>
                <input type="number" value={healthData.age} onChange={e => updateHealthData('age', parseInt(e.target.value))}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-4 text-white focus:border-teal-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-teal-200 mb-2 font-medium">الجنس</label>
                <select value={healthData.gender} onChange={e => updateHealthData('gender', e.target.value)}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-4 text-white focus:border-teal-400 focus:outline-none">
                  <option value="male">ذكر</option><option value="female">أنثى</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-teal-200 mb-2 font-medium">الطول (سم)</label>
                <input type="number" value={healthData.height} onChange={e => updateHealthData('height', parseInt(e.target.value))}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-4 text-white focus:border-teal-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-teal-200 mb-2 font-medium">الوزن (كجم)</label>
                <input type="number" value={healthData.weight} onChange={e => updateHealthData('weight', parseInt(e.target.value))}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-4 text-white focus:border-teal-400 focus:outline-none" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/30 rounded-xl p-5 flex items-center justify-between">
              <div><div className="text-gray-400 text-sm">BMI</div><div className="text-3xl font-bold text-white">{calculateBMI()}</div></div>
              <span className={`px-4 py-1.5 rounded-full bg-slate-700 font-bold ${getBMICategory(calculateBMI()).color}`}>{getBMICategory(calculateBMI()).text}</span>
            </div>
          </div>
        );
        case 1: return (
          <div className="space-y-5">
            <div>
              <label className="block text-teal-200 mb-2 font-medium">هل تدخن؟</label>
              <div className="grid grid-cols-2 gap-3">
                {[{ val: false, label: 'لا', on: 'bg-green-500/20 border-green-500 text-green-300' },
                  { val: true,  label: 'نعم', on: 'bg-red-500/20 border-red-500 text-red-300' }].map(({ val, label, on }) => (
                  <button key={String(val)} onClick={() => updateHealthData('smoking', val)}
                    className={`p-4 rounded-xl border-2 transition-all ${healthData.smoking === val ? on : 'bg-slate-700/50 border-slate-600 text-gray-400'}`}>{label}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-teal-200 mb-2 font-medium">مستوى النشاط البدني</label>
              <div className="grid grid-cols-3 gap-3">
                {[{ v: 'low', l: 'منخفض' }, { v: 'moderate', l: 'متوسط' }, { v: 'high', l: 'عالي' }].map(({ v, l }) => (
                  <button key={v} onClick={() => updateHealthData('exerciseLevel', v)}
                    className={`p-4 rounded-xl border-2 transition-all ${healthData.exerciseLevel === v ? 'bg-teal-500/20 border-teal-500 text-teal-300' : 'bg-slate-700/50 border-slate-600 text-gray-400'}`}>{l}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-teal-200 mb-2 font-medium">ساعات الرياضة الأسبوعية: {healthData.exerciseHours} ساعة</label>
              <input type="range" min="0" max="20" value={healthData.exerciseHours} onChange={e => updateHealthData('exerciseHours', parseInt(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-500" />
            </div>
          </div>
        );
        case 2: return (
          <div className="space-y-5">
            <div>
              <label className="block text-teal-200 mb-2 font-medium">جودة النظام الغذائي</label>
              <div className="grid grid-cols-2 gap-3">
                {dietButtons.map(({ value, label, active }) => (
                  <button key={value} onClick={() => updateHealthData('dietQuality', value)}
                    className={`p-4 rounded-xl border-2 transition-all ${healthData.dietQuality === value ? active : 'bg-slate-700/50 border-slate-600 text-gray-400'}`}>{label}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-teal-200 mb-2 font-medium">ساعات النوم: {healthData.sleepHours} ساعة</label>
              <input type="range" min="4" max="12" value={healthData.sleepHours} onChange={e => updateHealthData('sleepHours', parseInt(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-500" />
            </div>
            <div>
              <label className="block text-teal-200 mb-2 font-medium">مستوى التوتر: {healthData.stressLevel}/10</label>
              <input type="range" min="1" max="10" value={healthData.stressLevel} onChange={e => updateHealthData('stressLevel', parseInt(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-500" />
            </div>
            <div>
              <label className="block text-teal-200 mb-2 font-medium">أكواب الماء: {healthData.waterIntake}</label>
              <input type="range" min="1" max="15" value={healthData.waterIntake} onChange={e => updateHealthData('waterIntake', parseInt(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-500" />
            </div>
          </div>
        );
        case 3: return (
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-bold text-teal-300 mb-3">التاريخ العائلي</h3>
              {Object.entries({ heartDisease: 'أمراض القلب', diabetes: 'السكري', stroke: 'سكتة دماغية', cancer: 'سرطان' }).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl mb-2">
                  <span className="text-white">{label}</span>
                  <button onClick={() => updateHealthData('familyHistory', { ...healthData.familyHistory, [key]: !healthData.familyHistory[key] })}
                    className={`w-11 h-6 rounded-full transition-all relative ${healthData.familyHistory[key] ? 'bg-red-500' : 'bg-slate-600'}`}>
                    <div className={`w-4.5 h-4.5 bg-white rounded-full absolute top-0.5 transition-all ${healthData.familyHistory[key] ? 'left-5.5' : 'left-0.5'}`} style={{ width: 18, left: healthData.familyHistory[key] ? 21 : 2 }} />
                  </button>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-lg font-bold text-teal-300 mb-3">التاريخ الشخصي</h3>
              {Object.entries({ hypertension: 'ضغط دم مرتفع', diabetes: 'سكري', heartDisease: 'أمراض قلب' }).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl mb-2">
                  <span className="text-white">{label}</span>
                  <button onClick={() => updateHealthData('personalHistory', { ...healthData.personalHistory, [key]: !healthData.personalHistory[key] })}
                    className={`w-11 h-6 rounded-full transition-all relative ${healthData.personalHistory[key] ? 'bg-red-500' : 'bg-slate-600'}`}>
                    <div className="w-4.5 h-4.5 bg-white rounded-full absolute top-0.5 transition-all" style={{ width: 18, left: healthData.personalHistory[key] ? 21 : 2 }} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
        case 4: return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-teal-200 mb-1 text-sm">ضغط الدم الانقباضي</label>
                <input type="number" value={healthData.bloodPressureSystolic} onChange={e => updateHealthData('bloodPressureSystolic', parseInt(e.target.value))}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-3 text-white focus:border-teal-400 focus:outline-none" /></div>
              <div><label className="block text-teal-200 mb-1 text-sm">ضغط الدم الانبساطي</label>
                <input type="number" value={healthData.bloodPressureDiastolic} onChange={e => updateHealthData('bloodPressureDiastolic', parseInt(e.target.value))}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-3 text-white focus:border-teal-400 focus:outline-none" /></div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div><label className="block text-teal-200 mb-1 text-sm">الكوليسترول الكلي</label>
                <input type="number" value={healthData.cholesterolTotal} onChange={e => updateHealthData('cholesterolTotal', parseInt(e.target.value))}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-3 text-white focus:border-teal-400 focus:outline-none" /></div>
              <div><label className="block text-teal-200 mb-1 text-sm">HDL</label>
                <input type="number" value={healthData.cholesterolHDL} onChange={e => updateHealthData('cholesterolHDL', parseInt(e.target.value))}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-3 text-white focus:border-teal-400 focus:outline-none" /></div>
              <div><label className="block text-teal-200 mb-1 text-sm">LDL</label>
                <input type="number" value={healthData.cholesterolLDL} onChange={e => updateHealthData('cholesterolLDL', parseInt(e.target.value))}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-3 text-white focus:border-teal-400 focus:outline-none" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-teal-200 mb-1 text-sm">سكر الدم (mg/dL)</label>
                <input type="number" value={healthData.bloodSugar} onChange={e => updateHealthData('bloodSugar', parseInt(e.target.value))}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-3 text-white focus:border-teal-400 focus:outline-none" /></div>
              <div><label className="block text-teal-200 mb-1 text-sm">HbA1c (%)</label>
                <input type="number" step="0.1" value={healthData.hba1c} onChange={e => updateHealthData('hba1c', parseFloat(e.target.value))}
                  className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-3 text-white focus:border-teal-400 focus:outline-none" /></div>
            </div>
            <div><label className="block text-teal-200 mb-1 text-sm">محيط الخصر (سم)</label>
              <input type="number" value={healthData.waistCircumference} onChange={e => updateHealthData('waistCircumference', parseInt(e.target.value))}
                className="w-full bg-slate-700/50 border-2 border-teal-500/30 rounded-xl p-3 text-white focus:border-teal-400 focus:outline-none" /></div>
          </div>
        );
        default: return null;
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 p-4 md:p-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-500/20 rounded-full mb-3">
              <Sparkles className="text-teal-400" size={18} /><span className="text-teal-300 font-medium text-sm">تحليل صحي متقدم</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-1">ملفك الصحي الشامل</h1>
            <p className="text-gray-400 text-sm">قم بملء البيانات للحصول على تقييم صحي دقيق</p>
          </div>

          {/* progress icons */}
          <div className="flex justify-between mb-2 px-1">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center" style={{ width: '18%' }}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 transition-all ${i <= currentStep ? 'bg-teal-500 text-white' : 'bg-slate-700 text-gray-500'}`}>
                  <step.icon size={20} />
                </div>
                <span className={`text-xs text-center leading-tight ${i <= currentStep ? 'text-teal-300' : 'text-gray-600'}`}>{step.title}</span>
              </div>
            ))}
          </div>
          <div className="h-1.5 bg-slate-700 rounded-full mb-6 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>

          {/* form card */}
          <div className="bg-slate-800/60 rounded-2xl p-6 mb-5 border border-teal-500/20">
            <h2 className="text-xl font-bold text-white mb-5">{steps[currentStep].title}</h2>
            {renderStep()}
          </div>

          {/* nav buttons */}
          <div className="flex gap-3">
            {currentStep > 0 && (
              <button onClick={() => setCurrentStep(p => p - 1)} className="flex items-center gap-1 px-5 py-2.5 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-all">
                <ChevronRight size={18} />السابق
              </button>
            )}
            {currentStep < steps.length - 1 ? (
              <button onClick={() => setCurrentStep(p => p + 1)} className="flex-1 flex items-center justify-center gap-1 px-5 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all font-bold">
                التالي <ChevronLeft size={18} />
              </button>
            ) : (
              <button onClick={() => setCurrentPage('analysis')} className="flex-1 flex items-center justify-center gap-1 px-5 py-2.5 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:from-green-600 hover:to-teal-600 transition-all font-bold">
                <CheckCircle size={18} />عرض التحليل
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ─────────────────────────────────────────────
  // ANALYSIS PAGE
  // ─────────────────────────────────────────────
  const AnalysisPage = () => {
    const risks = calculateRisks();
    const healthScore = calculateHealthScore();
    const biologicalAge = calculateBiologicalAge();
    const bmi = parseFloat(calculateBMI());

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 p-4 md:p-6">
        <div className="max-w-5xl mx-auto">
          {/* header */}
          <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">تحليلك الصحي الشامل</h1>
              <p className="text-gray-400 text-sm">تقييم دقيق لحالتك الصحية</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setCurrentPage('profile')} className="flex items-center gap-1 px-4 py-2 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-all text-sm">
                <ChevronRight size={16} />تعديل البيانات
              </button>
              <button onClick={downloadReport} className="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all text-sm font-bold">
                <Download size={16} />تحميل التقرير
              </button>
            </div>
          </div>

          {/* heart rate monitor */}
          <HeartRateMonitor />

          {/* score cards */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-teal-500/20 to-cyan-500/20 border border-teal-500/40 rounded-2xl p-5 text-center">
              <div className="text-gray-400 text-sm mb-1">درجة الصحة</div>
              <div className={`text-5xl font-bold text-teal-300 ${animateScore ? 'animate-pulse' : ''}`}>{healthScore}<span className="text-xl text-gray-500">/100</span></div>
              <div className="flex justify-center gap-0.5 my-2">{[...Array(10)].map((_, i) => <div key={i} className={`w-6 h-1.5 rounded-full ${i < healthScore / 10 ? 'bg-teal-400' : 'bg-slate-600'}`} />)}</div>
              <div className="text-teal-300 text-sm font-medium">{healthScore >= 80 ? 'ممتاز' : healthScore >= 60 ? 'جيد جداً' : healthScore >= 40 ? 'جيد' : 'يحتاج تحسين'}</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/40 rounded-2xl p-5 text-center">
              <div className="text-gray-400 text-sm mb-1">العمر الصحي</div>
              <div className="text-5xl font-bold text-purple-300">{biologicalAge}</div>
              <div className="text-xs text-gray-500 my-1">عمرك الحقيقي: {healthData.age}</div>
              <div className={`text-sm font-medium ${biologicalAge < healthData.age ? 'text-green-400' : 'text-orange-400'}`}>
                {biologicalAge < healthData.age ? `أصغر بـ ${healthData.age - biologicalAge} سنوات 🎉` : biologicalAge > healthData.age ? `أكبر بـ ${biologicalAge - healthData.age} سنوات` : 'مساوٍ'}
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border border-orange-500/40 rounded-2xl p-5 text-center">
              <div className="text-gray-400 text-sm mb-1">التحسين المحتمل</div>
              <div className="text-5xl font-bold text-orange-300">+{Math.min(30, Math.round((100 - healthScore) * 0.6))}</div>
              <div className="text-xs text-gray-500 my-1">نقاط إضافية</div>
              <div className="text-orange-300 text-sm font-medium">قابل للتحقيق 💪</div>
            </div>
          </div>

          {/* risks */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-teal-300 mb-4 flex items-center gap-2"><TrendingUp size={22} />مخاطر صحية رئيسية</h2>
            <div className="grid gap-4">
              <RiskCard title="أمراض القلب والأوعية الدموية" icon={Heart} risk={risks.cardiovascular} average={35} color="text-red-400"
                details={[`💡 الإيجابيات: ${!healthData.smoking ? 'عدم تدخين' : 'تدخين'}${healthData.exerciseLevel !== 'low' ? '، رياضة منتظمة' : ''}`,
                          `⚠️ للتحسين: ${healthData.stressLevel > 7 ? 'تقليل التوتر ' : ''}${healthData.sleepHours < 7 ? 'تحسين النوم' : 'حافظ على نمطك'}`]} />
              <RiskCard title="السكري النوع 2" icon={Droplet} risk={risks.diabetes} average={28} color="text-blue-400"
                details={[`💡 التأثير: ${healthData.familyHistory.diabetes ? 'تاريخ عائلي ⚠️' : 'لا تاريخ عائلي ✅'} | BMI: ${calculateBMI()}`,
                          `🎯 الإجراء: ${risks.diabetes > 25 ? 'فحص سكر كل 6 أشهر' : 'فحص سنوي كافٍ'}`]} />
              <RiskCard title="الإجهاد التأكسدي" icon={Brain} risk={risks.oxidativeStress} average={42} color="text-purple-400"
                details={[`💡 العوامل: التوتر (${healthData.stressLevel}/10) | النوم (${healthData.sleepHours}ساعة) | التغذية`,
                          `✨ للتحسين: ${healthData.stressLevel > 6 ? 'الاسترخاء ' : ''}${healthData.dietQuality !== 'excellent' ? 'تحسين التغذية' : 'تغذية ممتازة ✅'}`]} />
            </div>
          </div>

          {/* recommendations */}
          <div className="bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/30 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-teal-300 mb-4 flex items-center gap-2"><Target size={22} />توصيات مخصصة</h2>
            <div className="grid md:grid-cols-2 gap-3">
              {healthData.exerciseLevel === 'low' && (
                <div className="bg-slate-800/50 rounded-xl p-4 border border-teal-500/20 flex items-start gap-3">
                  <Activity className="text-teal-400 flex-shrink-0" size={22} />
                  <div><h3 className="text-white font-bold text-sm mb-1">زيادة النشاط البدني</h3><p className="text-gray-400 text-xs">30 دقيقة يومياً تخفض مخاطر القلب بنسبة 25%</p></div>
                </div>
              )}
              {healthData.sleepHours < 7 && (
                <div className="bg-slate-800/50 rounded-xl p-4 border border-purple-500/20 flex items-start gap-3">
                  <Calendar className="text-purple-400 flex-shrink-0" size={22} />
                  <div><h3 className="text-white font-bold text-sm mb-1">تحسين النوم</h3><p className="text-gray-400 text-xs">الهدف 7–8 ساعات يومياً</p></div>
                </div>
              )}
              {healthData.smoking && (
                <div className="bg-slate-800/50 rounded-xl p-4 border border-red-500/20 flex items-start gap-3">
                  <AlertCircle className="text-red-400 flex-shrink-0" size={22} />
                  <div><h3 className="text-white font-bold text-sm mb-1">الإقلاع عن التدخين</h3><p className="text-gray-400 text-xs">يخفض مخاطر القلب بنسبة 50% خلال 5 سنوات</p></div>
                </div>
              )}
              {bmi > 25 && (
                <div className="bg-slate-800/50 rounded-xl p-4 border border-orange-500/20 flex items-start gap-3">
                  <TrendingUp className="text-orange-400 flex-shrink-0" size={22} />
                  <div><h3 className="text-white font-bold text-sm mb-1">إدارة الوزن</h3><p className="text-gray-400 text-xs">خسارة 5–10% من الوزن تحسّن صحتك بشكل ملحوظ</p></div>
                </div>
              )}
              {healthData.stressLevel > 7 && (
                <div className="bg-slate-800/50 rounded-xl p-4 border border-cyan-500/20 flex items-start gap-3">
                  <Brain className="text-cyan-400 flex-shrink-0" size={22} />
                  <div><h3 className="text-white font-bold text-sm mb-1">إدارة التوتر</h3><p className="text-gray-400 text-xs">التأمل أو اليوجا يخفضان التوتر 15%</p></div>
                </div>
              )}
              {(healthData.dietQuality === 'poor' || healthData.dietQuality === 'fair') && (
                <div className="bg-slate-800/50 rounded-xl p-4 border border-green-500/20 flex items-start gap-3">
                  <Apple className="text-green-400 flex-shrink-0" size={22} />
                  <div><h3 className="text-white font-bold text-sm mb-1">تحسين التغذية</h3><p className="text-gray-400 text-xs">نظام غذائي غني بالفواكه والخضروات</p></div>
                </div>
              )}
              {isConnected && heartRateHistory.length > 5 && (
                <div className="bg-slate-800/50 rounded-xl p-4 border border-green-500/20 flex items-start gap-3">
                  <CheckCircle className="text-green-400 flex-shrink-0" size={22} />
                  <div><h3 className="text-white font-bold text-sm mb-1">مراقبة ممتازة ✅</h3><p className="text-gray-400 text-xs">استمر في المراقبة المستمرة عبر ساعتك الذكية</p></div>
                </div>
              )}
            </div>
            <div className="mt-5 flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all font-bold text-sm">
                <Target size={18} />احصل على خطة شخصية
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-all text-sm">
                <Bell size={18} />تفعيل التذكيرات
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return currentPage === 'profile' ? <ProfilePage /> : <AnalysisPage />;
};

export default HealthApp;
