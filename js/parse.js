/** 단축어가 파일 앱에 저장한 글을 읽습니다. 모양은 source/build.py의 note와 같아야 합니다.
    파일 이름: 회의 2027-01-01 09.30.15.txt   첫 줄: 회의 2027-01-01 09:30   그다음: 화자 A: 말 (빈 줄로 나뉨) */
const WAITING = 'NicolasCage-waiting';
const SAID = /^(?:화자|Speaker|Person) ([^:\s]{1,12}): ([\s\S]*)$/;

export function parse(name, text) {
  name = name.normalize('NFC');
  text = text.replace(/^\ufeff/, '').replace(/\r\n?/g, '\n');
  const head = text.split('\n', 1)[0];
  const day = head.match(/^(?:회의|Meeting|Besprechung) (\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)$/);
  if (!day || name.startsWith(WAITING)) return null;
  const [y, mo, d, h, mi] = day.slice(1).map(Number);
  const sec = name.match(/(\d{4}-\d\d-\d\d \d\d\.\d\d\.(\d\d))/); // 같은 분에 두 번 녹음해도 초로 구별합니다
  const id = sec ? sec[1] : `${day[0].split(' ').slice(1).join(' ').replace(':', '.')}`;
  const parts = text.slice(head.length).trim().split(/\n{2,}/).filter(Boolean).map((p) => {
    const m = p.match(SAID);
    return m ? { who: m[1], text: m[2].trim() } : { who: '', text: p.trim() };
  });
  // 말한 사람이 없는 한 줄은 "말소리가 없어요" 같은 안내입니다
  return { id, kind: 'text', started_at: new Date(y, mo - 1, d, h, mi, sec ? Number(sec[2]) : 0).getTime() / 1000, title: '', names: {}, parts: parts.some((p) => p.who) ? parts : [] };
}

/** 앱에서 시작한 기록과 가져온 글이 같은 녹음인지 시각으로 봅니다. 단축어가 열리고 메뉴를 고르는 시간을 봐줍니다. */
export function sameStart(starts, m) {
  const near = starts.filter((s) => m.started_at - s.started_at > -60 && m.started_at - s.started_at < 180);
  return near.sort((a, b) => Math.abs(a.started_at - m.started_at) - Math.abs(b.started_at - m.started_at))[0];
}
