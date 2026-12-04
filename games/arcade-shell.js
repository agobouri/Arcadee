(() => {
  "use strict";
  (function() {
    const Orig = window.AudioContext || window.webkitAudioContext;
    if (!Orig) return;
    const ctxs = [];
    function Wrapped(...a) {
      const c = new Orig(...a);
      ctxs.push(c);
      return c;
    }
    Wrapped.prototype = Orig.prototype;
    try {
      Object.setPrototypeOf(Wrapped, Orig);
    } catch (e) {
    }
    window.AudioContext = Wrapped;
    if (window.webkitAudioContext) window.webkitAudioContext = Wrapped;
    let tag = null;
    function silentWav() {
      const n = 800, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, t) => {
        for (let i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i);
      };
      w(0, "RIFF");
      v.setUint32(4, 36 + n, true);
      w(8, "WAVE");
      w(12, "fmt ");
      v.setUint32(16, 16, true);
      v.setUint16(20, 1, true);
      v.setUint16(22, 1, true);
      v.setUint32(24, 8e3, true);
      v.setUint32(28, 8e3, true);
      v.setUint16(32, 1, true);
      v.setUint16(34, 8, true);
      w(36, "data");
      v.setUint32(40, n, true);
      b.fill(128, 44);
      let bin = "";
      b.forEach((x) => bin += String.fromCharCode(x));
      return "data:audio/wav;base64," + btoa(bin);
    }
    function unlock() {
      try {
        if (navigator.audioSession && navigator.audioSession.type !== "playback") navigator.audioSession.type = "playback";
      } catch (e) {
      }
      try {
        if (!tag) {
          tag = document.createElement("audio");
          tag.src = silentWav();
          tag.loop = true;
          tag.setAttribute("playsinline", "");
          tag.setAttribute("x-webkit-airplay", "deny");
          tag.preload = "auto";
          tag.volume = 0.01;
        }
        if (tag.paused) {
          const p = tag.play();
          if (p && p.catch) p.catch(() => {
          });
        }
      } catch (e) {
      }
      ctxs.forEach((c) => {
        try {
          if (c.state !== "running") c.resume();
        } catch (e) {
        }
      });
    }
    ["touchend", "click", "keydown", "pointerup"].forEach((ev) => addEventListener(ev, unlock, { capture: true, passive: true }));
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) ctxs.forEach((c) => {
        try {
          if (c.state !== "running") c.resume();
        } catch (e) {
        }
      });
    });
  })();
  const GUIDES = {
    "super-majed": {
      ar: { goal: "وصّل ماجد لباب البيت في آخر كل مرحلة قبل ما يخلص الوقت.", tips: ["اجمع التمر: كل ٥٠ تمرة = روح زيادة", "اضرب صناديق ؟ من تحت عشان تطلع التمر والدلّة", "الدلّة تخلي ماجد سوبر ويتحمّل ضربة وحدة", "نط فوق العقارب والضبّان عشان تقضي عليهم", "العلم في نص المرحلة نقطة تفتيش"], keys: [["← →", "المشي"], ["مسافة / ↑", "النط (اضغط أطول = نطة أعلى)"], ["P", "إيقاف"]], touch: [["◀ ▶", "المشي"], ["نط", "النط"]] },
      en: { goal: "Get Majed to the door at the end of every stage before the timer runs out.", tips: ["Collect dates: every 50 dates = an extra life", "Hit ? boxes from below to release dates and the dallah", "The dallah makes Majed Super so he can take one hit", "Stomp scorpions and lizards to defeat them", "The flag halfway through is a checkpoint"], keys: [["← →", "Walk"], ["Space / ↑", "Jump (hold for a higher jump)"], ["P", "Pause"]], touch: [["◀ ▶", "Walk"], ["JUMP", "Jump"]] }
    },
    "tamr-man": {
      ar: { goal: "كُل كل حبات الهيل في السوق عشان تنتقل للمستوى اللي بعده.", tips: ["فنجال القهوة يخليك تاكل الحشرات المطاردة لفترة", "العقرب والدبّاب والبعوضة والضب كل واحد يطاردك بطريقة مختلفة", "التمر اللي يطلع في النص يعطيك نقاط زيادة", "الممرات الجانبية توديك للجهة الثانية"], keys: [["الأسهم", "الحركة"], ["P", "إيقاف"]], touch: [["الدائرة", "اسحب أو اضغط باتجاه الحركة"], ["سحب", "اسحب على الشاشة لتغيير الاتجاه"]] },
      en: { goal: "Eat every cardamom seed in the souq to move on to the next level.", tips: ["A finjan of gahwa lets you eat the pests for a while", "Scorpion, fly, mosquito and lizard each chase you differently", "Dates that appear in the middle give bonus points", "Side tunnels wrap you to the other side"], keys: [["Arrows", "Move"], ["P", "Pause"]], touch: [["Disc", "Press toward the direction you want"], ["Swipe", "Swipe on the screen to turn"]] }
    },
    "midfaji": {
      ar: { goal: "خلّص على كل الحشرات بالطراطيع، وبعدين اطلع من الباب.", tips: ["حط الطرطوعة وابعد عن خط الانفجار", "كسّر جدران الطوب والبُسط عشان تلقى الهدايا", "الهدايا تزيد عدد الطراطيع وقوة الانفجار والسرعة", "الباب مخبّى تحت واحد من الجدران"], keys: [["الأسهم", "الحركة"], ["مسافة", "حط طرطوعة"], ["P", "إيقاف"]], touch: [["الدائرة", "الحركة"], ["زر الطرطوعة", "حط طرطوعة"]] },
      en: { goal: "Clear out every pest with firecrackers, then head for the door.", tips: ["Drop a firecracker and get out of the blast line", "Smash brick walls and carpet bales to find gifts", "Gifts add more firecrackers, a bigger blast and more speed", "The door is hidden under one of the walls"], keys: [["Arrows", "Move"], ["Space", "Drop a firecracker"], ["P", "Pause"]], touch: [["Disc", "Move"], ["Bomb button", "Drop a firecracker"]] }
    },
    "gird-altaif": {
      ar: { goal: "اطلع لفوق وارجع سلة ورد الطائف من القرد.", tips: ["نط فوق الحبحب المتدحرج عشان تاخذ نقاط", "المشعاب يخليك تكسّر الحبحب لفترة قصيرة", "ما تقدر تنط وانت على السلّم", "المكافأة تنقص مع الوقت: كل ما أسرع أحسن"], keys: [["← →", "المشي"], ["↑ ↓", "طلوع ونزول السلالم"], ["مسافة", "النط"], ["P", "إيقاف"]], touch: [["الدائرة", "المشي والسلالم"], ["نط", "النط"]] },
      en: { goal: "Climb to the top and take Majed's basket of Taif roses back from the monkey.", tips: ["Jump over rolling watermelons for points", "The cane lets you smash watermelons for a short time", "You can't jump while on a ladder", "The bonus drains over time, so faster is better"], keys: [["← →", "Walk"], ["↑ ↓", "Climb ladders"], ["Space", "Jump"], ["P", "Pause"]], touch: [["Disc", "Walk and climb"], ["JUMP", "Jump"]] }
    },
    "karak-man": {
      ar: { goal: "اركض أبعد مسافة ممكنة واجمع أكواب الكرك.", tips: ["غيّر المسار عشان تتفادى السيارات", "نط فوق المطبات والكراتين", "انزلق تحت لوحات التحويلة", "ترمس الكرك الذهبي يخليك ما تنصاد لفترة"], keys: [["← →", "تغيير المسار"], ["↑", "النط"], ["↓", "الانزلاق"], ["P", "إيقاف"]], touch: [["سحب يمين/يسار", "تغيير المسار"], ["سحب لفوق", "النط"], ["سحب لتحت", "الانزلاق"]] },
      en: { goal: "Run as far as you can and collect cups of karak.", tips: ["Switch lanes to dodge the cars", "Jump over bumps and boxes", "Slide under detour signs", "The golden karak thermos makes you unstoppable for a while"], keys: [["← →", "Change lane"], ["↑", "Jump"], ["↓", "Slide"], ["P", "Pause"]], touch: [["Swipe left/right", "Change lane"], ["Swipe up", "Jump"], ["Swipe down", "Slide"]] }
    },
    "sayahid-rider": {
      ar: { goal: "وصّل ذلولك لخط النهاية قدام الجماهير.", tips: ["نط من خلال الحلقات وتفادى ملامستها", "المشبّات لازم تنط فوقها", "الحلقات الصغيرة فيها صرّة فلوس", "كل شوط أسرع من اللي قبله"], keys: [["← →", "الحركة"], ["مسافة", "النط"], ["P", "إيقاف"]], touch: [["◀ ▶", "الحركة"], ["نط", "النط"]] },
      en: { goal: "Ride your camel to the finish line in front of the crowd.", tips: ["Jump through the hoops without touching them", "Jump over the fire bowls", "Small hoops carry money pouches", "Each lap is faster than the last"], keys: [["← →", "Move"], ["Space", "Jump"], ["P", "Pause"]], touch: [["◀ ▶", "Move"], ["JUMP", "Jump"]] }
    },
    "jarbou": {
      ar: { goal: "اركض بسرعة عبر الكثبان ووصّل جحرك في آخر كل منطقة.", tips: ["البذور الذهبية تحميك: إذا انضربت تطيح بدل ما تموت", "كل ١٠٠ بذرة = روح زيادة", "تكوّر وانت تركض عشان تكسر الأعداء", "الحلقات تحتاج سرعة عالية", "الأعلام نقاط تفتيش"], keys: [["← →", "الجري"], ["مسافة", "النط"], ["↓ وانت تركض", "التكوّر"], ["↓ واقف + نط", "انطلاقة دوّارة"], ["P", "إيقاف"]], touch: [["الدائرة", "الجري والتكوّر"], ["نط", "النط"]] },
      en: { goal: "Race across the dunes and reach your burrow at the end of every zone.", tips: ["Golden seeds protect you: a hit scatters them instead of killing you", "Every 100 seeds = an extra life", "Roll while running to break through enemies", "Loops need a lot of speed", "Flags are checkpoints"], keys: [["← →", "Run"], ["Space", "Jump"], ["↓ while running", "Roll"], ["↓ standing + Jump", "Spin launch"], ["P", "Pause"]], touch: [["Disc", "Run and roll"], ["JUMP", "Jump"]] }
    },
    "king-alnadheem": {
      ar: { goal: "سافر بالجيب من الرياض لجدة ووصّل نهاية كل مرحلة.", tips: ["البنزين ينقص: صدّم وانيت البنزين الأخضر", "الوانيتات تقطع عليك فجأة", "لا تطلع من الطريق وانتبه للمطبات", "التيربو أسرع بس أصعب في التحكم"], keys: [["← →", "التوجيه"], ["↑ / مسافة", "تيربو"], ["↓", "فرامل"], ["P", "إيقاف"]], touch: [["◀ ▶", "التوجيه"], ["تيربو / فرامل", "السرعة"]] },
      en: { goal: "Drive the family SUV from Riyadh to Jeddah and reach the end of every stage.", tips: ["Fuel runs out: bump the green fuel pickup", "Pickups cut in front of you without warning", "Stay on the road and watch the speed bumps", "Turbo is faster but harder to control"], keys: [["← →", "Steer"], ["↑ / Space", "Turbo"], ["↓", "Brake"], ["P", "Pause"]], touch: [["◀ ▶", "Steer"], ["TURBO / BRAKE", "Speed"]] }
    },
    "scrap-war": {
      ar: { goal: "اطرد جيش الخردة من القرية ودمّر دبابة الخردة في آخر كل مهمة.", tips: ["قرّب من الروبوت والرمي يصير خنجر", "فك الشيّاب: يعطونك رشاش ثقيل أو بندقية رش أو قنابل", "البراميل الحمراء تنفجر لما تضربها", "اركب الوانيت المدرع في نص المهمة"], keys: [["← →", "الحركة"], ["↑ / ↓", "التصويب لفوق / لتحت"], ["Z / مسافة", "رمي"], ["X", "نط"], ["C", "قنبلة"], ["P", "إيقاف"]], touch: [["الدائرة", "الحركة والتصويب"], ["رمي / نط / قنبلة", "الأزرار"]] },
      en: { goal: "Drive the Scrap Army out of the village and destroy the scrap tank at the end of every mission.", tips: ["Get close to a robot and you switch to the knife", "Free the elders for a heavy machine gun, spread gun or grenades", "Red barrels explode when shot", "Jump into the armored pickup mid-mission"], keys: [["← →", "Move"], ["↑ / ↓", "Aim up / down"], ["Z / Space", "Shoot"], ["X", "Jump"], ["C", "Grenade"], ["P", "Pause"]], touch: [["Disc", "Move and aim"], ["FIRE / JUMP / BOMB", "Buttons"]] }
    }
  };
  const T = {
    ar: {
      go: "ابدأ",
      pauseL: "إيقاف",
      resumeL: "كمّل",
      choose: "اختر طريقة اللعب",
      freeDesc: "ابدأ من أي مرحلة وتنقّل بينها",
      speedDesc: "كل المراحل بالترتيب ضد الوقت",
      pick: "اختر المرحلة",
      back: "رجوع",
      change: "تغيير الطريقة",
      modeNow: "طريقة اللعب",
      menu: "القائمة",
      guide: "ارشادات",
      free: "لعب حر",
      speed: "سباق الزمن",
      stages: "المراحل",
      stage: "المرحلة",
      goal: "الهدف",
      tips: "نصائح",
      keys: "الكيبورد",
      touch: "اللمس",
      startRun: "ابدأ السباق ▶",
      pb: "رقمك القياسي",
      top: "لوحة الصدارة",
      noRec: "ما فيه أرقام بعد. كن الأول!",
      freeOnly: "هذي اللعبة لعب حر فقط.",
      clear: "المرحلة {n} تمت!",
      allClear: "خلصت كل المراحل!",
      prev: "◀ السابقة",
      next: "التالية ▶",
      list: "المراحل",
      again: "من الأول",
      runDone: "خلصت السباق!",
      runLost: "خسرت السباق!",
      runLostSub: "السباق يرجع من المرحلة ١",
      newRun: "سباق جديد",
      newPB: "★ رقم قياسي جديد ★",
      nick: "اسمك",
      save: "سجّل",
      saved: "تم التسجيل ✓",
      lbOff: "لوحة الصدارة تشتغل لما تلعب من موقع آركيدي.",
      lbRead: "تقدر تشوف الأرقام، بس التسجيل للأعضاء.",
      time: "الوقت",
      daily: "تحدي اليوم",
      dailyNote: "خلّص المرحلة بأسرع وقت. كل محاولة تبدأ من الصفر، وأفضل وقت لك هو اللي ينحسب.",
      dailyDone: "خلصت التحدي!",
      dailyLost: "راحت المحاولة!",
      dailyLostSub: "جرّب مرة ثانية، الوقت يبدأ من الصفر.",
      tryAgain: "حاول مرة ثانية",
      speedNote: "العب كل المراحل بالترتيب. الخسارة ترجعك للمرحلة ١.",
      close: "إغلاق",
      retry: "أعد المرحلة",
      you: "أنت"
    },
    en: {
      go: "START",
      pauseL: "Pause",
      resumeL: "Resume",
      choose: "Choose how to play",
      freeDesc: "Start at any stage and jump between them",
      speedDesc: "Every stage in order, against the clock",
      pick: "Choose a stage",
      back: "Back",
      change: "Change mode",
      modeNow: "Mode",
      menu: "Menu",
      guide: "HOW TO PLAY",
      free: "Free play",
      speed: "Speed run",
      stages: "Stages",
      stage: "Stage",
      goal: "Goal",
      tips: "Tips",
      keys: "Keyboard",
      touch: "Touch",
      startRun: "Start run ▶",
      pb: "Personal best",
      top: "Leaderboard",
      noRec: "No times yet. Be the first!",
      freeOnly: "This game is free play only.",
      clear: "Stage {n} clear!",
      allClear: "All stages clear!",
      prev: "◀ Previous",
      next: "Next ▶",
      list: "Stages",
      again: "From the top",
      runDone: "Run complete!",
      runLost: "Run lost!",
      runLostSub: "The run restarts from stage 1",
      newRun: "New run",
      newPB: "★ NEW PERSONAL BEST ★",
      nick: "Your name",
      save: "Save",
      saved: "Saved ✓",
      lbOff: "The leaderboard works when you play from the Arcadee site.",
      lbRead: "You can see the times; saving is for members.",
      time: "TIME",
      daily: "Daily challenge",
      dailyNote: "Clear the stage as fast as you can. Every attempt starts from zero; your best time counts.",
      dailyDone: "Challenge cleared!",
      dailyLost: "Attempt lost!",
      dailyLostSub: "Try again, the clock restarts from zero.",
      tryAgain: "Try again",
      speedNote: "Play every stage in order. Losing sends you back to stage 1.",
      close: "Close",
      retry: "Retry stage",
      you: "You"
    }
  };
  const CSS = `
html,body{overscroll-behavior:none}
#arcCol{display:flex;flex-direction:column;align-items:center;gap:8px;flex:none;margin-block:auto;max-width:100%}
body.arcScroll #app{overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch}
#arcGuide{touch-action:pan-y}
body.arcGOpen #pads,body.arcGOpen #pad{opacity:.12!important;pointer-events:none!important;transition:opacity .2s}
#arcFrame{position:relative;flex:none;display:grid;place-items:center;border-radius:14px;overflow:hidden}
#arcFrame.deco{background:linear-gradient(#ffffff0a 1px,transparent 1px) 0 0/22px 22px,linear-gradient(90deg,#ffffff0a 1px,transparent 1px) 0 0/22px 22px,radial-gradient(ellipse at 50% 120%,#ff3fa455,transparent 60%),linear-gradient(#2a0f4f,#160828);box-shadow:0 0 0 3px var(--y,#ffd400),6px 6px 0 3px #0008}
#arcFrame.deco.full #stage{border-radius:12px;box-shadow:none}
#arcFrame.bare{overflow:visible;border-radius:10px}
#arcRib,#arcBar,#arcGuide{box-sizing:border-box;flex:none;color:#fff;font-family:"Lalezar",system-ui,sans-serif;max-width:100%}
#arcRib *,#arcBar *,#arcGuide *{box-sizing:border-box}
#arcRib{display:flex;align-items:center;gap:8px;min-height:34px;visibility:hidden}
#arcRib.on{visibility:visible}
#arcRib.none{display:none}
#arcRib .chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 1px 3px;flex:1;min-width:0}
#arcRib .chips::-webkit-scrollbar{display:none}
.arcSt,.arcBtn,.arcGB,.arcPill,.arcStart{font-family:"Lalezar",system-ui,sans-serif;cursor:pointer;transition:transform .08s}
.arcSt{flex:none;display:flex;align-items:center;gap:6px;background:#1a0b33d9;color:#fff;border:2px solid #ffffff40;border-radius:10px;padding:3px 10px 3px 4px;font-size:14px;white-space:nowrap}
.arcSt b{flex:none;width:24px;height:24px;border-radius:7px;display:grid;place-items:center;background:var(--y,#ffd400);color:#2a0f4f;font-family:"Press Start 2P",monospace;font-size:9px;font-weight:normal}
.arcSt.cur{background:#ff3fa4;border-color:#fff;box-shadow:0 3px 0 #2a0f4f}
.arcSt.done b{background:#3dff7a}
.arcSt:not([disabled]):hover{transform:translateY(-1px)}
.arcSt[disabled]{opacity:.5;cursor:default}.arcSt.cur[disabled]{opacity:1}
.arcPill{flex:none;background:var(--y,#ffd400);color:#2a0f4f;border:2px solid #2a0f4f;border-radius:10px;font-size:14px;padding:3px 10px;box-shadow:0 3px 0 #2a0f4f;white-space:nowrap}
.arcPill.t{background:#0a2a14;color:#3dff7a;border-color:#3dff7a;font-family:"Press Start 2P",monospace;font-size:10px;direction:ltr;box-shadow:none}
#arcBar{display:flex;align-items:center;justify-content:center;gap:10px}
.arcGB{display:flex;align-items:center;justify-content:center;gap:10px;background:linear-gradient(#ff3fa4,#c4127a);color:#fff;font-size:17px;padding:6px 16px;border:2px solid #2a0f4f;border-radius:12px;box-shadow:0 4px 0 #2a0f4f;text-shadow:2px 2px 0 #2a0f4f}
.arcGB:active{transform:translateY(3px);box-shadow:0 1px 0 #2a0f4f}
.arcArrow{flex:none;width:0;height:0;border-left:9px solid transparent;border-right:9px solid transparent;border-top:12px solid var(--y,#ffd400);filter:drop-shadow(2px 2px 0 #2a0f4f);transition:transform .2s}
.arcGB.open .arcArrow{transform:rotate(180deg)}
.arcStart{display:flex;align-items:center;gap:7px;background:linear-gradient(#5a5f6e,#2c2f3a);color:#fff;border:2px solid #15161c;border-radius:999px;padding:5px 14px;font-family:"Press Start 2P",monospace;font-size:10px;letter-spacing:1px;box-shadow:0 4px 0 #15161c,inset 0 1px 0 #ffffff40}
.arcStart i{font-style:normal;font-size:12px;color:var(--y,#ffd400)}
.arcStart:active{transform:translateY(3px);box-shadow:0 1px 0 #15161c}
#arcGuide{display:none;background:#14072af2;border:3px solid var(--y,#ffd400);border-radius:14px;padding:10px 14px;font-size:13px;line-height:1.5;box-shadow:5px 5px 0 #0008}
#arcGuide.open{display:block}
#arcGuide .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:4px 18px}
#arcGuide h4{margin:6px 0 3px;color:var(--y,#ffd400);font-size:14px;font-weight:normal}
#arcGuide ul{margin:0;padding-inline-start:18px}
#arcGuide table{width:100%;border-collapse:collapse}
#arcGuide td{padding:3px 4px;border-bottom:1px dashed #ffffff22;vertical-align:top}
#arcGuide td:first-child{white-space:nowrap;width:1%}
.arcK{display:inline-block;background:#fff;color:#2a0f4f;border-radius:5px;padding:0 6px;box-shadow:0 2px 0 #2a0f4f;font-size:12px;direction:ltr}
.arcBtn{font-family:"Lalezar",system-ui,sans-serif;background:var(--y,#ffd400);color:#2a0f4f;border:2px solid #2a0f4f;border-radius:10px;font-size:16px;padding:6px 14px;box-shadow:3px 3px 0 #2a0f4f}
.arcBtn.alt{background:#fff}
.arcBtn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #2a0f4f}
.arcTime{font-family:"Press Start 2P",monospace;font-size:clamp(14px,3.5vw,20px);color:#3dff7a;text-shadow:2px 2px 0 #0a3a1a;direction:ltr}
.arcSmall{font-size:12px;color:#e8dcff;line-height:1.4}
.arcLB{list-style:none;margin:0;padding:0;font-size:13px;min-width:180px}
.arcLB li{display:flex;justify-content:space-between;gap:10px;padding:1px 6px;border-radius:6px}
.arcLB li.me{background:#ff3fa455}
.arcLB .t{font-family:"Press Start 2P",monospace;font-size:9px;direction:ltr;align-self:center}
.arcOv{position:absolute;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:10px;background:rgba(8,3,18,.8);backdrop-filter:blur(1px);font-family:"Lalezar",system-ui,sans-serif;color:#fff;overflow:auto}
.arcOv.hidden{display:none}
.arcOv .big{font-size:clamp(22px,5.5vw,42px);color:var(--y,#ffd400);text-shadow:3px 3px 0 #ff3fa4,5px 5px 0 #2a0f4f;line-height:1.1}
.arcOv .sub{font-size:clamp(14px,3.6vw,20px)}
.arcOv .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.arcOv input{font-family:inherit;font-size:16px;padding:4px 10px;border-radius:8px;border:2px solid #2a0f4f;width:150px;text-align:center}
.arcGo{font-family:"Lalezar",system-ui,sans-serif;cursor:pointer;font-size:clamp(22px,6vw,34px);color:#2a0f4f;background:radial-gradient(circle at 35% 30%,#fff6a0,var(--y,#ffd400) 55%,#e0a800);border:4px solid #2a0f4f;border-radius:999px;padding:.15em 1.4em;box-shadow:0 6px 0 #2a0f4f,0 0 0 6px #ffd40044;animation:arcPulse 1.1s ease-in-out infinite}
.arcGo:active{transform:translateY(4px);box-shadow:0 2px 0 #2a0f4f}
@keyframes arcPulse{50%{box-shadow:0 6px 0 #2a0f4f,0 0 0 14px #ffd40000}}
.arcModes{display:flex;gap:10px;flex-wrap:nowrap;justify-content:center;width:100%;max-width:480px}
.arcMode{font-family:"Lalezar",system-ui,sans-serif;cursor:pointer;border:3px solid #2a0f4f;border-radius:14px;padding:8px 10px;flex:1 1 0;min-width:0;max-width:230px;box-shadow:4px 4px 0 #2a0f4f;text-align:center;line-height:1.2}
.arcMode b{display:block;font-size:clamp(17px,4.6vw,24px);font-weight:normal}
.arcMode small{display:block;font-size:clamp(10px,2.8vw,12px);opacity:.85;margin-top:2px}
.arcMode.f{background:var(--y,#ffd400);color:#2a0f4f}
.arcMode.s{background:linear-gradient(#3dff7a,#12a84f);color:#06301a}
.arcMode:active{transform:translate(2px,2px);box-shadow:2px 2px 0 #2a0f4f}
#arcFS{position:absolute;right:6px;bottom:6px;z-index:45;width:30px;height:30px;padding:0;border:0;border-radius:8px;background:rgba(20,8,40,.55);cursor:pointer;box-shadow:0 0 0 1px #ffffff44}
#arcFS i{position:absolute;width:8px;height:8px;border:2px solid #fff}
#arcFS i:nth-child(1){left:6px;top:6px;border-right:0;border-bottom:0}#arcFS i:nth-child(2){right:6px;top:6px;border-left:0;border-bottom:0}
#arcFS i:nth-child(3){left:6px;bottom:6px;border-right:0;border-top:0}#arcFS i:nth-child(4){right:6px;bottom:6px;border-left:0;border-top:0}
#arcFS.on i:nth-child(1){border:2px solid #fff;border-left:0;border-top:0}#arcFS.on i:nth-child(2){border:2px solid #fff;border-right:0;border-top:0}
#arcFS.on i:nth-child(3){border:2px solid #fff;border-left:0;border-bottom:0}#arcFS.on i:nth-child(4){border:2px solid #fff;border-right:0;border-bottom:0}
#arcFS:active{transform:scale(.92)}
@media (pointer:coarse) and (orientation:landscape){#arcFS{right:auto;bottom:auto;top:6px;left:50%;margin-left:-15px}}
#rot{display:none!important}
body.arcImm #arcRib,body.arcImm #arcBar,body.arcImm #arcGuide{display:none!important}
body.arcImm #arcCol{margin-block:auto!important}
#arcChip{position:absolute;top:6px;left:50%;transform:translateX(-50%);z-index:30;font-family:"Press Start 2P",monospace;font-size:10px;color:#3dff7a;background:#000a;padding:4px 6px;border-radius:6px;direction:ltr;pointer-events:none;display:none}
.arcMob .screen [data-s="hint"],.arcMob .screen [data-s="keys"],.arcHideStart #bStart{display:none!important}
body.arcLand #arcRib.on{position:fixed;top:4px;left:50%;transform:translateX(-50%);width:min(560px,64vw);z-index:60}
body.arcLand #arcBar{position:fixed;bottom:8px;left:50%;transform:translateX(-50%);z-index:60}
body.arcLand #arcGuide{width:min(640px,80vw)}
`;
  const DAILY = (() => {
    try {
      const q = new URLSearchParams(location.search), d = q.get("daily");
      if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) return { key: "daily_" + d, stage: Math.max(0, parseInt(q.get("stage"), 10) || 0) };
    } catch (e) {
    }
    return null;
  })();
  let cfg = null, mode = null, sel = 0, run = null, LB = { ok: null, rows: [], can: null }, saved = false, begun = false, guideOpen = false, guidePaused = false, isPCv = false;
  const L = () => document.documentElement.lang === "en" ? "en" : "ar";
  const S = () => T[L()];
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };
  const fmt = (ms) => {
    ms = Math.max(0, Math.round(ms));
    const m = Math.floor(ms / 6e4), s = Math.floor(ms / 1e3) % 60, c = Math.floor(ms / 10) % 100;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s + "." + (c < 10 ? "0" : "") + c;
  };
  const lbId = () => DAILY ? DAILY.key : cfg.id;
  const pbKey = () => "arc_pb_" + lbId();
  const getPB = () => {
    try {
      return +localStorage.getItem(pbKey()) || 0;
    } catch (e) {
      return 0;
    }
  };
  const hasStages = () => !!(cfg && cfg.stages && cfg.stages.length > 1);
  const curStage = () => run ? run.i : sel;
  const isPaused = () => !!(cfg && cfg.paused && cfg.paused());
  const setPause = (v) => {
    try {
      cfg && cfg.pause && cfg.pause(v);
    } catch (e) {
    }
  };
  function post(m) {
    try {
      if (parent && parent !== window) parent.postMessage(m, location.origin);
    } catch (e) {
    }
  }
  addEventListener("message", (e) => {
    if (e.origin !== location.origin) return;
    const d = e.data;
    if (!d || !cfg || d.game !== lbId()) return;
    if (d.arc === "lb") {
      LB.ok = !!d.ok;
      LB.rows = Array.isArray(d.rows) ? d.rows : [];
      LB.can = d.canWrite;
      renderLB();
      renderOvLB();
    }
    if (d.arc === "lb_saved") {
      saved = !!d.ok;
      renderOvLB();
      post({ arc: "lb_get", game: lbId() });
    }
  });
  function askLB() {
    if (!cfg || !hasStages()) return;
    post({ arc: "lb_get", game: lbId() });
    setTimeout(() => {
      if (LB.ok === null) {
        LB.ok = false;
        renderLB();
      }
    }, 4e3);
  }
  let fsBtn = null, immersive = false, col, host, rib, ribPill, ribChips, frame, bar, guideBtn, startBtn, guide, ov, chip, lbBox = null;
  function build() {
    const st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    const stage = cfg.stageEl;
    col = el("div");
    col.id = "arcCol";
    stage.parentNode.insertBefore(col, stage);
    frame = el("div");
    frame.id = "arcFrame";
    col.appendChild(frame);
    frame.appendChild(stage);
    host = col.parentNode;
    rib = el("div");
    rib.id = "arcRib";
    ribPill = el("button", "arcPill");
    ribPill.onclick = () => showModes();
    ribChips = el("div", "chips");
    rib.append(ribPill, ribChips);
    col.insertBefore(rib, frame);
    if (!hasStages()) rib.classList.add("none");
    bar = el("div");
    bar.id = "arcBar";
    guideBtn = el("button", "arcGB");
    guideBtn.innerHTML = '<span class="t"></span><span class="arcArrow"></span>';
    guideBtn.onclick = () => toggleGuide();
    startBtn = el("button", "arcStart");
    startBtn.onclick = pressStart;
    bar.append(guideBtn);
    col.appendChild(bar);
    guide = el("div");
    guide.id = "arcGuide";
    col.appendChild(guide);
    ov = el("div", "arcOv hidden");
    stage.appendChild(ov);
    fsBtn = el("button");
    fsBtn.id = "arcFS";
    fsBtn.setAttribute("aria-label", "Full screen");
    fsBtn.innerHTML = "<i></i><i></i><i></i><i></i>";
    fsBtn.onclick = (e) => {
      e.stopPropagation();
      toggleFS();
    };
    stage.appendChild(fsBtn);
    ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, () => {
      if (!fsEl() && immersive && !inFrame) setImm(false);
      setTimeout(layout, 60);
    }));
    chip = el("div");
    chip.id = "arcChip";
    stage.appendChild(chip);
    if (hasStages()) document.body.classList.add("arcHideStart");
    new MutationObserver(() => {
      render();
      if (!ov.classList.contains("hidden") && ov._re) ov._re();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    addEventListener("resize", layout);
    addEventListener("keydown", (e) => {
      if (e.code === "Escape" && guideOpen) {
        toggleGuide(false);
      }
    }, true);
  }
  const inFrame = (() => {
    try {
      return parent !== window;
    } catch (e) {
      return true;
    }
  })();
  function fsEl() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }
  function setImm(on, fromParent) {
    if (on && guideOpen) toggleGuide(false);
    immersive = on;
    document.body.classList.toggle("arcImm", on);
    fsBtn && fsBtn.classList.toggle("on", on);
    if (inFrame && !fromParent) post({ arc: "fs", on });
    setTimeout(layout, 60);
    setTimeout(layout, 400);
  }
  addEventListener("message", (e) => {
    if (e.origin !== location.origin) return;
    const d = e.data;
    if (d && d.arc === "fsState" && !d.on && immersive) setImm(false, true);
  });
  function toggleFS() {
    if (inFrame) {
      setImm(!immersive);
      return;
    }
    if (immersive || fsEl()) {
      try {
        const ex = document.exitFullscreen || document.webkitExitFullscreen;
        if (fsEl() && ex) ex.call(document);
      } catch (e) {
      }
      setImm(false);
      return;
    }
    setImm(true);
    const t = document.documentElement;
    try {
      const req = t.requestFullscreen || t.webkitRequestFullscreen;
      if (req) {
        const p = req.call(t, { navigationUI: "hide" });
        if (p && p.then) p.then(() => {
          try {
            screen.orientation.lock("landscape").catch(() => {
            });
          } catch (e) {
          }
        }).catch(() => {
        });
      }
    } catch (e) {
    }
  }
  function toggleGuide(force) {
    const want = force == null ? !guideOpen : force;
    if (want === guideOpen) return;
    guideOpen = want;
    if (guideOpen) {
      if (begun && !isPaused()) {
        setPause(true);
        guidePaused = isPaused();
      } else guidePaused = false;
    } else if (guidePaused) {
      guidePaused = false;
      if (isPaused()) setPause(false);
    }
    const st = cfg.stageEl, top0 = st.getBoundingClientRect().top;
    guide.classList.toggle("open", guideOpen);
    guideBtn.classList.toggle("open", guideOpen);
    document.body.classList.toggle("arcGOpen", guideOpen);
    document.body.classList.toggle("arcScroll", guideOpen);
    if (guideOpen) {
      let fx = 0;
      for (const ch of host.children) {
        const cs = getComputedStyle(ch);
        if (cs.position === "fixed" && cs.display !== "none") {
          const r = ch.getBoundingClientRect();
          if (r.height > 0 && r.height < innerHeight / 2 && r.bottom >= innerHeight - 4) fx = Math.max(fx, r.height);
        }
      }
      for (const id of ["pads", "pad"]) {
        const p = document.getElementById(id);
        if (p && getComputedStyle(p).display !== "none") {
          const r = p.getBoundingClientRect();
          if (r.bottom >= innerHeight - 4) fx = Math.max(fx, r.height);
        }
      }
      host.style.paddingBottom = fx + 24 + "px";
      host.style.justifyContent = "flex-start";
      col.style.marginTop = "0px";
      col.style.marginBottom = "0px";
      const d = top0 - st.getBoundingClientRect().top;
      col.style.marginTop = d + "px";
    } else {
      host.scrollTop = 0;
      host.style.paddingBottom = "";
      if (col._mt != null) {
        col.style.marginTop = col._mt + "px";
        col.style.marginBottom = "0px";
      } else {
        host.style.justifyContent = "";
        col.style.marginTop = col.style.marginBottom = "";
      }
    }
    renderStart();
  }
  function pressStart() {
    if (guideOpen) toggleGuide(false);
    if (!begun || !ov.classList.contains("hidden") && ov._go) {
      if (ov._go) ov._go();
      else play();
      return;
    }
    setPause(!isPaused());
    guidePaused = false;
    renderStart();
  }
  function renderStart() {
    const s = S(), p = begun && isPaused();
    startBtn.innerHTML = "";
    startBtn.append(el("i", null, p || !begun ? "▶" : "❚❚"), document.createTextNode(p ? s.resumeL : begun ? s.pauseL : s.go));
    startBtn.title = "START";
  }
  function chipBtn(i) {
    const st = cfg.stages[i], locked = !!run;
    const cur = curStage() === i;
    const b = el("button", "arcSt" + (cur ? " cur" : "") + (run && i < run.i ? " done" : ""));
    b.append(el("b", null, String(i + 1)), document.createTextNode(st[L()]));
    if (locked) b.disabled = true;
    else b.onclick = () => {
      toggleGuide(false);
      if (begun) setPause(true);
      showReady(i);
    };
    return b;
  }
  function render() {
    if (!cfg) return;
    const s = S(), g = (GUIDES[cfg.id] || {})[L()];
    guideBtn.querySelector(".t").textContent = s.guide;
    guide.innerHTML = "";
    if (g) {
      const coarse = matchMedia("(pointer:coarse)").matches, cols = el("div", "cols"), a = el("div"), b = el("div");
      a.append(el("h4", null, s.goal), el("div", null, g.goal), el("h4", null, s.tips));
      const ul = el("ul");
      g.tips.forEach((t) => ul.appendChild(el("li", null, t)));
      a.appendChild(ul);
      const tbl = (title, rows) => {
        b.appendChild(el("h4", null, title));
        const t = el("table");
        rows.forEach(([k, d]) => {
          const tr = el("tr"), x = el("td"), y = el("td", null, d);
          x.appendChild(el("span", "arcK", k));
          tr.append(x, y);
          t.appendChild(tr);
        });
        b.appendChild(t);
      };
      if (coarse) {
        tbl(s.touch, g.touch);
        tbl(s.keys, g.keys);
      } else {
        tbl(s.keys, g.keys);
        tbl(s.touch, g.touch);
      }
      cols.append(a, b);
      guide.appendChild(cols);
    }
    rib.classList.toggle("on", hasStages() && !!mode && !DAILY);
    rib.classList.toggle("none", !hasStages() || !!DAILY);
    ribChips.innerHTML = "";
    if (hasStages()) {
      cfg.stages.forEach((_, i) => ribChips.appendChild(chipBtn(i)));
      ribPill.className = "arcPill" + (mode === "speed" ? " t" : "");
      ribPill.textContent = mode === "speed" ? "⏱ " + fmt(run ? run.t : 0) : s.free + " ⇄";
    }
    renderStart();
    renderTime();
    const c = ribChips.querySelector(".cur");
    if (c) c.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function renderLB() {
    if (!lbBox) return;
    const s = S();
    lbBox.innerHTML = "";
    const pb = getPB();
    lbBox.appendChild(el("div", "arcSmall", s.pb + ": " + (pb ? fmt(pb) : "--:--.--")));
    if (LB.ok === false) {
      lbBox.appendChild(el("div", "arcSmall", s.lbOff));
      return;
    }
    const ul = el("ul", "arcLB");
    if (!LB.rows.length) ul.appendChild(el("li", "arcSmall", LB.ok === null ? "…" : s.noRec));
    LB.rows.slice(0, 5).forEach((r, i) => {
      const li = el("li", r.me ? "me" : "");
      li.append(el("span", null, i + 1 + ". " + String(r.name || "?").slice(0, 12)), el("span", "t", fmt(r.ms)));
      ul.appendChild(li);
    });
    lbBox.appendChild(ul);
  }
  function renderTime() {
    const t = fmt(run ? run.t : 0);
    chip.style.display = run && run.active ? "block" : "none";
    chip.textContent = "⏱ " + t;
    if (mode === "speed") ribPill.textContent = "⏱ " + t;
  }
  function layout() {
    if (!cfg) return false;
    const vw = innerWidth, vh = innerHeight, coarse = matchMedia("(pointer:coarse)").matches, land = vw > vh;
    const pc = !coarse && vw >= 600, mland = coarse && land;
    isPCv = pc;
    document.body.classList.toggle("arcMob", !pc);
    document.body.classList.toggle("arcLand", mland);
    frame.className = pc ? "deco" : "bare";
    if (mland) {
      frame.style.width = frame.style.height = "";
      guide.style.maxHeight = "";
      guide.style.width = "";
      rib.style.width = "";
      return false;
    }
    const hudIn = cfg.hudEl && cfg.stageEl.contains(cfg.hudEl);
    const hudH = cfg.hudEl && !hudIn ? cfg.hudEl.offsetHeight + 8 : 0;
    const ribH = hasStages() && !immersive && !DAILY ? Math.max(rib.offsetHeight, 34) + 8 : 0;
    const barH = immersive ? 0 : (bar.offsetHeight || 44) + 8;
    let padsH = 0, fixH = 0;
    for (const ch of host.children) {
      if ([cfg.hudEl, col].includes(ch)) continue;
      const cs = getComputedStyle(ch);
      if (cs.display === "none" || cs.position === "absolute") continue;
      if (cs.position === "fixed") {
        const r = ch.getBoundingClientRect();
        if (r.height > 0 && r.height < vh / 2 && r.bottom >= vh - 4) fixH = Math.max(fixH, r.height);
        continue;
      }
      padsH += ch.offsetHeight + 10;
    }
    padsH += fixH;
    const gH = 0;
    guide.style.maxHeight = "";
    const avail = vh - hudH - ribH - barH - padsH - gH - (coarse ? 34 : 22);
    const a = cfg.aspect;
    let fw, fh, w, h;
    if (pc) {
      fw = Math.min(vw - 24, avail * 16 / 9, 1400);
      fw = Math.max(320, Math.floor(fw));
      fh = Math.floor(fw * 9 / 16);
      if (a >= 16 / 9 - 0.03) {
        w = fw;
        h = Math.round(fw / a);
        if (h > fh) {
          h = fh;
          w = Math.round(fh * a);
        }
      } else {
        h = fh - 20;
        w = Math.round(h * a);
      }
      frame.classList.toggle("full", a >= 16 / 9 - 0.03);
    } else {
      w = Math.min(vw - 16, Math.max(120, avail) * a);
      w = Math.max(200, Math.floor(w));
      h = Math.round(w / a);
      fw = w;
      fh = h;
    }
    frame.style.width = fw + "px";
    frame.style.height = fh + "px";
    cfg.stageEl.style.width = w + "px";
    cfg.stageEl.style.height = h + "px";
    const cw = Math.max(fw, Math.min(vw - 16, 340)) + "px";
    rib.style.width = cw;
    guide.style.width = cw;
    if (cfg.hudEl && !hudIn) cfg.hudEl.style.width = cw;
    if (coarse && !guideOpen && !immersive) placeCol(vh);
    else if (immersive) {
      host.style.justifyContent = "";
      col.style.marginTop = col.style.marginBottom = "";
      col._mt = null;
    } else if (!coarse && !guideOpen) {
      host.style.justifyContent = "";
      col.style.marginTop = col.style.marginBottom = "";
      col._mt = null;
    }
    return true;
  }
  function placeCol(vh) {
    host.style.justifyContent = "flex-start";
    col.style.marginTop = "0px";
    col.style.marginBottom = "0px";
    const hr = host.getBoundingClientRect(), cr = col.getBoundingClientRect(), hcs = getComputedStyle(host), gap = parseFloat(hcs.rowGap) || 0;
    let after = 0, fixH = 0, seen = false;
    for (const ch of host.children) {
      if (ch === col) {
        seen = true;
        continue;
      }
      const cs = getComputedStyle(ch);
      if (cs.display === "none" || cs.position === "absolute") continue;
      if (cs.position === "fixed") {
        const r = ch.getBoundingClientRect();
        if (r.height > 0 && r.height < vh / 2 && r.bottom >= vh - 4) fixH = Math.max(fixH, r.height);
        continue;
      }
      if (seen) after += ch.offsetHeight + gap;
    }
    const bottom = hr.bottom - (parseFloat(hcs.paddingBottom) || 0) - fixH;
    const ft = frame.getBoundingClientRect().top, ribSpace = ft - cr.top, blockH = cr.bottom - ft + after;
    const free = bottom - cr.top - blockH;
    const want = Math.max(ribSpace, Math.round(free * 0.34));
    const mt = Math.max(0, want - ribSpace);
    col.style.marginTop = mt + "px";
    col._mt = mt;
  }
  function ovShow(re, go) {
    ov._re = re || null;
    ov._go = go || null;
    ov.classList.remove("hidden");
    const m = document.getElementById("msg");
    if (m) m.textContent = "";
  }
  function hideOv() {
    ov.classList.add("hidden");
    ov.innerHTML = "";
    ov._re = ov._go = null;
    lbBox = null;
  }
  function modeButtons(box) {
    box.innerHTML = "";
    const s = S();
    const f = el("button", "arcMode f"), sp = el("button", "arcMode s");
    f.append(el("b", null, s.free), el("small", null, s.freeDesc));
    sp.append(el("b", null, "⏱ " + s.speed), el("small", null, s.speedDesc));
    f.onclick = () => {
      mode = "free";
      run = null;
      render();
      showReady(sel);
    };
    sp.onclick = () => {
      mode = "speed";
      run = null;
      render();
      showReady(0);
    };
    box.append(f, sp);
  }
  function showModes() {
    toggleGuide(false);
    if (begun) setPause(true);
    const draw = () => {
      const s = S();
      ov.innerHTML = "";
      ov.appendChild(el("div", "big", s.choose));
      const box = el("div", "arcModes");
      modeButtons(box);
      ov.appendChild(box);
      if (begun && mode) {
        const r = el("div", "row"), b = el("button", "arcBtn alt", s.back);
        b.onclick = () => {
          hideOv();
          setPause(false);
          renderStart();
        };
        r.appendChild(b);
        ov.appendChild(r);
      }
    };
    draw();
    ovShow(draw, null);
  }
  function showReady(i) {
    if (!hasStages()) {
      return;
    }
    sel = Math.max(0, Math.min(i, cfg.stages.length - 1));
    if (run && !run.active) run = null;
    render();
    const draw = () => {
      const s = S();
      ov.innerHTML = "";
      if (mode === "speed") {
        ov.append(el("div", "big", "⏱ " + s.speed), el("div", "sub", s.speedNote));
        lbBox = el("div");
        ov.appendChild(lbBox);
        renderLB();
        askLB();
      } else ov.append(el("div", "big", s.stage + " " + (sel + 1)), el("div", "sub", cfg.stages[sel][L()]));
      const go = el("button", "arcGo", "▶ " + (mode === "speed" ? s.startRun.replace("▶", "").trim() : s.go));
      go.onclick = goNow;
      ov.appendChild(go);
      const r = el("div", "row"), m = el("button", "arcBtn alt", s.change);
      m.onclick = showModes;
      r.appendChild(m);
      ov.appendChild(r);
    };
    draw();
    ovShow(draw, goNow);
  }
  function goNow() {
    if (mode === "daily") startDaily();
    else if (mode === "speed") startRun();
    else startStage(sel);
  }
  function showDaily() {
    toggleGuide(false);
    if (begun) setPause(true);
    mode = "daily";
    sel = Math.min(DAILY.stage, cfg.stages.length - 1);
    if (run && !run.active) run = null;
    const draw = () => {
      const s = S();
      ov.innerHTML = "";
      ov.append(el("div", "big", "🏆 " + s.daily), el("div", "sub", s.stage + " " + (sel + 1) + " · " + cfg.stages[sel][L()]), el("div", "arcSmall", s.dailyNote));
      lbBox = el("div");
      ov.appendChild(lbBox);
      renderLB();
      askLB();
      const go = el("button", "arcGo", "▶ " + s.go);
      go.onclick = startDaily;
      ov.appendChild(go);
    };
    draw();
    ovShow(draw, startDaily);
  }
  function startDaily() {
    mode = "daily";
    begun = true;
    run = { t: 0, i: sel, active: true, daily: true };
    saved = false;
    hideOv();
    toggleGuide(false);
    cfg.start(sel, false);
    render();
  }
  function startStage(i) {
    mode = "free";
    run = null;
    begun = true;
    sel = Math.max(0, Math.min(i, (cfg.stages || [1]).length - 1));
    hideOv();
    toggleGuide(false);
    cfg.start(sel, false);
    render();
  }
  function startRun() {
    mode = "speed";
    begun = true;
    run = { t: 0, i: 0, active: true };
    saved = false;
    hideOv();
    toggleGuide(false);
    cfg.start(0, false);
    render();
  }
  function play() {
    if (!hasStages()) {
      begun = true;
      hideOv();
      cfg.start(0, false);
      renderStart();
      return;
    }
    if (DAILY) {
      showDaily();
      return;
    }
    if (!mode) {
      showModes();
      return;
    }
    if (mode === "speed") showReady(0);
    else showReady(sel);
  }
  function cleared(i) {
    if (!cfg || !hasStages()) return false;
    const n = cfg.stages.length;
    if (run && run.active && run.daily) {
      finishRun();
      return true;
    }
    if (run && run.active) {
      if (i >= n - 1) {
        finishRun();
        return true;
      }
      run.i = i + 1;
      render();
      return false;
    }
    sel = i;
    showClear(i);
    return true;
  }
  function over() {
    if (run && run.active && run.daily) {
      run.active = false;
      const draw = () => {
        const s = S();
        ov.innerHTML = "";
        ov.append(el("div", "big", s.dailyLost), el("div", "sub", s.dailyLostSub), el("div", "arcTime", fmt(run.t)));
        const r = el("div", "row"), b = el("button", "arcBtn", s.tryAgain);
        b.onclick = showDaily;
        r.appendChild(b);
        ov.appendChild(r);
      };
      draw();
      ovShow(draw, showDaily);
      renderTime();
      return true;
    }
    if (run && run.active) {
      run.active = false;
      const draw = () => {
        const s = S();
        ov.innerHTML = "";
        ov.append(el("div", "big", s.runLost), el("div", "sub", s.runLostSub), el("div", "arcTime", fmt(run.t)));
        const r = el("div", "row"), b = el("button", "arcBtn", s.newRun);
        b.onclick = () => showReady(0);
        const m = el("button", "arcBtn alt", s.change);
        m.onclick = showModes;
        r.append(b, m);
        ov.appendChild(r);
      };
      draw();
      ovShow(draw, () => showReady(0));
      renderTime();
      return true;
    }
    return false;
  }
  function showClear(i) {
    const n = cfg.stages.length, last = i >= n - 1;
    const draw = () => {
      const s = S();
      ov.innerHTML = "";
      ov.append(el("div", "big", last ? s.allClear : s.clear.replace("{n}", i + 1)), el("div", "sub", cfg.stages[i][L()]));
      const r = el("div", "row");
      const mk = (t, f, alt) => {
        const b = el("button", "arcBtn" + (alt ? " alt" : ""), t);
        b.onclick = f;
        r.appendChild(b);
      };
      if (i > 0) mk(s.prev, () => showReady(i - 1), true);
      mk(s.retry, () => showReady(i), true);
      if (!last) mk(s.next, () => showReady(i + 1));
      else mk(s.again, () => showReady(0));
      ov.appendChild(r);
    };
    draw();
    ovShow(draw, () => showReady(last ? 0 : i + 1));
    render();
  }
  let ovLB = null;
  function finishRun() {
    run.active = false;
    const ms = run.t, old = getPB(), nb = !old || ms < old;
    if (nb) try {
      localStorage.setItem(pbKey(), Math.round(ms));
    } catch (e) {
    }
    const dly = !!run.daily;
    const draw = () => {
      const s = S();
      ov.innerHTML = "";
      ov.append(el("div", "big", dly ? "🏆 " + s.dailyDone : s.runDone), el("div", "arcTime", fmt(ms)));
      if (nb) ov.appendChild(el("div", null, s.newPB));
      else ov.appendChild(el("div", "arcSmall", s.pb + ": " + fmt(old)));
      ovLB = el("div", "row");
      ov.appendChild(ovLB);
      lbBox = el("div");
      ov.appendChild(lbBox);
      renderLB();
      const r = el("div", "row");
      if (dly) {
        const b = el("button", "arcBtn", s.tryAgain);
        b.onclick = showDaily;
        r.append(b);
      } else {
        const b = el("button", "arcBtn", s.newRun);
        b.onclick = () => showReady(0);
        const m = el("button", "arcBtn alt", s.change);
        m.onclick = showModes;
        r.append(b, m);
      }
      ov.appendChild(r);
      renderOvLB();
    };
    ov._ms = ms;
    draw();
    ovShow(draw, dly ? showDaily : () => showReady(0));
    render();
    askLB();
  }
  function renderOvLB() {
    if (!ovLB || ov.classList.contains("hidden")) return;
    const s = S();
    ovLB.innerHTML = "";
    if (saved) {
      ovLB.appendChild(el("div", null, s.saved));
      return;
    }
    if (LB.ok && LB.can !== false) {
      let nick = "";
      try {
        nick = localStorage.getItem("arc_nick") || "";
      } catch (e) {
      }
      const inp = el("input");
      inp.maxLength = 12;
      inp.placeholder = s.nick;
      inp.value = nick;
      const b = el("button", "arcBtn alt", s.save);
      b.onclick = () => {
        const v = inp.value.trim().slice(0, 12);
        if (!v) {
          inp.focus();
          return;
        }
        try {
          localStorage.setItem("arc_nick", v);
        } catch (e) {
        }
        b.disabled = true;
        post({ arc: "lb_put", game: lbId(), name: v, ms: Math.round(ov._ms) });
      };
      inp.addEventListener("keydown", (e) => {
        e.stopPropagation();
        if (e.key === "Enter") b.click();
      });
      inp.addEventListener("keyup", (e) => e.stopPropagation());
      ovLB.append(inp, b);
    }
  }
  let lastNow = performance.now(), lastP = null;
  function tick(now) {
    const dt = Math.min(100, now - lastNow);
    lastNow = now;
    if (run && run.active && cfg && cfg.running && cfg.running() && !guideOpen) {
      run.t += dt;
      renderTime();
    }
    const p = isPaused();
    if (p !== lastP) {
      lastP = p;
      renderStart();
    }
    requestAnimationFrame(tick);
  }
  function register(c) {
    cfg = c;
    sel = 0;
    mode = hasStages() ? null : "free";
    build();
    render();
    layout();
    requestAnimationFrame(tick);
    if (hasStages()) {
      if (DAILY) showDaily();
      else showModes();
    }
    setTimeout(layout, 300);
  }
  function fit() {
    if (!cfg || !frame) return false;
    return layout();
  }
  window.ARC = { register, fit, play, cleared, over, startStage, startRun, toggleGuide, get mode() {
    return mode;
  }, get run() {
    return run;
  }, get stage() {
    return curStage();
  }, get guideOpen() {
    return guideOpen;
  } };
})();
