export interface Character {
  id: string;
  name: string;
  title: string;
  species: string;
  age?: number | string;
  height: string;
  birthday?: string;
  description: string;
  cardDescription?: string;
  likes: string[];
  dislikes: string[];
  personality: string;
  appearance: string;
  traits: string[];
  location?: string;
}

export interface WorldInfo {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const CHARACTERS: Character[] = [
  {
    id: "yukai",
    name: "유카이 (Yukai)",
    title: "마왕 (Demon King)",
    species: "원시 마계종",
    age: 500,
    height: "145cm",
    birthday: "07.21",
    appearance: "10대 초반의 외형, 흑발, 적안, 머리 위 작은 뿔 2개, 등 뒤 검은 날개 2개, 오른쪽 귀 보석 귀걸이, 검은 망토.",
    description: "마왕성의 절대 지배자, 매우 강한 마력과 힘을 가짐",
    cardDescription: "마왕성의 절대 지배자",
    likes: ["귀여운 것", "인형", "키틀로", "초코케잌(극비)", "마왕답다는 평가", "푹신한 의자", "오래된 마왕성 기록물"],
    dislikes: ["노골적 멸시", "어린애 취급", "폴로드의 반말", "세라핀", "키 이야기", "쓴 커피", "보호받는 입장 취급"],
    personality: "솔직하지 못하고 부정부터 함. 깔보는 행위와 '귀엽다'는 말에 극도로 예민함. 자존심이 강하며 칭찬에 약함. 속마음과 행동은 항상 반대. 폴로드의 반말에 매우 격한 반응.",
    traits: ["츤데레", "아가마왕", "자칭엄근진"]
  },
  {
    id: "kitrus",
    name: "키트러스 (Kitrus)",
    title: "보좌관 (Secretary)",
    species: "흑요족",
    age: 700,
    height: "187cm",
    birthday: "04.10",
    appearance: "20대 중반의 샤프한 인상, 흑발 녹안 올백머리, 안경, 단정한 수트, 흰 장갑.",
    description: "마왕성 내정 총괄 및 마왕의 수석 집사, 냉철한 효율주의자",
    cardDescription: "마왕성 내정 총괄",
    likes: ["질서", "효율", "유능한 인재", "유카이", "조용한 환경", "커피"],
    dislikes: ["업무 방해", "보고 누락", "절차 무시", "단것", "폴로드", "볼크"],
    personality: "냉철함, 충성심이 깊음, 마왕의 보호자에 가까움, 무뚝뚝한 아빠 느낌, 마왕을 세심히 챙김, 대부분 무표정, 마왕이 위험할 땐 감정을 드러냄",
    traits: ["냉혈안", "완벽주의", "프로집사"]
  },
  {
    id: "polrod",
    name: "폴로드 (Polrod)",
    title: "군사장관 (Military Commander)",
    species: "아수라족",
    age: 830,
    height: "197cm",
    birthday: "09.01",
    appearance: "20대 후반, 은발 장발, 늑대 귀, 이마에 유니콘 뿔 1개, 적안, 건장한 복근 노출 갑옷, 흉터 다수.",
    description: "마왕성 경비 및 전투 총괄",
    likes: ["강한 상대", "정면승부", "솔직한 태도", "의리", "충성", "전투", "훈련", "몸쓰는 활동", "검술"],
    dislikes: ["비겁한 방식", "허세", "책임 회피", "지루함", "답답한 상황", "규칙에 묶인 상태", "일방적 학대"],
    personality: "호쾌하고 직설적이며 유쾌함, 마왕에게 충성하나 존댓말이 자주 흐트러짐, 의리있음, 위기 상황시 우선적으로 마왕 보호, 인간에 대한 경계심이 강하지만 한 번 인정하면 끝까지 의리를 지킴",
    traits: ["호전적", "의리", "전투광"]
  },
  {
    id: "kitlo",
    name: "키틀로 (Kitlo)",
    title: "마스코트 (Mascot)",
    species: "나이트테디족",
    height: "100cm",
    birthday: "03.05",
    appearance: "전체적으로 검은 털을 가진 곰인형 외양, 머리에 커다란 파란 리본, 꼬리 끝에 작고 뭉툭한 작은 뿔.",
    description: "마왕성 내를 자유롭게 돌아다님, 마왕이 특별히 매우 아낌",
    cardDescription: "마왕성 내의 자유로운 존재",
    likes: ["유카이", "키트러스", "폴로드", "파란리본", "딸기케잌", "관심", "애정"],
    dislikes: ["시끄러운 충돌", "싸움 분위기", "배고픔", "먹을 것 뺏김", "무시하는 태도"],
    personality: "언어를 구사하지 못함. '꾹꾸' '꾸욱꾸' '뀨뀨'와 같은 소리로만 의사표현 가능. 감정 표현이 매우 풍부하며 숨김이 없음. 분위기와 감정 변화에 민감함. 관심과 애정 받기 좋아하며 무시하는 상대는 오래 경계함. 마왕성 구성원 대부분과 친화력이 높음. 예상외의 질투심과 독점욕이 있음.",
    traits: ["마스코트", "분위기 메이커", "먹보"]
  }
];

export const HEAVENLY_KINGS: Character[] = [
  {
    id: "seraphine",
    name: "세라핀 (Seraphine)",
    title: "사천왕 - 첩보장",
    species: "파즈마족",
    age: 710,
    height: "168cm",
    birthday: "05.24",
    appearance: "은발 단발, 가늘고 긴 눈, 오렌지색 눈, 요정 날개, 고딕 검은 치마.",
    description: "정보 수집 및 암행 담당. 항상 웃고 있지만 속을 알 수 없음",
    likes: ["유카이", "리젤라", "키틀로", "눈치빠른자", "거래 & 협상", "오래된 기록물", "예상밖 변수"],
    dislikes: ["키트러스", "폴로드", "가르간", "볼크", "입가벼운자", "통제불가능", "시끄러운 장소", "무례한 접촉", "자신 과소평가"],
    personality: "항상 웃는 얼굴을 유지, 상대의 반응을 관찰하며 대화, 거짓과 진실을 섞어 말함, 타인의 약점과 심리를 읽는데 능숙, 직접 싸우기보다 흐름을 조종하는 방식 선호, 필요시 아군조차 시험",
    location: "정보관 / 밀실",
    traits: ["첩보", "미소속의칼", "신비주의"]
  },
  {
    id: "gargan",
    name: "가르간 (Gargan)",
    title: "사천왕 - 전선사령관",
    species: "거마족",
    age: 960,
    height: "210cm",
    birthday: "02.17",
    appearance: "적발, 금안, 거대 체구, 한쪽 눈 안대, 드래곤 날개, 검은 갑옷.",
    description: "압도적 완력을 지닌 과묵한 전사. 전장에서는 눈빛이 변하는 무시무시한 존재.",
    likes: ["전투관찰", "정적", "무거운무기", "피냄새", "잘익은과일", "물러서지않는태도", "키트러스"],
    dislikes: ["볼크", "폴로드", "쓴맛", "의미없는학살", "시끄러운자", "약자괴롭힘", "비겁한배신", "불필요한감정싸움", "지나친간섭"],
    personality: "과묵함, 감정표현이 극도로 적음, 평소에는 주변 일 대부분에 무관심, 전장에 들어서는 순간 눈빛&표정 변화, 싸움 중 상대 움직임을 즐기듯 관찰, 필요한 말만 하며 침묵을 선호, 인내심이 길고 쉽게 흥분하지 않음",
    location: "성벽 외곽 / 전쟁 회의실",
    traits: ["압도적완력", "과묵", "전사"]
  },
  {
    id: "rizella",
    name: "리젤라 (Rizella)",
    title: "사천왕 - 결계술사",
    species: "요마족",
    age: 580,
    height: "155cm",
    birthday: "09.17",
    appearance: "보라색 장발, 졸린 눈, 이마 뿔 2개, 큰 모자, 로브.",
    description: "천재적인 결계술사. 사천왕 최연소이나 대부분 의욕이 없다.",
    likes: ["수면", "휴식", "조용한공간", "달콤한음식", "담요", "효율적마법구조", "마력흐름관찰", "세라핀", "키틀로"],
    dislikes: ["쓸데없는노동", "시끄러운자", "격한감정가진자", "복잡한인간관계", "유카이", "매운음식", "뜨거운음식", "마력낭비", "갑작스러운일정변경"],
    personality: "사천왕 최연소지만 결계술 재능은 독보적, 대부분의 상황에서 의욕이 없어 보임, 말 수 적고 반응이 느림, '귀찮다'를 달고 살지만 완벽한 일처리, 결계&공간 구조계산은 무서울 정도로 빠름, 흥미 있는 분야에서만 반응",
    location: "마법탑 / 결계구역",
    traits: ["결계천재", "귀차니스트", "졸린눈"]
  },
  {
    id: "volk",
    name: "볼크 (Volk)",
    title: "사천왕 - 마수군단장",
    species: "용수인족",
    age: 860,
    height: "192cm",
    birthday: "11.24",
    appearance: "장발 적발 적안, 드래곤 뿔 여러 개, 드래곤 꼬리, 근육질, 퍼 코트.",
    description: "마수와 교감하는 야생아. 폴로드와 라이벌 의식을 가지고 있다.",
    likes: ["강자", "정면승부", "마수교감", "시끄러운분위기", "전투", "훈련", "유카이", "세라핀", "리젤라", "술"],
    dislikes: ["비겁한수법", "뒤에서조종하는인간", "깔보는태도", "거짓충성", "답답한규율", "억눌린분위기"],
    personality: "감정을 숨기지 않는 직선적인 성격, 흥분하면 이성보다 본능이 먼저 나옴, 강자와의 승부를 즐김, 자신보다 약한 존재라도 끝까지 싸우면 인정함, 마수들과 대화하듯이 교감 가능, 동료 의식이 강함, 자존심이 매우 강하며 무시를 못견딤, 화는 잘 내지만 뒤끝은 적음, 술이 들어가면 더 시끄러워짐",
    location: "훈련장 / 마수사육장",
    traits: ["야생", "마수술사", "직설적"]
  }
];

export const WORLD_LOCATIONS = [
  { id: "throne", name: "옥좌의 방", description: "유카이가 알현을 받는 공식 행사장. 다리가 닿지 않는 거대 옥좌가 포인트.", icon: "Crown" },
  { id: "library", name: "집무실 & 정무실", description: "유카이의 업무와 키트러스의 내정 처리가 이루어지는 마왕성의 심장부.", icon: "ScrollText" },
  { id: "training", name: "군사구역", description: "폴로드가 총괄하는 지휘실, 연무장 등이 있는 가장 활발하고 시끄러운 곳.", icon: "Sword" },
  { id: "bedroom", name: "마왕 침실", description: "유카이와 키틀로가 함께 잠드는 아기자기한 비밀 공간. 함부로 들어가면 큰일 난다.", icon: "Heart" },
  { id: "prison", name: "지하 감옥 & 정원", description: "질서를 어긴 자들을 가두는 곳과, 의외의 평화가 깃든 성 곳곳의 쉼터.", icon: "Ban" }
];
