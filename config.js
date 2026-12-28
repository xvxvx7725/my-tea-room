// 로그인 서버 설정. url과 key를 채우고 login을 true로 하면 회원가입과 로그인이 켜져요.
// 꺼 두면 로그인 없이, 각자의 브라우저에만 저장되는 게임으로 열려요.
window.DADO = {
  login: true,    // false로 바꾸면 회원가입과 로그인이 닫혀요.
  url: 'https://xqqdlxbiqmcyqwzirndw.supabase.co',        // Supabase 프로젝트 주소. 예: https://abcdefgh.supabase.co
  key: 'sb_publishable_ccnX_vu7wDWCLW4JGR1k2w_F74ohCiX',        // 공개 키(sb_publishable_ 로 시작). 비밀 키(sb_secret_)는 절대 넣지 마세요.
  mail: false,    // 메일 발송(SMTP)을 연결했으면 true. '비밀번호를 잊었어요'가 보여요.
  social: [],     // Supabase에서 켠 간편 로그인. 예: ['google', 'kakao']
  owner: '나만의 찻집 운영자',      // 개인정보 처리방침에 적을 운영자 이름
  contact: 'xvxvx7725@gmail.com'     // 개인정보 처리방침에 적을 문의 이메일
};
