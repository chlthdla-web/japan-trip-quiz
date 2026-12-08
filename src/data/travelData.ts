import type {
  CityId,
  CityProfile,
  CityScoreEntry,
  CityWeights,
  QuizQuestion,
  ScoreSummary,
} from '../types/travel';

export const COVER_IMAGE_PATH = '/src/assets/images/magazine_cover_japan_1796691585769.jpg';

export const CITY_ORDER: CityId[] = ['Tokyo', 'Osaka', 'Kyoto', 'Fukuoka'];

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1_dinner',
    indexLabel: '01',
    category: '첫날 밤의 식탁',
    prompt: '도착한 첫날 밤, 가장 먼저 자리를 잡고 싶은 식탁은 어디인가요?',
    subtitle: '2박 3일 여정의 첫인상을 결정짓는 미식의 장면을 골라보세요.',
    options: [
      {
        id: 'q1_a',
        label: '활기찬 골목 노포에서 철판 위 지글거리는 쿠시카츠와 생맥주',
        detail: '기분 좋은 소음과 투박하지만 정겨운 접객이 있는 밤',
        weights: { Osaka: 3, Fukuoka: 2, Tokyo: 0, Kyoto: 0 },
      },
      {
        id: 'q1_b',
        label: '예약해 둔 카운터 석에서 셰프의 손끝을 바라보는 모던 가이세키·일식',
        detail: '도시의 정교한 미감과 세련된 페어링이 빛나는 저녁',
        weights: { Osaka: 0, Tokyo: 3, Kyoto: 2, Fukuoka: 0 },
      },
      {
        id: 'q1_c',
        label: '나무 격자문 너머 은은한 조명 아래, 제철 채소와 두부 요리 한 상',
        detail: '조용한 대화가 흐르고 계절의 온도가 혀끝에 남는 식사',
        weights: { Osaka: 0, Tokyo: 1, Kyoto: 3, Fukuoka: 0 },
      },
      {
        id: 'q1_d',
        label: '강변 포장마차(야타이)에 옹기종기 앉아 즐기는 진한 돈코츠 라멘과 꼬치',
        detail: '낯선 이들과 어깨를 맞대고 나누는 소박한 밤의 온기',
        weights: { Osaka: 1, Tokyo: 0, Kyoto: 0, Fukuoka: 3 },
      },
    ],
  },
  {
    id: 'q2_morning',
    indexLabel: '02',
    category: '아침의 리듬',
    prompt: '둘째 날 아침, 눈을 뜨자마자 시작하고 싶은 첫 일과는 무엇인가요?',
    subtitle: '내가 가장 편안하게 느끼는 여행의 속도를 떠올려 보세요.',
    options: [
      {
        id: 'q2_a',
        label: '새벽 안개가 걷히기 전, 인기척 없는 사찰 돌계단과 대나무 숲 산책',
        detail: '오직 새소리와 발걸음 소리만 들리는 고요한 아침 시간',
        weights: { Osaka: 0, Tokyo: 0, Kyoto: 3, Fukuoka: 1 },
      },
      {
        id: 'q2_b',
        label: '감각적인 로스터리 카페에서 드립 커피 한 잔과 크루아상 브런치',
        detail: '잘 정돈된 동네 거리를 구경하며 여유롭게 깨어나는 오전',
        weights: { Osaka: 0, Tokyo: 3, Kyoto: 1, Fukuoka: 2 },
      },
      {
        id: 'q2_c',
        label: '재래시장 오픈 시간에 맞춰 갓 구운 타코야키와 시장 간식 투어',
        detail: '상인들의 활기찬 인사로 하루의 에너지를 채우는 아침',
        weights: { Osaka: 3, Tokyo: 0, Kyoto: 0, Fukuoka: 2 },
      },
      {
        id: 'q2_d',
        label: '도심 속 거대한 호수 공원을 천천히 조깅하거나 벤치에서 햇살 쬐기',
        detail: '바쁘지 않게 숨을 고르며 로컬의 일상에 스며드는 시간',
        weights: { Osaka: 0, Tokyo: 1, Kyoto: 1, Fukuoka: 3 },
      },
    ],
  },
  {
    id: 'q3_neighborhood',
    indexLabel: '03',
    category: '도시의 결',
    prompt: '발길이 닿는 대로 걸을 때, 어떤 풍경 앞에서 자꾸 멈춰 서게 되나요?',
    subtitle: '사진으로 남기고 싶은 거리의 질감과 건축적 배경을 선택하세요.',
    options: [
      {
        id: 'q3_a',
        label: '유리와 노출 콘크리트 건축, 세련된 쇼윈도가 이어지는 현대적 대로',
        detail: '동시대 디자인과 패션의 최전선이 펼쳐지는 도시 풍경',
        weights: { Osaka: 0, Tokyo: 3, Kyoto: 0, Fukuoka: 1 },
      },
      {
        id: 'q3_b',
        label: '세월이 내려앉은 삼나무 목조 가옥(마치야)과 좁은 돌바닥 골목',
        detail: '수백 년의 시간이 겹겹이 쌓인 정갈한 전통의 디테일',
        weights: { Osaka: 0, Tokyo: 0, Kyoto: 3, Fukuoka: 0 },
      },
      {
        id: 'q3_c',
        label: '운하의 네온사인과 낡은 아케이드 상점가가 뒤섞인 생동감 있는 거리',
        detail: '화려함과 서민적인 풍경이 거침없이 어우러진 에너지',
        weights: { Osaka: 3, Tokyo: 1, Kyoto: 0, Fukuoka: 1 },
      },
      {
        id: 'q3_d',
        label: '바다 내음이 스치는 넓은 보행로와 나지막한 스카이라인의 항구 도시',
        detail: '시야가 트여 답답함이 없고 공항에서 도심까지 가까운 여유',
        weights: { Osaka: 0, Tokyo: 0, Kyoto: 0, Fukuoka: 3 },
      },
    ],
  },
  {
    id: 'q4_transit',
    indexLabel: '04',
    category: '이동의 스케일',
    prompt: '2박 3일의 짧은 일정, 하루 동안의 이동 반경은 어느 정도가 적당한가요?',
    subtitle: '체력과 동선의 효율성 중 무엇을 더 우선시하나요?',
    options: [
      {
        id: 'q4_a',
        label: '지하철 노선을 촘촘히 타며 시부야·아오야마·다이칸야마를 넘나드는 탐험',
        detail: '조금 많이 걷더라도 매 구역마다 완전히 다른 문화를 경험',
        weights: { Osaka: 1, Tokyo: 3, Kyoto: 0, Fukuoka: 0 },
      },
      {
        id: 'q4_b',
        label: '공항에서 도심까지 15분, 도보와 짧은 버스로 가볍게 도는 콤팩트 동선',
        detail: '이동 피로를 줄이고 한 곳에서 천천히 머무르는 실속 여행',
        weights: { Osaka: 1, Tokyo: 0, Kyoto: 0, Fukuoka: 3 },
      },
      {
        id: 'q4_c',
        label: '한 구역의 정원과 골목을 반나절 이상 걸으며 사색에 잠기는 도보 중심 동선',
        detail: '수많은 명소를 찍기보다 한 풍경 안에 깊게 머무르는 방식',
        weights: { Osaka: 0, Tokyo: 0, Kyoto: 3, Fukuoka: 1 },
      },
      {
        id: 'q4_d',
        label: '난바와 우메다 거점을 중심으로 먹고 쇼핑하며 쉴 틈 없이 도는 효율 동선',
        detail: '맛집 간 이동 거리가 짧아 하루 5끼도 무리 없이 소화하는 코스',
        weights: { Osaka: 3, Tokyo: 1, Kyoto: 0, Fukuoka: 2 },
      },
    ],
  },
  {
    id: 'q5_afternoon',
    indexLabel: '05',
    category: '오후의 쉼표',
    prompt: '점심 식사 후 나른한 오후 3시, 두 시간의 자유시간이 주어진다면?',
    subtitle: '여행지에서의 휴식과 영감을 채우는 당신만의 방식입니다.',
    options: [
      {
        id: 'q5_a',
        label: '현대 미술관의 고요한 전시실과 독립 서점의 큐레이션 코너 둘러보기',
        detail: '새로운 영감과 시각적 자극을 조용히 흡수하는 시간',
        weights: { Osaka: 0, Tokyo: 3, Kyoto: 2, Fukuoka: 0 },
      },
      {
        id: 'q5_b',
        label: '이끼 정원이 내다보이는 다실에서 말차 한 잔과 화과자 음미하기',
        detail: '정적인 풍경 앞에서 마음의 소음을 가라앉히는 다도 체험',
        weights: { Osaka: 0, Tokyo: 0, Kyoto: 3, Fukuoka: 0 },
      },
      {
        id: 'q5_c',
        label: '로컬 백화점 지하 식품관 구경 후, 골목 오래된 킷사텐(다방)에서 파르페',
        detail: '레트로한 찻집 감성과 소소한 먹거리 쇼핑의 즐거움',
        weights: { Osaka: 3, Tokyo: 1, Kyoto: 1, Fukuoka: 1 },
      },
      {
        id: 'q5_d',
        label: '스페셜티 커피 바에서 원두 테이스팅을 즐긴 뒤 바다 근처 공원 산책',
        detail: '과하지 않은 세련됨 속에서 느긋하게 보내는 오후',
        weights: { Osaka: 0, Tokyo: 1, Kyoto: 0, Fukuoka: 3 },
      },
    ],
  },
  {
    id: 'q6_shopping',
    indexLabel: '06',
    category: '수집의 취향',
    prompt: '여행 가방 한켠에 꼭 챙겨 돌아오고 싶은 전리품은 무엇인가요?',
    subtitle: '소비를 통해 드러나는 개인의 취향을 선택해 주세요.',
    options: [
      {
        id: 'q6_a',
        label: '디자이너 편집숍의 한정판 의류, 바이닐 레코드, 감각적인 문구류',
        detail: '안목 있는 셀렉트 숍에서 발견한 희소한 오브제',
        weights: { Osaka: 1, Tokyo: 3, Kyoto: 0, Fukuoka: 1 },
      },
      {
        id: 'q6_b',
        label: '장인이 빚은 소박한 도자기 다기, 수제 향(인센스), 우지 말차 잎',
        detail: '집에 돌아와서도 일상 공간을 차분하게 채워줄 공예품',
        weights: { Osaka: 0, Tokyo: 1, Kyoto: 3, Fukuoka: 0 },
      },
      {
        id: 'q6_c',
        label: '돈키호테·마트에서 싹쓸이한 지역 한정 과자, 라멘 밀키트, 드럭스토어 템',
        detail: '주변 지인들과 아낌없이 나누는 실용적이고 풍성한 쇼핑',
        weights: { Osaka: 3, Tokyo: 1, Kyoto: 0, Fukuoka: 2 },
      },
      {
        id: 'q6_d',
        label: '로컬 베이커리의 명란 바게트, 아담한 편집숍의 캔들, 큐슈산 드립백',
        detail: '과소비 없이 취향이 묻어나는 작고 확실한 로컬 기프트',
        weights: { Osaka: 0, Tokyo: 1, Kyoto: 1, Fukuoka: 3 },
      },
    ],
  },
  {
    id: 'q7_night',
    indexLabel: '07',
    category: '해 질 녘 이후',
    prompt: '도시의 가로등이 하나둘 켜질 무렵, 가장 끌리는 밤의 모습은?',
    subtitle: '하루를 마무리하는 밤의 분위기가 최종 목적지를 가릅니다.',
    options: [
      {
        id: 'q7_a',
        label: '마천루의 야경이 한눈에 내려다보이는 재즈 바 혹은 루프탑 칵테일 바',
        detail: '도시의 거대한 불빛과 어우러지는 세련된 밤의 여운',
        weights: { Osaka: 1, Tokyo: 3, Kyoto: 0, Fukuoka: 0 },
      },
      {
        id: 'q7_b',
        label: '화려한 전광판 아래 웃음소리가 끊이지 않는 유흥가와 심야 오코노미야키',
        detail: '밤이 깊어질수록 열기가 더해지는 뜨거운 미식 파티',
        weights: { Osaka: 3, Tokyo: 1, Kyoto: 0, Fukuoka: 1 },
      },
      {
        id: 'q7_c',
        label: '강물 위로 등불이 어른거리는 좁은 목조 골목을 산책한 뒤 온천욕',
        detail: '말수가 줄어들고 물소리와 밤공기만 남는 고즈넉한 밤',
        weights: { Osaka: 0, Tokyo: 0, Kyoto: 3, Fukuoka: 1 },
      },
      {
        id: 'q7_d',
        label: '뜨끈한 모츠나베(곱창전골)에 하이볼 한 잔, 강변을 따라 가벼운 야간 산책',
        detail: '부담 없는 가격과 푸짐한 인심, 기분 좋은 포만감의 밤',
        weights: { Osaka: 2, Tokyo: 0, Kyoto: 0, Fukuoka: 3 },
      },
    ],
  },
  {
    id: 'q8_memory',
    indexLabel: '08',
    category: '남겨질 잔상',
    prompt: '2박 3일 여행을 마치고 돌아온 뒤, 가장 먼저 그리워질 감정은 무엇인가요?',
    subtitle: '이번 여행이 지금의 나에게 건네주길 바라는 한 문장을 고르세요.',
    options: [
      {
        id: 'q8_a',
        label: '"세상이 이렇게 넓고 감각적이구나" 하는 낯설지만 짜릿한 영감',
        detail: '끊임없이 움직이는 거대 도시가 주는 지적·미학적 자극',
        weights: { Osaka: 0, Tokyo: 3, Kyoto: 1, Fukuoka: 0 },
      },
      {
        id: 'q8_b',
        label: '"정말 원 없이 먹고 웃었다" 싶은 유쾌하고 풍요로운 해방감',
        detail: '일상의 스트레스를 단번에 날려버리는 화끈한 즐거움',
        weights: { Osaka: 3, Tokyo: 0, Kyoto: 0, Fukuoka: 2 },
      },
      {
        id: 'q8_c',
        label: '"잠시 멈춰 서길 참 잘했다" 싶은 마음의 정돈과 깊은 고요',
        detail: '오래된 시간 속에서 나 자신의 속도를 되찾은 위안',
        weights: { Osaka: 0, Tokyo: 0, Kyoto: 3, Fukuoka: 1 },
      },
      {
        id: 'q8_d',
        label: '"다음 주말에 또 오고 싶다" 싶은 다정하고 부담 없는 편안함',
        detail: '멀지 않은 곳에서 언제든 나를 반겨줄 것 같은 아지트 같은 도시',
        weights: { Osaka: 1, Tokyo: 0, Kyoto: 1, Fukuoka: 3 },
      },
    ],
  },
];

