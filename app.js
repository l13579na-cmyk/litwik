const SERVICES = [
  {
    category: 'mail',
    categoryLabel: '우편·물류',
    title: '국내 우체국 택배',
    desc: '전국 어디서나 빠르고 안전하게 배송되는 대표 택배 서비스입니다. 창구 접수 및 방문 접수를 지원합니다.',
    meta: '운영시간: 평일 09:00 ~ 18:00',
    phone: '02-710-5114 (우편·택배 창구)'
  },
  {
    category: 'mail',
    categoryLabel: '우편·물류',
    title: '등기우편 및 내용증명',
    desc: '중요 서류의 발송·배달 과정을 기록하고, 문서 내용과 발송 사실을 공적으로 증명합니다.',
    meta: '준비물: 신분증, 내용증명 문서 3부',
    phone: '02-710-5120 (등기·민원 담당)'
  },
  {
    category: 'mail',
    categoryLabel: '우편·물류',
    title: '국제특급우편 (EMS)',
    desc: '전 세계 주요 국가로 서류와 물품을 신속하게 발송하는 국제 우편 서비스입니다. 통관 서류 작성을 안내해 드립니다.',
    meta: '안내: 수취인 영문 주소 및 품목명 필수',
    phone: '02-710-5125 (국제우편 담당)'
  },
  {
    category: 'mail',
    categoryLabel: '우편·물류',
    title: '다량우편 발송 및 요금 감액',
    desc: '동일 규격 우편물을 다량으로 발송할 경우 물량과 우편번호 구분 여부에 따라 요금 감액 혜택을 제공합니다.',
    meta: '할인율: 물량·구분 조건에 따라 약 5% ~ 최대 35% 감액',
    phone: '02-710-5130 (다량우편·계약 담당)'
  },
  {
    category: 'finance',
    categoryLabel: '우체국금융',
    title: '우체국 예금·적금',
    desc: '국가가 지급을 보장하는 안전한 우체국 예금·적금 상품 상담 및 입출금, 계좌 개설 업무를 제공합니다.',
    meta: '운영시간: 평일 09:00 ~ 16:30',
    phone: '02-710-5210 (예금 창구)'
  },
  {
    category: 'finance',
    categoryLabel: '우체국금융',
    title: '공과금 수납 및 경조금 배달',
    desc: '각종 세금·공과금 납부와 경조사 현금 및 축하/조의 카드를 전국으로 안전하게 전달합니다.',
    meta: '준비물: 고지서 또는 현금·신분증',
    phone: '02-710-5215 (금융 수납 담당)'
  },
  {
    category: 'finance',
    categoryLabel: '우체국금융',
    title: '우체국 체크카드·디지털 금융',
    desc: '생활 밀착형 할인 혜택을 제공하는 우체국 체크카드 발급 및 잇다(우체국 앱) 이용을 지원합니다.',
    meta: '대상: 본인 신분증 지참 고객',
    phone: '02-710-5220 (카드·디지털 금융)'
  },
  {
    category: 'insurance',
    categoryLabel: '우체국보험',
    title: '건강·암·상해 보장보험',
    desc: '국민의 건강한 삶을 위한 합리적인 보험료의 암보험, 실손·상해보험 가입 상담 및 설계를 제공합니다.',
    meta: '운영시간: 평일 09:00 ~ 16:30',
    phone: '02-710-5310 (보장성 보험 상담)'
  },
  {
    category: 'insurance',
    categoryLabel: '우체국보험',
    title: '어린이·연금·저축보험',
    desc: '자녀 성장기 보장과 노후 대비 연금 설계까지 생애주기별 맞춤형 우체국 보험 상품을 안내합니다.',
    meta: '상담: 금융창구 전문 상담원',
    phone: '02-710-5315 (연금·저축 보험 상담)'
  },
  {
    category: 'public',
    categoryLabel: '공공·생활민원',
    title: '우체국 알뜰폰 접수',
    desc: '통신비 절감을 위한 다양한 알뜰폰 요금제 비교 상담과 개통 접수 대행 서비스를 제공합니다.',
    meta: '준비물: 신분증, 기존 사용 휴대폰',
    phone: '02-710-5410 (알뜰폰 접수 담당)'
  },
  {
    category: 'public',
    categoryLabel: '공공·생활민원',
    title: '복지등기 및 공공민원 배달',
    desc: '지자체와 연계하여 복지 사각지대 발굴을 지원하는 복지등기 및 각종 행정 서류 송달을 수행합니다.',
    meta: '공공 협력 우정서비스',
    phone: '02-710-5420 (공공민원 담당)'
  }
];

