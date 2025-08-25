import axios from 'axios';

const kakaoApi = axios.create({
  baseURL: 'https://dapi.kakao.com',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `KakaoAK ${process.env.REACT_APP_KAKAO_REST_API_KEY}`,
  },
});

export { kakaoApi };
