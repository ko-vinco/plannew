// ────────────────────────────────────────────────
//  스마트 신도시 앱 플래너 — app.js
// ────────────────────────────────────────────────

var APP = (function () {

  // ── 현재 스텝 & 수정 모드 플래그 ──
  var step = 1;
  var fromSummary = false; // 완성 화면에서 수정 모드로 들어왔는지

  // ── 사용자 입력 데이터 저장 객체 ──
  var D = {
    problem: '', category: '', sentence: '',
    persona: '', pCustom: '', pConcern: '',
    goal: '', goalItems: [],
    features: [],
    effectText: '', effects: []
  };

  // ────────────────────────────────────
  //  데이터 상수
  // ────────────────────────────────────

  var CAT_DATA = {
    '교통 혼잡·등하굣길': {
      icon: 'ti-bus',
      problem: '신도시로 이사 온 후 등굣길이 너무 복잡해졌는데, 어느 버스를 타야 안전하고 빠른지 알 수 없어서 매일 등교 시간이 달라진다.',
      sentence: '나는 신도시 고등학생을 위해 교통 혼잡과 복잡한 등하굣길 문제를 해결하는 앱을 만들겠다'
    },
    '안전·위험 지역': {
      icon: 'ti-shield',
      problem: '야간 자율학습 후 혼자 귀가할 때 CCTV가 없는 어두운 골목길을 지나야 해서 무섭고, 어느 길이 안전한지 미리 알 수가 없다.',
      sentence: '나는 신도시 고등학생을 위해 야간 귀가 위험 구간과 안전 사각지대 문제를 해결하는 앱을 만들겠다'
    },
    '친구·공동체 교류': {
      icon: 'ti-users',
      problem: '신도시로 전학을 왔는데 아는 사람이 없고, 이웃 학생들과 교류할 공간이 없어서 학교 생활이 외롭고 적응하기 어렵다.',
      sentence: '나는 신도시 전학생을 위해 새 환경에서 친구를 사귀고 공동체에 참여하기 어려운 문제를 해결하는 앱을 만들겠다'
    },
    '환경·소음 문제': {
      icon: 'ti-leaf',
      problem: '신도시 공사가 계속되면서 학교 근처 소음과 먼지가 심해 수업에 집중하기 어렵고, 통학 중 환경 오염이 걱정된다.',
      sentence: '나는 신도시 학생을 위해 공사 소음과 환경 오염으로 인한 학습 불편 문제를 해결하는 앱을 만들겠다'
    },
    '학교·학원 정보 부족': {
      icon: 'ti-school',
      problem: '신도시에 새로 생긴 학교와 학원 정보가 없어서 어디에 다녀야 할지 모르겠고, 신뢰할 수 있는 학습 정보를 찾기 어렵다.',
      sentence: '나는 신도시 중학생을 위해 믿을 수 있는 학교·학원 정보 부족 문제를 해결하는 앱을 만들겠다'
    },
    '직접 입력': { icon: 'ti-pencil', problem: '', sentence: '' }
  };

  var PERSONAS = [
    '김도윤 (16세, 신도시 고등학교 1학년)',
    '박지아 (14세, 매일 광역버스로 등교하는 중학생)',
    '이서준 (17세, 야간 자율학습 후 혼자 귀가하는 고등학생)',
    '최하은 (13세, 신도시 전학생으로 친구가 없는 중학생)'
  ];

  var GOAL_ITEMS = [
    { icon: 'ti-map-pin', text: '위험 통학로 지점 3개월 내 지도화 90% 완료' },
    { icon: 'ti-users', text: '학생 참여 커뮤니티 월간 이용자 500명 달성' },
    { icon: 'ti-clock', text: '위험 신고 후 처리 시간 6시간 이내' },
    { icon: 'ti-chart-bar', text: '야간 귀가 불안감 설문 30% 이상 감소' }
  ];

  var FEAT_ITEMS = [
    { icon: 'ti-map', text: '지도 기반 위험 통학로 실시간 표시' },
    { icon: 'ti-brain', text: 'AI 교통·안전 패턴 분석 및 위험 예측 경보' },
    { icon: 'ti-route', text: '혼잡 회피 등하굣길 최적 경로 추천' },
    { icon: 'ti-message-circle', text: '학생 커뮤니티 안전 정보 공유 게시판' },
    { icon: 'ti-bell', text: '야간 귀가 위험 알림 및 보호자 자동 연락' },
    { icon: 'ti-building', text: '학교·지자체 위험 신고 원클릭 연동' }
  ];

  var EFFECT_ITEMS = [
    { icon: 'ti-trending-down', text: '등하굣길 교통 혼잡 체감 시간 20% 단축' },
    { icon: 'ti-shield-check', text: '학생 야간 귀가 안전 사고 감소' },
    { icon: 'ti-heart', text: '전학생·신입생 친구 사귀기 어려움 해소' },
    { icon: 'ti-world', text: '다른 신도시 학교로 안전 앱 모델 확산' }
  ];

  var NEXT_LABELS = [
    '다음: 사용자 정의하기 →',
    '다음: 목표 설정하기 →',
    '다음: 핵심 기능 →',
    '다음: 기대 효과 →',
    '기획서 완성하기 →'
  ];

  // ────────────────────────────────────
  //  네비게이션
  // ────────────────────────────────────

  function updateNav() {
    var pct = step <= 5 ? (step - 1) / 5 * 100 : 100;
    document.getElementById('pbv').style.width = pct + '%';

    var labels = ['문제 발견', '사용자', '목표 설정', '핵심 기능', '기대 효과'];
    document.getElementById('tabs').innerHTML = labels.map(function (l, i) {
      var s = i + 1;
      var cls = 'tab';
      if (step === 6) { cls += ' done'; }
      else if (s === step) { cls += ' on'; }
      else if (s < step) { cls += ' done'; }
      return '<button class="' + cls + '" onclick="APP.jump(' + s + ')">' + l + '</button>';
    }).join('');

    var bp = document.getElementById('bprev');
    var bn = document.getElementById('bnext');

    if (step === 6) {
      bp.style.display = 'none';
      bn.textContent = '처음부터 다시하기';
    } else if (fromSummary && step >= 1 && step <= 5) {
      bp.style.display = 'block';
      bp.textContent = '← 기획서로 돌아가기';
      bn.textContent = '기획서로 돌아가기 →';
    } else {
      bp.style.display = step > 1 ? 'block' : 'none';
      bp.textContent = '← 이전으로';
      bn.textContent = NEXT_LABELS[step - 1];
    }
  }

  function jump(n) {
    if (n >= 1 && n <= 5) {
      if (step === 6) { fromSummary = true; }
      step = n;
      render();
    }
  }

  function next() {
    if (fromSummary && step >= 1 && step <= 5) {
      fromSummary = false;
      step = 6;
      renderSummary();
    } else if (step < 5) {
      step++;
      render();
    } else if (step === 5) {
      step = 6;
      renderSummary();
    } else if (step === 6) {
      resetAll();
    }
  }

  function prev() {
    if (fromSummary && step >= 1 && step <= 5) {
      fromSummary = false;
      step = 6;
      renderSummary();
    } else if (step > 1 && step <= 5) {
      step--;
      render();
    }
  }

  // ────────────────────────────────────
  //  렌더링
  // ────────────────────────────────────

  function render() {
    updateNav();
    var fns = [renderS1, renderS2, renderS3, renderS4, renderS5];
    fns[step - 1](document.getElementById('content'));
    window.scrollTo(0, 0);
  }

  // HTML 이스케이프 유틸
  function esc(s) {
    return (s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  // textarea 바인딩
  function bindTA(id, key) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', function () { D[key] = this.value; });
  }

  // 글자 수 카운터 바인딩
  function bindCnt(id, cid, max) {
    var el = document.getElementById(id), cn = document.getElementById(cid);
    if (el && cn) el.addEventListener('input', function () { cn.textContent = this.value.length + ' / ' + max + '자'; });
  }

  // ── 이벤트 핸들러 ──

  function selectCat(label) {
    D.category = D.category === label ? '' : label;
    if (D.category && CAT_DATA[D.category]) {
      var cd = CAT_DATA[D.category];
      if (cd.problem) D.problem = cd.problem;
      if (cd.sentence) D.sentence = cd.sentence;
    }
    render();
  }

  function selectPersona(p) {
    D.persona = D.persona === p ? '' : p;
    D.pCustom = '';
    render();
  }

  function toggleItem(key, val) {
    var arr = D[key], idx = arr.indexOf(val);
    if (idx >= 0) arr.splice(idx, 1); else arr.push(val);
    render();
  }

  function addFeat() {
    var el = document.getElementById('fc');
    if (!el) return;
    var v = el.value.trim();
    if (v && D.features.indexOf(v) < 0) {
      D.features.push(v);
      el.value = '';
      render();
    }
  }

  // ── 수정 모드 배너 ──
  function editBanner() {
    if (!fromSummary) return '';
    return '<div class="edit-banner"><i class="ti ti-pencil" aria-hidden="true"></i>'
      + '수정 모드입니다. 내용을 바꾼 뒤 <b>기획서로 돌아가기</b> 버튼을 눌러주세요.</div>';
  }

  // ────────────────────────────────────
  //  STEP 1 — 문제 발견
  // ────────────────────────────────────
  function renderS1(c) {
    var catRows = Object.keys(CAT_DATA).map(function (label) {
      var cd = CAT_DATA[label], on = D.category === label;
      return '<button class="cbtn' + (on ? ' on' : '') + '" onclick="APP.selectCat(\'' + label + '\')">'
        + '<i class="ti ' + cd.icon + '" aria-hidden="true"></i>' + label + '</button>';
    }).join('');

    c.innerHTML = editBanner()
      + '<div class="shead">'
      + '<div class="snum">STEP 1 / 5</div>'
      + '<div class="stitle">문제 발견</div>'
      + '<div class="sdesc">신도시에서 학생으로서 어떤 불편함이 있는가?</div>'
      + '<div class="hint"><i class="ti ti-bulb" aria-hidden="true"></i> '
      + '"~할 때 ~해서 불편하다" 형식으로 써보세요.<br>'
      + '예) "야간 자율학습 후 혼자 귀가할 때 어두운 골목길이 무서워서 집에 빨리 가기 어렵다"</div>'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-folder" aria-hidden="true"></i>문제 카테고리 선택</div>'
      + '<div class="cgrid">' + catRows + '</div>'
      + (D.category && D.category !== '직접 입력'
        ? '<div class="autofill" style="margin-top:10px;"><i class="ti ti-check" aria-hidden="true" style="margin-right:4px"></i><b>자동 입력됨:</b> ' + D.category + ' 관련 내용이 아래에 채워졌어요. 직접 수정할 수 있습니다.</div>'
        : '')
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-writing" aria-hidden="true"></i>불편한 점을 자유롭게 써보세요</div>'
      + '<textarea id="ta-p" rows="5" maxlength="200" placeholder="카테고리를 선택하면 예시가 자동으로 입력됩니다.">' + esc(D.problem) + '</textarea>'
      + '<div class="cnt" id="cnt-p">' + D.problem.length + ' / 200자</div>'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-message-circle" aria-hidden="true"></i>이 문제를 한 문장으로</div>'
      + '<div class="tmpl"><b>"나는 [누구]를 위해 [어떤 문제]를 해결하는 앱을 만들겠다"</b><br>'
      + '예) "나는 신도시 고등학생을 위해 야간 귀가 위험 구간 문제를 해결하는 앱을 만들겠다"</div>'
      + '<input type="text" id="ta-s" maxlength="100" value="' + esc(D.sentence) + '" placeholder="카테고리 선택 시 자동으로 채워집니다">'
      + '<div class="cnt" id="cnt-s">' + D.sentence.length + ' / 100자</div>'
      + '</div>';

    bindTA('ta-p', 'problem');
    bindCnt('ta-p', 'cnt-p', 200);
    document.getElementById('ta-s').addEventListener('input', function () {
      D.sentence = this.value;
      document.getElementById('cnt-s').textContent = this.value.length + ' / 100자';
    });
  }

  // ────────────────────────────────────
  //  STEP 2 — 사용자 정의
  // ────────────────────────────────────
  function renderS2(c) {
    var chips = PERSONAS.map(function (p) {
      var on = D.persona === p;
      return '<button class="pchip' + (on ? ' on' : '') + '" onclick="APP.selectPersona(\'' + p.replace(/'/g, "\\'") + '\')">' + p + '</button>';
    }).join('');

    c.innerHTML = editBanner()
      + '<div class="shead">'
      + '<div class="snum">STEP 2 / 5</div>'
      + '<div class="stitle">사용자 정의하기</div>'
      + '<div class="sdesc">누구를 위한 앱인가? (페르소나)</div>'
      + '<div class="hint"><i class="ti ti-user" aria-hidden="true"></i> '
      + '신도시에 사는 학생 한 명을 구체적으로 떠올려보세요.<br>학년, 통학 방법, 하루 일과가 담길수록 좋아요.</div>'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-users" aria-hidden="true"></i>대표 페르소나 선택</div>'
      + '<div class="pgrid">' + chips + '</div>'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-pencil" aria-hidden="true"></i>직접 정의하기</div>'
      + '<input type="text" id="ta-pc" value="' + esc(D.pCustom) + '" placeholder="예: 정민결 (15세, 버스 2번 환승 등교하는 중학교 2학년)">'
      + '<div style="font-size:11px;color:#aaa;margin-top:5px;">직접 입력 시 위 칩 선택이 해제됩니다</div>'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-mood-sad" aria-hidden="true"></i>이 학생의 가장 큰 고민</div>'
      + '<textarea id="ta-pcon" rows="4" maxlength="200" placeholder="야간 자율학습 후 혼자 귀가할 때 CCTV 없는 골목길이 무섭고, 버스가 막혀 부모님이 걱정하신다.">' + esc(D.pConcern) + '</textarea>'
      + '</div>';

    document.getElementById('ta-pc').addEventListener('input', function () {
      D.pCustom = this.value;
      if (this.value) {
        D.persona = '';
        document.querySelectorAll('.pchip').forEach(function (b) { b.classList.remove('on'); });
      }
    });
    bindTA('ta-pcon', 'pConcern');
  }

  // ────────────────────────────────────
  //  STEP 3 — 목표 설정
  // ────────────────────────────────────
  function renderS3(c) {
    var items = GOAL_ITEMS.map(function (f) {
      var on = D.goalItems.indexOf(f.text) >= 0;
      return '<div class="fitem' + (on ? ' on' : '') + '" onclick="APP.toggleItem(\'goalItems\',\'' + f.text.replace(/'/g, "\\'") + '\')">'
        + '<i class="ti ' + f.icon + '" aria-hidden="true"></i>' + f.text + '</div>';
    }).join('');

    c.innerHTML = editBanner()
      + '<div class="shead">'
      + '<div class="snum">STEP 3 / 5</div>'
      + '<div class="stitle">목표 설정</div>'
      + '<div class="sdesc">무엇을 달성하고 싶은가?</div>'
      + '<div class="hint"><i class="ti ti-target" aria-hidden="true"></i> '
      + '숫자로 표현할 수 있는 목표가 더 설득력이 있어요.<br>예) "3개월 내 신도시 위험 통학로 90% 지도화 완료"</div>'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-edit" aria-hidden="true"></i>핵심 목표 (한 문장)</div>'
      + '<input type="text" id="ta-g" value="' + esc(D.goal) + '" placeholder="예: 신도시 학생들이 안전한 등하굣길 정보를 실시간 공유하는 플랫폼으로 야간 귀가 사고 30% 감소">'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-chart-bar" aria-hidden="true"></i>성공 기준 선택 (중복 가능)</div>'
      + '<div class="flist">' + items + '</div>'
      + '</div>';

    bindTA('ta-g', 'goal');
  }

  // ────────────────────────────────────
  //  STEP 4 — 핵심 기능
  // ────────────────────────────────────
  function renderS4(c) {
    var items = FEAT_ITEMS.map(function (f) {
      var on = D.features.indexOf(f.text) >= 0;
      return '<div class="fitem' + (on ? ' on' : '') + '" onclick="APP.toggleItem(\'features\',\'' + f.text.replace(/'/g, "\\'") + '\')">'
        + '<i class="ti ' + f.icon + '" aria-hidden="true"></i>' + f.text + '</div>';
    }).join('');

    c.innerHTML = editBanner()
      + '<div class="shead">'
      + '<div class="snum">STEP 4 / 5</div>'
      + '<div class="stitle">핵심 기능</div>'
      + '<div class="sdesc">지도 기반 AI 플랫폼의 주요 기능은?</div>'
      + '<div class="hint"><i class="ti ti-map" aria-hidden="true"></i> '
      + '지도 위에 위험 지역을 표시하고 AI가 패턴을 분석합니다.<br>학생 입장에서 꼭 필요한 기능을 선택하세요.</div>'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-list-check" aria-hidden="true"></i>핵심 기능 선택 (중복 가능)</div>'
      + '<div class="flist">' + items + '</div>'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-plus" aria-hidden="true"></i>직접 추가하기</div>'
      + '<div style="display:flex;gap:8px;">'
      + '<input type="text" id="fc" placeholder="내가 원하는 기능을 직접 써보세요" style="flex:1;">'
      + '<button onclick="APP.addFeat()" style="background:#534AB7;color:#fff;border:none;border-radius:9px;padding:0 16px;font-family:\'Noto Sans KR\',sans-serif;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;height:46px;">+ 추가</button>'
      + '</div>'
      + '</div>';
  }

  // ────────────────────────────────────
  //  STEP 5 — 기대 효과
  // ────────────────────────────────────
  function renderS5(c) {
    var items = EFFECT_ITEMS.map(function (f) {
      var on = D.effects.indexOf(f.text) >= 0;
      return '<div class="fitem' + (on ? ' on' : '') + '" onclick="APP.toggleItem(\'effects\',\'' + f.text.replace(/'/g, "\\'") + '\')">'
        + '<i class="ti ' + f.icon + '" aria-hidden="true"></i>' + f.text + '</div>';
    }).join('');

    c.innerHTML = editBanner()
      + '<div class="shead">'
      + '<div class="snum">STEP 5 / 5</div>'
      + '<div class="stitle">기대 효과</div>'
      + '<div class="sdesc">어떤 변화를 만들 수 있는가?</div>'
      + '<div class="hint"><i class="ti ti-sparkles" aria-hidden="true"></i> '
      + '이 앱이 신도시 학교에 실제로 생긴다면 어떤 변화가 일어날까요?</div>'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-trending-up" aria-hidden="true"></i>기대 효과 선택 (중복 가능)</div>'
      + '<div class="flist">' + items + '</div>'
      + '</div>'
      + '<div class="card">'
      + '<div class="clbl"><i class="ti ti-message-2" aria-hidden="true"></i>한 줄 기대 효과</div>'
      + '<input type="text" id="ta-ef" value="' + esc(D.effectText) + '" placeholder="예: AI 안전 지도 앱으로 신도시 학생들의 야간 귀가 사고를 줄이고 건강한 통학 환경을 만든다">'
      + '</div>';

    bindTA('ta-ef', 'effectText');
  }

  // ────────────────────────────────────
  //  기획서 문서 HTML 빌드
  // ────────────────────────────────────
  function buildDoc() {
    var persona = D.pCustom || D.persona;
    var date = new Date().toLocaleDateString('ko-KR');

    function sec(num, title, icon, fields, stepNum) {
      var rows = fields.map(function (f) {
        var val;
        if (f.tags && f.tags.length)
          val = '<div class="dstags">' + f.tags.map(function (t) { return '<span class="dstag">' + t + '</span>'; }).join('') + '</div>';
        else if (f.text)
          val = '<div class="dsfval">' + f.text + '</div>';
        else
          val = '<div class="dsempty">미입력</div>';
        return '<div class="dsfield"><div class="dsflab">' + f.label + '</div>' + val + '</div>';
      }).join('');

      return '<div class="docsec">'
        + '<div class="docsec-hdr">'
        + '<div class="dslabel">'
        + '<div class="dsnum">' + num + '</div>'
        + '<div class="dstitle"><i class="ti ' + icon + '" style="font-size:13px;margin-right:3px;color:#534AB7" aria-hidden="true"></i>' + title + '</div>'
        + '</div>'
        + '<button class="edit-btn" onclick="APP.editStep(' + stepNum + ')">'
        + '<i class="ti ti-pencil" aria-hidden="true"></i> 수정하기'
        + '</button>'
        + '</div>'
        + '<div class="dsrow">' + rows + '</div>'
        + '</div>';
    }

    return '<div class="docwrap">'
      + '<div class="dochdr">'
      + '<div class="dochdr-t">스마트 신도시 안전 앱 기획서</div>'
      + '<div class="dochdr-s">작성일: ' + date + '&nbsp;&nbsp;|&nbsp;&nbsp;주제: 신도시 과밀 — 교통 혼잡·안전·공동체 교류 부족&nbsp;&nbsp;|&nbsp;&nbsp;해결: 지도 기반 AI 플랫폼</div>'
      + '</div>'
      + '<div class="docbody">'
      + sec(1, '문제 발견', 'ti-alert-triangle', [
        { label: '불편한 점', text: D.problem || '' },
        { label: '카테고리', tags: D.category ? [D.category] : [] },
        { label: '한 문장 정의', text: D.sentence || '' }
      ], 1)
      + sec(2, '사용자 정의', 'ti-user', [
        { label: '페르소나', text: persona || '' },
        { label: '학생의 고민', text: D.pConcern || '' }
      ], 2)
      + sec(3, '목표 설정', 'ti-target', [
        { label: '핵심 목표', text: D.goal || '' },
        { label: '성공 기준', tags: D.goalItems }
      ], 3)
      + sec(4, '핵심 기능', 'ti-map', [
        { label: '기능 목록', tags: D.features },
        { label: '핵심 기술', tags: ['지도 기반 위험 지역 표시', 'AI 패턴 분석'] }
      ], 4)
      + sec(5, '기대 효과', 'ti-trending-up', [
        { label: '기대 효과', tags: D.effects },
        { label: '한 줄 요약', text: D.effectText || '' }
      ], 5)
      + '</div></div>';
  }

  // ── 수정 모드 진입 ──
  function editStep(n) {
    fromSummary = true;
    step = n;
    render();
  }

  // ────────────────────────────────────
  //  기획서 텍스트 빌드 (복사/다운로드용)
  // ────────────────────────────────────
  function buildText() {
    var persona = D.pCustom || D.persona;
    var date = new Date().toLocaleDateString('ko-KR');
    return [
      '===================================',
      '  스마트 신도시 안전 앱 기획서',
      '===================================',
      '작성일: ' + date,
      '주제: 신도시 과밀 — 교통 혼잡·안전·공동체 교류 부족',
      '해결: 지도 기반 AI 플랫폼', '',
      '[STEP 1] 문제 발견', '-----------------------------------',
      '• 불편한 점: ' + (D.problem || '(미입력)'),
      '• 카테고리: ' + (D.category || '(미입력)'),
      '• 한 문장 정의: ' + (D.sentence || '(미입력)'), '',
      '[STEP 2] 사용자 정의', '-----------------------------------',
      '• 페르소나: ' + (persona || '(미입력)'),
      '• 학생의 고민: ' + (D.pConcern || '(미입력)'), '',
      '[STEP 3] 목표 설정', '-----------------------------------',
      '• 핵심 목표: ' + (D.goal || '(미입력)'),
      '• 성공 기준: ' + (D.goalItems.length ? D.goalItems.join(' / ') : '(미선택)'), '',
      '[STEP 4] 핵심 기능', '-----------------------------------',
      '• 기능 목록: ' + (D.features.length ? D.features.join(' / ') : '(미선택)'),
      '• 핵심 기술: 지도 기반 위험 지역 표시 / AI 패턴 분석', '',
      '[STEP 5] 기대 효과', '-----------------------------------',
      '• 기대 효과: ' + (D.effects.length ? D.effects.join(' / ') : '(미선택)'),
      '• 한 줄 요약: ' + (D.effectText || '(미입력)'), '',
      '==================================='
    ].join('\n');
  }

  // ────────────────────────────────────
  //  유틸리티
  // ────────────────────────────────────

  function showToast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.className = 'toast show';
    setTimeout(function () { t.className = 'toast'; }, 2500);
  }

  function copyDoc() {
    var text = buildText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(function () { showToast('기획서가 클립보드에 복사되었습니다!'); })
        .catch(function () { fallbackCopy(text); });
    } else { fallbackCopy(text); }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('기획서가 클립보드에 복사되었습니다!');
    } catch (e) {
      showToast('복사 실패 — 직접 선택 후 복사해 주세요.');
    }
    document.body.removeChild(ta);
  }

  function downloadDoc() {
    var text = buildText();
    var blob = new Blob(['\uFEFF' + text], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = '스마트신도시앱기획서_' + new Date().toLocaleDateString('ko-KR').replace(/\.\s*/g, '').replace(/\s/g, '') + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('기획서 파일이 다운로드되었습니다!');
  }

  function resetAll() {
    step = 1;
    fromSummary = false;
    D = { problem: '', category: '', sentence: '', persona: '', pCustom: '', pConcern: '', goal: '', goalItems: [], features: [], effectText: '', effects: [] };
    render();
  }

  // ────────────────────────────────────
  //  완성 화면
  // ────────────────────────────────────
  function renderSummary() {
    fromSummary = false;
    updateNav();
    document.getElementById('content').innerHTML =
      '<div class="comphdr">'
      + '<i class="ti ti-file-check compicon"></i>'
      + '<div class="comptitle">기획서가 완성되었습니다!</div>'
      + '<div class="compsub">각 항목 오른쪽 <b>수정하기</b> 버튼을 클릭하면<br>해당 단계로 이동해 내용을 바꿀 수 있습니다</div>'
      + '</div>'
      + '<div class="actbar">'
      + '<button class="abtn abtn-cp" onclick="APP.copyDoc()"><i class="ti ti-copy" aria-hidden="true"></i>텍스트 복사</button>'
      + '<button class="abtn abtn-dl" onclick="APP.downloadDoc()"><i class="ti ti-download" aria-hidden="true"></i>파일 다운로드</button>'
      + '<button class="abtn abtn-rs" onclick="APP.resetAll()"><i class="ti ti-refresh" aria-hidden="true"></i>처음부터</button>'
      + '</div>'
      + buildDoc()
      + '<div style="text-align:center;padding:10px 0 20px;font-size:12px;color:#aaa;">'
      + 'Ctrl+P (Mac: Cmd+P) 로 인쇄하거나 PDF 저장도 가능합니다'
      + '</div>';
    window.scrollTo(0, 0);
  }

  // ────────────────────────────────────
  //  Public API
  // ────────────────────────────────────
  return {
    next: next,
    prev: prev,
    jump: jump,
    editStep: editStep,
    selectCat: selectCat,
    selectPersona: selectPersona,
    toggleItem: toggleItem,
    addFeat: addFeat,
    copyDoc: copyDoc,
    downloadDoc: downloadDoc,
    resetAll: resetAll
  };

})();

// ── 앱 시작 ──
APP.jump(1);