const MODAL_CONTENT = {
  tracking: {
    title: '등기·택배 배송 조회 안내',
    html: `
      <p>우편물 접수 시 발급된 영수증의 <strong>13자리 등기번호</strong>로 실시간 배송 상태를 확인할 수 있습니다.</p>
      <ul>
        <li>인터넷우체국(www.epost.go.kr) 또는 우체국 앱에서 번호 입력</li>
        <li>우체국 고객센터(1588-1300) ARS 및 상담원 연결 조회</li>
        <li>분실·파손 문의 시 접수 영수증을 지참해 주세요.</li>
      </ul>
    `
  },
  certified: {
    title: '내용증명 우편 접수 안내',
    html: `
      <p>발송인이 수취인에게 어떤 내용의 문서를 언제 발송했는지 우체국이 증명하는 제도입니다.</p>
      <ul>
        <li><strong>동일한 문서 3부</strong> (발송인용, 수취인용, 우체국 보관용)</li>
        <li>발송인·수취인 주소와 성명이 기재된 봉투</li>
        <li>발송인 신분증 (대리인 방문 시 위임장 및 대리인 신분증)</li>
      </ul>
    `
  },
  ems: {
    title: '국제특급우편 (EMS) 이용 안내',
    html: `
      <p>해외로 급한 서류나 선물을 보낼 때 이용하는 가장 빠른 국제우편 서비스입니다.</p>
      <ul>
        <li>수취인 성명, 주소, 우편번호, 연락처를 <strong>영문</strong>으로 준비</li>
        <li>물품 발송 시 세관신고서(CN22/CN23) 작성이 필요합니다.</li>
        <li>항공 금지 품목(배터리, 액체류 일부 등) 여부를 사전에 확인하세요.</li>
      </ul>
    `
  },
  finance: {
    title: '예금·보험 창구 이용 안내',
    html: `
      <p>서울마포우체국 금융창구는 평일 <strong>09:00 ~ 16:30</strong>까지 운영됩니다.</p>
      <ul>
        <li>계좌 개설·해지·카드 발급 시 <strong>본인 신분증</strong> 필수 지참</li>
        <li>대리인 업무 시 위임장, 인감증명서 등 추가 서류가 필요할 수 있습니다.</li>
        <li>보험금 청구는 우체국 앱 또는 창구에서 간편하게 접수 가능합니다.</li>
      </ul>
    `
  }
};