export const CITIES: Record<CityId, CityProfile> = {
  Tokyo: {
    id: 'Tokyo',
    nameKo: '도쿄',
    nameEn: 'Tokyo',
    nameJp: '東京',
    issueTag: 'Issue 01 · 동시대 아카이브',
    headline: '정교한 감각과 끝없는 레이어가 공존하는 거대 도시',
    deck: '아오야마의 건축 미학부터 시모키타자와의 바이닐 숍까지, 매 골목이 하나의 큐레이션 전시처럼 펼쳐집니다.',
    curatorEssay:
      '당신의 선택은 도시의 밀도와 미학적 완성도, 그리고 새로운 영감을 향한 호기심을 가리킵니다. 도쿄는 2박 3일이라는 짧은 시간에도 가장 선명한 대비를 경험하게 해주는 도시입니다. 아침에는 햇살이 스미는 요요기 공원의 고요를, 오후에는 오모테산도와 다이칸야마의 정제된 디자인 숍을, 밤에는 도심의 스카이라인을 마주하며 취향의 지평을 넓혀보세요.',
    imagePath: '/src/assets/images/city_tokyo_editorial_1796691585955.jpg',
    imageCaption: 'Fig. 01 — 오후의 빛이 유리 파사드와 가로수 사이로 스며드는 도쿄 아오야마 거리.',
    keywords: ['건축과 디자인', '카운터 미식', '골목 편집숍'],
    paceNote: '하루 평균 14,000보 · 지하철 환승 중심의 입체적 동선',
    bestSeason: '맑은 가을빛이 내려앉는 10–11월, 혹은 벚꽃이 흐드러진 4월 초',
    neighborhoods: [
      {
        name: '아오야마 & 오모테산도',
        role: '건축과 하이엔드 큐레이션',
        description: '세계적 건축가들이 설계한 플래그십 스토어와 네즈 미술관의 정원이 나란히 이어집니다.',
      },
      {
        name: '나카메구로 & 다이칸야마',
        role: '서점과 스페셜티 커피',
        description: '츠타야 서점을 중심으로 독립 부티크와 운하 변 로스터리가 차분한 오후를 채웁니다.',
      },
      {
        name: '기요스미시라카와',
        role: '로컬 로스터리 & 아트',
        description: '도쿄 현대미술관과 창고를 개조한 카페들이 어우러진 차세대 문화 지구입니다.',
      },
    ],
    itinerary: [
      {
        day: 1,
        label: 'Day 1 · 도착과 도심의 첫 장면',
        themeTitle: '아오야마의 저녁 빛과 시부야의 밤',
        summary: '도심 체크인 후 동쪽과 서쪽의 가장 감각적인 거리를 걸으며 도쿄의 스케일을 체감하는 첫날.',
        slots: [
          {
            period: '오후',
            time: '15:00',
            title: '체크인 및 오모테산도 건축 산책',
            neighborhood: '아오야마',
            description: '짐을 푼 뒤 프라다 아오야마 빌딩과 골목 편집숍을 따라 걸으며 첫 커피 한 잔으로 여독을 풉니다.',
          },
          {
            period: '해 질 녘',
            time: '17:30',
            title: '시부야 스카이 혹은 롯폰기 전망 감상',
            neighborhood: '시부야 · 롯폰기',
            description: '도쿄 타워와 끝없는 도시의 불빛이 붉은 노을에서 푸른 어스름으로 변하는 매직 아워를 만납니다.',
          },
          {
            period: '저녁',
            time: '19:30',
            title: '모던 카운터 야키토리 & 내추럴 와인',
            neighborhood: '에비스',
            description: '훈연 향이 은은한 숯불 야키토리 코스와 소믈리에가 추천하는 내추럴 와인으로 첫날 밤을 엽니다.',
          },
          {
            period: '심야',
            time: '22:00',
            title: '바이닐 리스닝 바에서 칵테일 한 잔',
            neighborhood: '시부야 우다가와초',
            description: '아날로그 LP 사운드가 공간을 채우는 조용한 바에서 도쿄의 밤을 차분히 마무리합니다.',
          },
        ],
      },
      {
        day: 2,
        label: 'Day 2 · 취향의 정수를 수집하는 하루',
        themeTitle: '공원, 미술관, 그리고 다이칸야마의 오후',
        summary: '아침의 싱그러움부터 밤의 미식까지 도쿄가 가진 다양한 결을 가장 깊게 누리는 핵심 일정.',
        slots: [
          {
            period: '오전',
            time: '09:00',
            title: '토미가야 베이커리 모닝과 요요기 공원 산책',
            neighborhood: '요요기 공원',
            description: '갓 구운 사워도우와 에스프레소를 손에 들고 울창한 공원 숲길을 천천히 거닙니다.',
          },
          {
            period: '점심',
            time: '12:30',
            title: '네즈 미술관 관람 및 정원 찻집 점심',
            neighborhood: '미나미아오야마',
            description: '대나무 회랑을 지나 고미술 전시를 감상하고, 정원 내 카페에서 가벼운 우동과 다과를 즐깁니다.',
          },
          {
            period: '오후',
            time: '15:00',
            title: '다이칸야마 T-SITE 서점과 나카메구로 골목 탐방',
            neighborhood: '다이칸야마 · 나카메구로',
            description: '디자인 잡지와 사진집을 둘러본 뒤 메구로 강변의 라이프스타일 숍과 문구점을 구경합니다.',
          },
          {
            period: '밤',
            time: '19:30',
            title: '긴자 혹은 니혼바시 스시 오마카세·이자카야',
            neighborhood: '긴자',
            description: '정갈한 에도마에 스시 또는 제철 해산물 이자카야에서 여행 둘째 날의 깊은 미식을 경험합니다.',
          },
        ],
      },
      {
        day: 3,
        label: 'Day 3 · 여백과 마지막 수집',
        themeTitle: '기요스미시라카와의 고요한 오전',
        summary: '서두르지 않고 동쪽 로컬 문화 지구의 카페와 그릇 숍을 들러 여운을 챙기는 귀국일.',
        slots: [
          {
            period: '오전',
            time: '09:30',
            title: '창고 개조 로스터리 모닝 커피',
            neighborhood: '기요스미시라카와',
            description: '높은 천장과 햇살이 들어오는 로스터리 카페에서 싱글 오리진 드립 커피와 원두를 고릅니다.',
          },
          {
            period: '점심',
            time: '12:00',
            title: '도쿄역 인근 소바 명가 또는 츠키지 해산물 덮밥',
            neighborhood: '니혼바시 · 마루노우치',
            description: '직접 제분한 메밀 소바 한 그릇으로 깔끔하고 담백한 마지막 점심을 마칩니다.',
          },
          {
            period: '오후',
            time: '14:00',
            title: '마루노우치 브릭 스퀘어 선물 구매 및 공항 이동',
            neighborhood: '도쿄역',
            description: '정갈한 화과자와 티 선물을 챙긴 뒤 리무진 또는 나리타 익스프레스로 여유롭게 공항으로 향합니다.',
          },
        ],
      },
    ],
  },

  Osaka: {
    id: 'Osaka',
    nameKo: '오사카',
    nameEn: 'Osaka',
    nameJp: '大阪',
    issueTag: 'Issue 02 · 풍요로운 식도락',
    headline: '부엌의 김과 웃음소리가 식지 않는 유쾌한 미식의 수도',
    deck: '천하의 부엌이라 불리는 거리마다 살아 숨 쉬는 철판의 열기와, 사람 사는 온기가 2박 3일을 꽉 채웁니다.',
    curatorEssay:
      '당신은 여행지에서 느끼는 생동감, 망설임 없이 고를 수 있는 다채로운 먹거리, 그리고 일상의 피로를 날려줄 활력을 무엇보다 소중히 여깁니다. 오사카는 격식보다 진심을, 관망보다 참여를 권하는 도시입니다. 노렌을 젖히고 들어가 마주하는 투박하지만 완벽한 한 접시와 골목을 수놓는 네온사인이 2박 3일 내내 당신의 미각과 기분을 최고조로 끌어올립니다.',
    imagePath: '/src/assets/images/city_osaka_editorial_1796691585385.jpg',
    imageCaption: 'Fig. 02 — 해 질 녘 난바 뒷골목 이자카야 노렌 아래 피어오르는 뜨거운 김과 활기.',
    keywords: ['노포 미식', '골목 타치노미', '압도적 접근성'],
    paceNote: '하루 4–5끼 소화 가능 · 난바와 우메다 중심의 초고효율 동선',
    bestSeason: '야외 테라스와 골목 산책이 즐거운 3–5월, 선선한 10–11월',
    neighborhoods: [
      {
        name: '우라난바 & 호젠지 요코초',
        role: '뒷골목 이자카야 성지',
        description: '이끼 낀 부동명왕 주변 좁은 골목에 수십 년 된 오코노미야키와 꼬치집이 밀집해 있습니다.',
      },
      {
        name: '나카자키초',
        role: '빈티지와 소규모 카페 거리',
        description: '전쟁을 피한 오래된 목조 가옥들이 아기자기한 빈티지 숍과 로스터리 카페로 변신했습니다.',
      },
      {
        name: '기타하마 & 나카노시마',
        role: '강변 브런치 & 근대 건축',
        description: '도사보리 강을 바라보는 테라스 카페와 붉은 벽돌 중앙공회당이 색다른 여유를 선사합니다.',
      },
    ],
    itinerary: [
      {
        day: 1,
        label: 'Day 1 · 천하의 부엌으로 입장',
        themeTitle: '난바의 네온과 우라난바 첫 잔',
        summary: '공항 도착 직후 난바 중심부로 직행해 오사카 특유의 미식 에너지를 온몸으로 맞이하는 첫날.',
        slots: [
          {
            period: '오후',
            time: '15:30',
            title: '구로몬 시장 간식 탐방 및 갓 구운 타코야키',
            neighborhood: '닛폰바시 · 난바',
            description: '체크인 후 걸어 나와 바삭하고 촉촉한 타코야키와 가리비 구이로 오사카 식도락의 워밍업을 시작합니다.',
          },
          {
            period: '해 질 녘',
            time: '18:00',
            title: '호젠지 요코초 돌바닥 골목 산책',
            neighborhood: '도톤보리 남측',
            description: '화려한 메인 거리를 살짝 벗어나 등불이 켜지는 고즈넉한 이끼 사찰 골목의 정취를 느낍니다.',
          },
          {
            period: '저녁',
            time: '19:30',
            title: '오코노미야키 노포와 철판 야키소바',
            neighborhood: '우라난바',
            description: '장인이 20분간 공들여 구워낸 두툼한 오코노미야키와 시원한 생맥주로 첫날 밤의 정점을 찍습니다.',
          },
          {
            period: '심야',
            time: '22:00',
            title: '타치노미(서서 마시는 술집)와 심야 라멘',
            neighborhood: '난바 뒷골목',
            description: '현지 직장인들과 나란히 서서 가볍게 한 잔 더 기울인 뒤 유자 쇼유 라멘으로 속을 달랩니다.',
          },
        ],
      },
      {
        day: 2,
        label: 'Day 2 · 빈티지 골목에서 야경과 쿠시카츠까지',
        themeTitle: '강변의 오전과 신세카이의 밤',
        summary: '낮에는 나카자키초와 기타하마의 감성 골목을, 밤에는 원조 쿠시카츠와 도심 야경을 즐기는 하루.',
        slots: [
          {
            period: '오전',
            time: '09:30',
            title: '기타하마 강변 테라스에서 프렌치토스트와 커피',
            neighborhood: '기타하마',
            description: '강바람이 부는 테라스에 앉아 어젯밤과 다른 오사카의 모던하고 차분한 아침을 맞이합니다.',
          },
          {
            period: '점심',
            time: '12:30',
            title: '나카자키초 빈티지 숍 탐방 & 스파이스 카레',
            neighborhood: '나카자키초',
            description: '오사카만의 독창적인 문화인 스파이스 카레 전문점에서 개성 넘치는 향신료의 조화를 맛봅니다.',
          },
          {
            period: '오후',
            time: '15:30',
            title: '우메다 백화점 식품관 디저트 & 한큐 숍 구경',
            neighborhood: '우메다',
            description: '지하 식품관의 정교한 디저트와 리빙 편집숍을 둘러보며 지인들을 위한 선물을 고릅니다.',
          },
          {
            period: '밤',
            time: '19:00',
            title: '츠텐카쿠 야경과 신세카이 원조 쿠시카츠',
            neighborhood: '신세카이',
            description: '레트로한 간판들이 빛나는 거리에서 바삭한 꼬치 튀김과 하이볼을 곁들이며 유쾌한 밤을 보냅니다.',
          },
        ],
      },
      {
        day: 3,
        label: 'Day 3 · 마지막 한 입까지 알차게',
        themeTitle: '오사카성 산책과 551 호라이 만두',
        summary: '오전 산책 후 공항 이동 전까지 오사카의 대표 별미와 쇼핑 리스트를 완벽히 마무리하는 셋째 날.',
        slots: [
          {
            period: '오전',
            time: '09:00',
            title: '오사카성 공원 산책 혹은 신사이바시 모닝 킷사텐',
            neighborhood: '오사카성 · 신사이바시',
            description: '옛 다방에서 두툼한 타마고산도(달걀 샌드위치)와 진한 사이폰 커피로 클래식한 아침을 엽니다.',
          },
          {
            period: '점심',
            time: '12:00',
            title: '장어 덮밥(우나기) 혹은 흑모와규 야키니쿠 런치',
            neighborhood: '난바',
            description: '여행의 대미를 장식하는 든든한 보양식 런치로 마지막까지 아쉬움 없는 식사를 즐깁니다.',
          },
          {
            period: '오후',
            time: '14:30',
            title: '난바 파크스 쇼핑 및 라피트 특급열차 탑승',
            neighborhood: '난카이 난바역',
            description: '갓 찐 551 호라이 고기만두와 한정판 과자를 챙겨 공항까지 막힘없이 이동합니다.',
          },
        ],
      },
    ],
  },

  Kyoto: {
    id: 'Kyoto',
    nameKo: '교토',
    nameEn: 'Kyoto',
    nameJp: '京都',
    issueTag: 'Issue 03 · 시간의 고요',
    headline: '삼나무 향과 이끼 정원 사이로 천천히 흐르는 사색의 도시',
    deck: '새벽안개가 감도는 히가시야마의 돌계단부터 다실의 말차 한 잔까지, 내면의 속도를 되찾아줍니다.',
    curatorEssay:
      '당신의 마음은 지금 북적이는 도심보다 맑은 공기와 사려 깊은 침묵, 그리고 오래된 것들이 품은 단정한 아름다움을 원하고 있습니다. 교토의 진가는 인파가 몰리는 한낮이 아니라 이른 아침과 해 질 녘에 드러납니다. 2박 3일 동안 욕심을 비우고 한두 구역의 정원과 골목, 정갈한 두부·말차 식탁에 집중한다면 일상을 버티게 할 깊은 위안을 얻게 될 것입니다.',
    imagePath: '/src/assets/images/city_kyoto_editorial_1796691586599.jpg',
    imageCaption: 'Fig. 03 — 이른 아침 옅은 안개 너머 탑의 실루엣이 비치는 교토 히가시야마 마치야 거리.',
    keywords: ['정원과 다도', '목조 마치야', '제철 오반자이'],
    paceNote: '하루 2–3곳 집중 · 새벽 산책과 이른 저녁을 권하는 정적 리듬',
    bestSeason: '단풍이 붉게 물드는 11월 중순, 혹은 신록이 짙은 5월의 청단풍 시즌',
    neighborhoods: [
      {
        name: '히가시야마 & 난젠지',
        role: '고찰과 수로각의 사색로',
        description: '철학의 길에서 난젠지로 이어지는 숲과 붉은 벽돌 수로가 압도적인 고요를 선사합니다.',
      },
      {
        name: '기온 & 폰토초',
        role: '오래된 목조 가옥과 강변 밤',
        description: '가모가와 강을 따라 이어지는 나무 격자문과 등불 아래 정갈한 교토 요리가 기다립니다.',
      },
      {
        name: '아라시야마 & 사가노',
        role: '대나무 숲과 계곡 뱃놀이',
        description: '가쓰라 강과 산세가 어우러진 자연 속에서 료칸의 온기와 정갈한 찻집을 만날 수 있습니다.',
      },
    ],
    itinerary: [
      {
        day: 1,
        label: 'Day 1 · 교토의 밤공기를 마주하는 첫날',
        themeTitle: '가모가와 강변 산책과 오반자이 식탁',
        summary: '도착 후 무리하지 않고 강변과 좁은 목조 골목을 걸으며 교토 특유의 차분한 온도에 적응하는 날.',
        slots: [
          {
            period: '오후',
            time: '15:30',
            title: '마치야 숙소 체크인 및 가모가와 강변 산책',
            neighborhood: '시조 가와라마치',
            description: '나무 향이 배어 있는 숙소에 짐을 풀고, 교토 사람들의 휴식처인 강변 둑길을 천천히 걷습니다.',
          },
          {
            period: '해 질 녘',
            time: '17:30',
            title: '기온 시라카와와 야사카 신사 등불 구경',
            neighborhood: '기온',
            description: '버드나무가 늘어진 작은 냇가와 붉은 누문이 어스름 속에서 빛을 발하는 시간을 거닙니다.',
          },
          {
            period: '저녁',
            time: '19:00',
            title: '교토 가정식 오반자이 혹은 유도후(두부 요리)',
            neighborhood: '폰토초 · 기온',
            description: '교토의 맑은 물로 만든 부드러운 유바·두부 요리와 제철 나물 반찬으로 속이 편안한 저녁을 듭니다.',
          },
          {
            period: '심야',
            time: '21:30',
            title: '조용한 마차·사케 바에서 밤의 여운',
            neighborhood: '기야마치',
            description: '잔잔한 클래식이나 재즈가 흐르는 소규모 바에서 교토산 니혼슈 한 잔으로 하루를 갈무리합니다.',
          },
        ],
      },
      {
        day: 2,
        label: 'Day 2 · 안개 낀 새벽부터 다실의 오후까지',
        themeTitle: '히가시야마의 정원과 철학의 길',
        summary: '가장 이른 아침 교토의 정수를 만나고, 낮에는 정원과 다도로 마음을 가라앉히는 핵심 일정.',
        slots: [
          {
            period: '이른 아침',
            time: '07:30',
            title: '인적 없는 니넨자카·산넨자카 및 기요미즈데라',
            neighborhood: '히가시야마',
            description: '상점들이 문을 열기 전 맑은 아침 공기 속에서 옛 교토의 석조 계단과 목조 건축을 온전히 독점합니다.',
          },
          {
            period: '점심',
            time: '12:00',
            title: '난젠지 인근 정원 뷰 소바와 덴푸라',
            neighborhood: '난젠지',
            description: '이끼 낀 정원과 소나무가 보이는 다다미방에서 바삭한 제철 채소 덴푸라와 냉소바를 즐깁니다.',
          },
          {
            period: '오후',
            time: '14:30',
            title: '은각사·철학의 길 산책 및 일본식 다실(차야)',
            neighborhood: '사쿄구',
            description: '물길을 따라 걸은 뒤 정갈한 찻집에서 갓 격불한 우지 말차와 계절 화과자를 음미합니다.',
          },
          {
            period: '밤',
            time: '19:00',
            title: '가이세키 정찬 또는 아늑한 료칸 스타일 저녁',
            neighborhood: '나카교구',
            description: '그릇 하나에도 계절감을 담아낸 교토 정찬과 따뜻한 반신욕으로 몸의 피로를 완전히 풀어줍니다.',
          },
        ],
      },
      {
        day: 3,
        label: 'Day 3 · 아라시야마의 대나무 숲과 귀국',
        themeTitle: '아침 숲길 산책과 수공예 수집',
        summary: '아침 일찍 대나무 숲의 바람 소리를 듣고 도심으로 돌아와 차분히 선물을 챙기는 마지막 날.',
        slots: [
          {
            period: '오전',
            time: '08:30',
            title: '아라시야마 치쿠린(대나무 숲) & 덴류지 정원',
            neighborhood: '아라시야마',
            description: '바람에 흔들리는 대나무 잎 소리와 연못에 비친 산세를 바라보며 여행의 마지막 아침을 엽니다.',
          },
          {
            period: '점심',
            time: '12:00',
            title: '교토역 인근 가츠동·장어덮밥 혹은 말차 디저트',
            neighborhood: '가라스마 · 교토역',
            description: '교토의 마지막 식사 후 우지 말차 파르페로 달콤한 여운을 남깁니다.',
          },
          {
            period: '오후',
            time: '14:00',
            title: '전통 향(인센스)·도자기 숍 들른 후 하루카 특급 탑승',
            neighborhood: '교토역',
            description: '수제 인센스와 말차 틴 케이스를 캐리어에 담고 하루카 열차로 공항까지 편안히 이동합니다.',
          },
        ],
      },
    ],
  },

  Fukuoka: {
    id: 'Fukuoka',
    nameKo: '후쿠오카',
    nameEn: 'Fukuoka',
    nameJp: '福岡',
    issueTag: 'Issue 04 · 컴팩트 웰니스',
    headline: '공항에서 15분, 도심의 세련됨과 강변 야타이의 온기가 만나는 도시',
    deck: '이동에 쓰는 시간을 아껴 커피 한 잔과 야간 산책, 그리고 풍성한 로컬 미식에 온전히 쏟을 수 있습니다.',
    curatorEssay:
      '당신은 지금 무리한 스케줄 대신 "적당히 세련되고, 적당히 다정하며, 가볍게 다녀올 수 있는" 완벽한 균형감을 찾고 있습니다. 후쿠오카는 2박 3일에 가장 최적화된 도시입니다. 오호리 공원의 탁 트인 호수와 야쿠인의 감도 높은 독립 숍, 나카스 강변 포장마차의 낭만까지 도보와 짧은 버스로 막힘없이 이어져 여행 내내 기분 좋은 여유가 흐릅니다.',
    imagePath: '/src/assets/images/city_fukuoka_editorial_1796691586642.jpg',
    imageCaption: 'Fig. 04 — 나카스 강물 위로 노란 등불이 반사되는 후쿠오카 야타이 포장마차 거리.',
    keywords: ['강변 야타이', '15분 초근접', '야쿠인 카페'],
    paceNote: '하루 평균 9,000보 · 피로도 최저, 만족도 최상의 컴팩트 동선',
    bestSeason: '바닷바람과 공원 피크닉이 완벽한 4–5월, 포근한 10월',
    neighborhoods: [
      {
        name: '야쿠인 & 이마이즈미',
        role: '감성 로스터리와 라이프스타일 숍',
        description: '아담한 골목마다 개성 있는 카페, 빈티지 서점, 로컬 베이커리가 숨어 있어 걷기 좋습니다.',
      },
      {
        name: '오호리 공원 & 롯폰마츠',
        role: '호수 산책과 츠타야 서점',
        description: '거대한 도심 호수를 따라 조깅과 피크닉을 즐기고 츠타야 서점에서 느긋한 오후를 보냅니다.',
      },
      {
        name: '나카스 & 텐진',
        role: '야타이 포장마차와 도심 쇼핑',
        description: '해가 지면 강변에 불을 밝히는 야타이와 세련된 텐진 백화점 거리가 도보로 이어집니다.',
      },
    ],
    itinerary: [
      {
        day: 1,
        label: 'Day 1 · 15분 만에 닿는 저녁의 낭만',
        themeTitle: '하카타 체크인과 나카스 야타이 투어',
        summary: '공항에서 도심까지 단 15분 만에 도착해, 첫날 오후부터 바로 후쿠오카의 미식과 밤을 누리는 날.',
        slots: [
          {
            period: '오후',
            time: '15:00',
            title: '하카타·텐진 체크인 및 명란 바게트 간식',
            neighborhood: '하카타 · 나카스',
            description: '도착 직후 호텔에 짐을 두고 유명 베이커리의 갓 구운 명란 바게트로 후쿠오카의 맛을 신고합니다.',
          },
          {
            period: '해 질 녘',
            time: '17:30',
            title: '스이쿄 텐만구 및 나카스 강변 산책',
            neighborhood: '나카스',
            description: '도심 빌딩 사이 작은 신사를 지나 강 위로 하나둘 켜지는 포장마차의 노란 등불을 구경합니다.',
          },
          {
            period: '저녁',
            time: '19:00',
            title: '하카타 모츠나베(곱창전골)와 유자 하이볼',
            neighborhood: '텐진 · 하카타',
            description: '부추와 마늘이 듬뿍 올라간 진한 간장·된장 육수의 모츠나베로 기분 좋은 포만감을 채웁니다.',
          },
          {
            period: '심야',
            time: '21:30',
            title: '나카스·텐진 야타이 포장마차에서 라멘 & 꼬치',
            neighborhood: '나카스 강변',
            description: '포장마차 카운터에 앉아 사장님이 바로 볶아주는 야키라멘과 한 입 교자를 맥주와 함께 나눕니다.',
          },
        ],
      },
      {
        day: 2,
        label: 'Day 2 · 호수의 아침과 야쿠인의 오후',
        themeTitle: '오호리 공원과 감각적인 로컬 골목',
        summary: '복잡한 관광지 대신 현지인들의 가장 사랑받는 공원과 골목 카페를 느긋하게 유영하는 하루.',
        slots: [
          {
            period: '오전',
            time: '09:00',
            title: '오호리 공원 호수 산책 & 호수 변 카페 브런치',
            neighborhood: '오호리 공원',
            description: '넓은 수면을 바라보며 걷다 호숫가 카페에서 따뜻한 팬케이크와 라테로 상쾌한 아침을 맞습니다.',
          },
          {
            period: '점심',
            time: '12:30',
            title: '하카타 돈코츠 라멘 또는 참깨 고등어 정식(고마사바)',
            neighborhood: '아카사카 · 롯폰마츠',
            description: '신선한 규슈산 고등어 회에 고소한 참깨 소스를 곁들인 로컬 정식으로 점심을 즐깁니다.',
          },
          {
            period: '오후',
            time: '14:30',
            title: '야쿠인·이마이즈미 로스터리 카페 & 소품 숍 투어',
            neighborhood: '야쿠인',
            description: '작고 취향이 확실한 캔들·도자기·의류 편집숍을 천천히 둘러보며 숨겨진 카페에서 한숨 돌립니다.',
          },
          {
            period: '밤',
            time: '19:00',
            title: '미즈타키(닭 백숙 전골) 혹은 야키토리 로바타야키',
            neighborhood: '다이묘',
            description: '진하게 우린 닭 육수의 담백한 미즈타키와 함께 후쿠오카 둘째 날 밤을 따뜻하게 마무리합니다.',
          },
        ],
      },
      {
        day: 3,
        label: 'Day 3 · 여유로운 쇼핑과 마지막 커피',
        themeTitle: '텐진 지하상가와 15분 공항 귀환',
        summary: '귀국 당일에도 시간에 쫓기지 않고 브런치와 쇼핑을 모두 챙길 수 있는 후쿠오카만의 특권.',
        slots: [
          {
            period: '오전',
            time: '09:30',
            title: '하카타 우동(고보텐 우동) 혹은 호텔 인근 모닝 커피',
            neighborhood: '하카타',
            description: '바삭한 우엉 튀김이 올라간 부드러운 하카타식 우동으로 속을 따뜻하게 채웁니다.',
          },
          {
            period: '점심',
            time: '12:00',
            title: '텐진 지하상가·미나 텐진 쇼핑 및 함바그·초밥 런치',
            neighborhood: '텐진 · 하카타역',
            description: '아담한 쇼핑몰과 지하상가에서 명란 마요네즈, 규슈 드립백 등 기념품을 가볍게 구입합니다.',
          },
          {
            period: '오후',
            time: '14:30',
            title: '지하철 2정거장, 15분 만에 후쿠오카 공항 도착',
            neighborhood: '하카타역 → 공항',
            description: '비행기 출발 직전까지 도심의 여유를 누리다 순식간에 공항으로 이동해 산뜻하게 귀국합니다.',
          },
        ],
      },
    ],
  },
};

