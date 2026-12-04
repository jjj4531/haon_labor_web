// 사무소 기본 정보 — Layout의 구조화 데이터(JSON-LD)와 페이지 본문이 함께 사용합니다.
// 연락처·주소를 바꿀 때는 Header/Footer/location 페이지와 public/llms*.txt도 함께 수정하세요.
export const BUSINESS = {
  name: '하온 노동법률사무소',
  alternateName: ['하온노동법률사무소', '하온 노무사', 'HAON LABOR LAW OFFICE'],
  telephone: '+82-507-1328-1579',
  telephoneDisplay: '0507-1328-1579',
  faxNumber: '+82-51-719-9608',
  email: 'jswcpla@gmail.com',
  address: {
    streetAddress: '백양대로 1167-1, 2층',
    addressLocality: '북구',
    addressRegion: '부산광역시',
    addressCountry: 'KR',
  },
  addressDisplay: '부산광역시 북구 백양대로 1167-1, 2층',
  // location 페이지 네이버 지도 마커와 같은 좌표
  geo: { latitude: 35.2065912, longitude: 129.0044803 },
  mapUrl: 'https://map.naver.com/p/search/부산%20북구%20백양대로%201167-1',
  kakaoChat: 'https://pf.kakao.com/_xhkxccn/chat',
  blog: 'https://blog.naver.com/jswcpla',
  representative: {
    name: '정성우',
    jobTitle: '대표 공인노무사',
    alumniOf: '부산대학교',
  },
  // 두 사이트는 같은 사무소의 서로 다른 안내 사이트입니다.
  laborSite: 'https://하온.com',
  industrialSite: 'https://산재전문.com',
} as const;
