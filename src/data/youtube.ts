import { YOUTUBE_CHANNEL_URL } from './links';

export type YouTubeCategory = 'game' | 'music' | 'live' | 'shorts';

export interface YouTubeVideo {
  id: string;
  title: string;
  category: YouTubeCategory;
  categoryLabel: string;
  description: string;
  date: string;
  url: string;
  thumbnail: string;
}

const CHANNEL_ID = 'UCAWWGP96WKyyLFT8nZni0hA';
const CHANNEL_URL = YOUTUBE_CHANNEL_URL;

const thumb = (videoId: string) => `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

export const YOUTUBE_CHANNEL = {
  name: '우리집 메이드 3인방',
  channelId: CHANNEL_ID,
  url: CHANNEL_URL,
  videosUrl: `${CHANNEL_URL}/videos`,
  shortsUrl: `${CHANNEL_URL}/shorts`,
  liveUrl: `${CHANNEL_URL}/streams`,
  description:
    '직접 기획·제작·운영 중인 실제 유튜브 채널입니다. AI 버추얼 메이드 루나·루카·엘림 3인방의 게임 트레일러, 100% 생성형 AI 뮤직비디오, 2D 애니메이션 쇼츠, 매일 이어지는 라이브 방송을 만나볼 수 있습니다.',
  tags: ['AI 버추얼 크리에이터', '2D 애니메이션', '게임 트레일러', 'AI 뮤직비디오', '라이브 방송'],
};

export const YOUTUBE_FEATURED_VIDEO: YouTubeVideo = {
  id: 'ke_uGvolinY',
  title: '[공식 트레일러] 녹턴 시티 : 잊힌 종소리 | 다크 판타지 HD-2D 액션 RPG',
  category: 'game',
  categoryLabel: '공식 트레일러',
  description:
    '루나·루카·엘림 3인방이 펼치는 다크 판타지 HD-2D 액션 RPG. 30개 챕터와 32종 보스, 2D 애니메이션 컷신과 보이스까지 담은 공식 시네마틱 트레일러입니다.',
  date: '2026.12.23',
  url: 'https://www.youtube.com/watch?v=ke_uGvolinY',
  thumbnail: thumb('ke_uGvolinY'),
};

export const YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: 'F3oEwc6O1E8',
    title: '녹턴 시티 : 잊힌 종소리 — 2분 전투 트레일러',
    category: 'game',
    categoryLabel: '게임 트레일러',
    description:
      '3인방 협동 전투, 8개 바이옴 Three.js 3D 공간, 보스전과 궁극기 2D 애니메이션 컷신을 담은 2분 전투 트레일러(개발 단계)입니다.',
    date: '2026.12.23',
    url: 'https://www.youtube.com/watch?v=F3oEwc6O1E8',
    thumbnail: thumb('F3oEwc6O1E8'),
  },
  {
    id: 'wXcIOMT7azI',
    title: 'MUSE No.14 MONA — 불러줘 (Call My Name)',
    category: 'music',
    categoryLabel: 'AI 뮤직비디오',
    description:
      'NEXMUSE 2027 글로벌 AI 뮤직비디오 콘테스트 출품작. 음악·이미지·영상·보컬을 생성형 AI와 FFmpeg·Python 파이프라인으로 제작했습니다.',
    date: '2026.12.25',
    url: 'https://www.youtube.com/watch?v=wXcIOMT7azI',
    thumbnail: thumb('wXcIOMT7azI'),
  },
  {
    id: 'u3yBa7ebSTY',
    title: '[LIVE] 우리집 메이드 3인방 공식 게임 영상 리뷰!',
    category: 'live',
    categoryLabel: '라이브 방송',
    description:
      '루나·루카·엘림이 매일 오전 11시부터 밤 10시까지 이어가는 자율 방송. 게임 리뷰, 오리지널 노래, 시청자 채팅 소통을 직접 운영합니다.',
    date: '2026.12.26',
    url: 'https://www.youtube.com/watch?v=u3yBa7ebSTY',
    thumbnail: thumb('u3yBa7ebSTY'),
  },
  {
    id: 'y8lNiFwfpY8',
    title: '"산타에게 그만 부탁하세요!" 루카·엘림 질투 폭발',
    category: 'shorts',
    categoryLabel: '2D 애니메이션 쇼츠',
    description:
      '캐릭터 상황극을 2D 애니메이션 숏폼으로 제작한 크리스마스 시즌 에피소드. 주인님이 산타에게 빌린 진짜 소원이 공개됩니다.',
    date: '2026.12.24',
    url: 'https://www.youtube.com/shorts/y8lNiFwfpY8',
    thumbnail: thumb('y8lNiFwfpY8'),
  },
];