/**
 * Exact weighted scoring loop:
 * scores = { Osaka: 0, Tokyo: 0, Kyoto: 0, Fukuoka: 0 }
 * For each question in questions:
 *     selected_option = user_selects(question)
 *     For city, points in selected_option.weights:
 *         scores[city] += points
 * final_destination = city_with_max_score(scores)
 */
export function computeCityScores(answers: Record<string, string>): ScoreSummary {
  const scores: CityWeights = {
    Osaka: 0,
    Tokyo: 0,
    Kyoto: 0,
    Fukuoka: 0,
  };

  for (const question of QUESTIONS) {
    const selectedOptionId = answers[question.id];
    if (!selectedOptionId) continue;

    const selectedOption = question.options.find((opt) => opt.id === selectedOptionId);
    if (!selectedOption) continue;

    (Object.keys(selectedOption.weights) as CityId[]).forEach((city) => {
      scores[city] += selectedOption.weights[city];
    });
  }

  const totalPoints = (Object.values(scores) as number[]).reduce((sum, val) => sum + val, 0);

  // Tie-break helper: look at final anchor question (q8) and primary culinary question (q1)
  const getTieBreakPriority = (city: CityId): number => {
    let priority = 0;
    const q8Ans = answers['q8_memory'];
    const q1Ans = answers['q1_dinner'];
    const q8Opt = QUESTIONS[7]?.options.find((o) => o.id === q8Ans);
    const q1Opt = QUESTIONS[0]?.options.find((o) => o.id === q1Ans);
    if (q8Opt) priority += q8Opt.weights[city] * 10;
    if (q1Opt) priority += q1Opt.weights[city] * 2;
    return priority;
  };

  const sortedCities = [...CITY_ORDER].sort((a, b) => {
    const diff = scores[b] - scores[a];
    if (diff !== 0) return diff;
    return getTieBreakPriority(b) - getTieBreakPriority(a);
  });

  const maxScore = scores[sortedCities[0]];
  const tiedCities = CITY_ORDER.filter((city) => scores[city] === maxScore && maxScore > 0);

  const ranked: CityScoreEntry[] = sortedCities.map((city, idx) => ({
    city,
    score: scores[city],
    percentage: totalPoints > 0 ? Math.round((scores[city] / totalPoints) * 100) : 25,
    rank: idx + 1,
  }));

  return {
    scores,
    ranked,
    winner: sortedCities[0],
    runnerUp: sortedCities[1],
    totalPoints,
    isTie: tiedCities.length > 1,
    tiedCities,
  };
}
