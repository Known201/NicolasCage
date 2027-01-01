/** 아이폰과 만나는 곳은 모두 여기에 있습니다. 연습용 페이지와 시험은 이것만 바꿔 끼웁니다. */
import { NAME } from './name.js';

// encodeURIComponent는 작은따옴표를 그대로 둡니다. 주소에서 잘리지 않게 직접 바꿉니다
export const RUN = 'shortcuts://run-shortcut?name=' + encodeURIComponent(NAME).replaceAll("'", '%27');
/** 녹음 없이 밀린 회의만 마무리. 넘기는 글은 source/build.py의 FINISH와 같아야 합니다 */
export const FINISH = `${RUN}&input=text&text=finish`;
const APPS = { notes: 'mobilenotes://', files: 'shareddocuments://' };

export const phone = {
  run() { location.href = RUN; },
  finish() { location.href = FINISH; },
  open(app) { location.href = APPS[app]; },
  copy: (text) => navigator.clipboard.writeText(text),
  /** 파일 앱에서 고른 글 파일들 [{name, text}]. 고르지 않으면 빈 목록 */
  pick: () => new Promise((ok) => {
    const input = Object.assign(document.createElement('input'), { type: 'file', accept: '.txt,text/plain', multiple: true, hidden: true });
    const end = async () => {
      const files = [...input.files].filter((f) => f.size < 5e6);
      input.remove();
      ok(await Promise.all(files.map(async (f) => ({ name: f.name, text: await f.text().catch(() => '') }))));
    };
    input.onchange = end;
    input.oncancel = end;
    document.body.append(input);
    input.click();
  }),
  keep: () => navigator.storage?.persist?.(),
};