const CALC_DATA = {
  parcel: {
    light: { price: '4,000원 ~', time: '익일 ~ 2일 (영업일 기준)', note: '2kg 이하 소형 기준이며, 제주·도서산간 지역은 추가 요금이 발생합니다.' },
    medium: { price: '5,000원 ~', time: '익일 ~ 2일 (영업일 기준)', note: '5kg 이하 중형 기준입니다. 파손 주의 물품은 완충재로 포장해 주세요.' },
    heavy: { price: '6,500원 ~', time: '익일 ~ 2일 (영업일 기준)', note: '10kg 이하 대형 기준입니다. 중량 및 부피(가로+세로+높이)에 따라 달라집니다.' }
  },
  registered: {
    light: { price: '2,830원 ~', time: '익일 ~ 3일 (영업일 기준)', note: '일반우편 요금 + 등기 수수료 기준이며, 13자리 등기번호가 부여됩니다.' },
    medium: { price: '3,100원 ~', time: '익일 ~ 3일 (영업일 기준)', note: '중량 구간에 따라 우편 요금이 가산됩니다.' },
    heavy: { price: '3,500원 ~', time: '익일 ~ 3일 (영업일 기준)', note: '규격 외 봉투는 비규격 요금이 적용될 수 있습니다.' }
  },
  standard: {
    light: { price: '430원 ~', time: '3 ~ 4일 (영업일 기준)', note: '규격 봉투 25g~50g 기준 일반우편 요금입니다. 배송 추적이 불가합니다.' },
    medium: { price: '520원 ~', time: '3 ~ 4일 (영업일 기준)', note: '중량에 따라 요금이 달라지며, 우체통 투함도 가능합니다.' },
    heavy: { price: '760원 ~', time: '3 ~ 4일 (영업일 기준)', note: '중요 서류는 분실 방지를 위해 등기우편 이용을 권장합니다.' }
  },
  certified: {
    light: { price: '4,400원 ~', time: '익일 ~ 3일 (영업일 기준)', note: '내용증명 수수료 + 등기우편 요금 기준이며, 매수(장수)에 따라 추가됩니다.' },
    medium: { price: '4,800원 ~', time: '익일 ~ 3일 (영업일 기준)', note: '동일 문서 3부와 신분증을 반드시 지참해 주세요.' },
    heavy: { price: '5,300원 ~', time: '익일 ~ 3일 (영업일 기준)', note: '원본 1부 외 추가 매수당 수수료가 부과됩니다.' }
  },
  bulk: {
    light: { price: '약 5% ~ 15% 할인', time: '3 ~ 4일 (영업일 기준)', note: '소량 다량우편(200통 이상) 및 우편번호별 구분 발송 시 감액이 적용됩니다.' },
    medium: { price: '약 15% ~ 25% 할인', time: '3 ~ 4일 (영업일 기준)', note: '중량·물량(1,000통 이상) 및 사전 접수 조건에 따라 할인율이 높아집니다.' },
    heavy: { price: '최대 30% ~ 35% 할인', time: '별도 협의 (다량 전담)', note: '대량 발송(5,000통 이상) 및 바코드·구분 작업 완료 시 최대 감액이 적용됩니다.' }
  }
};

let activeCategory = 'all';
let searchQuery = '';

const serviceGrid = document.getElementById('serviceGrid');
const emptyState = document.getElementById('emptyState');
const tabButtons = document.querySelectorAll('.tab-btn');
const searchInput = document.getElementById('serviceSearch');

function renderServices() {
  const filtered = SERVICES.filter((item) => {
    const matchCategory = activeCategory === 'all' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  serviceGrid.innerHTML = '';
  if (filtered.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  filtered.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'service-card';
    card.innerHTML = `
      <div>
        <span class="service-badge">${item.categoryLabel}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
      <div class="service-meta">
        <div><strong>안내</strong> · ${item.meta}</div>
        <div class="service-phone"><strong>담당자</strong> · <a href="tel:${item.phone.split(' ')[0]}">${item.phone}</a></div>
      </div>
    `;
    serviceGrid.appendChild(card);
  });
}

function setActiveCategory(category) {
  activeCategory = category;
  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.category === category;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  renderServices();
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => setActiveCategory(btn.dataset.category));
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderServices();
});

// 상단 내비게이션 클릭 시 해당 카테고리 자동 선택
document.querySelectorAll('[data-filter-link]').forEach((link) => {
  link.addEventListener('click', () => {
    setActiveCategory(link.dataset.filterLink);
  });
});

// 간편 요금 계산기
const calcType = document.getElementById('calcType');
const calcWeight = document.getElementById('calcWeight');
const resultPrice = document.getElementById('resultPrice');
const resultTime = document.getElementById('resultTime');
const resultNote = document.getElementById('resultNote');

function updateCalculator() {
  const data = CALC_DATA[calcType.value][calcWeight.value];
  resultPrice.textContent = data.price;
  resultTime.textContent = data.time;
  resultNote.textContent = data.note;
}

calcType.addEventListener('change', updateCalculator);
calcWeight.addEventListener('change', updateCalculator);

// FAQ 아코디언
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});

// 모달 제어
const modal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const modalConfirm = document.getElementById('modalConfirm');

function openModal(key) {
  const content = MODAL_CONTENT[key];
  if (!content) return;
  modalTitle.textContent = content.title;
  modalBody.innerHTML = content.html;
  modal.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
}

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.openModal));
});

modalClose.addEventListener('click', closeModal);
modalConfirm.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});

// 모바일 메뉴 토글
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.querySelector('.main-nav');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// 초기 렌더링
renderServices();
updateCalculator();

