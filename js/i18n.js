import { NAME } from './name.js';

export const LANGS = [['ko', '한국어'], ['en', 'English'], ['de', 'Deutsch']];

const WORDS = {
  ko: {
    cancel: '취소', save: '저장', ok: '확인', back: '뒤로', today: '오늘', yesterday: '어제', meeting_at: '{d} 회의', settings: '설정',
    start: '녹음 시작', bring: '글 가져오기', notes: '메모 열기', files: '파일 앱 열기',
    empty_title: '버튼 하나로 녹음해요', empty_body: '{app} 단축어가 열려 바로 녹음해요. 끝나면 소리는 파일 앱에, 글은 메모에 저장돼요.',
    honest: '이 목록은 저절로 채워지지 않아요. 아이폰이 앱끼리 메모와 파일을 보지 못하게 막아서, 글은 가져오기를 누르고 골라야 여기에 보여요.',
    started_body: '끝났다면 글은 메모 앱에 있어요. 여기서도 보려면 글을 가져오세요.',
    started_title: '{t}에 시작한 녹음', late: '메모가 없나요?', late_body: '새로 녹음하지 않고, 끝나지 않은 회의를 모두 메모까지 마무리해요. 저절로 두 번 맡기지는 않아요.', late_go: '마무리하기',
    bring_how: '파일 앱의 단축어 폴더에서 "회의"로 시작하는 글 파일(.txt)을 고르세요. 여러 개를 한 번에 골라도 돼요. 이미 가져온 글은 두 번 들어가지 않아요.', bring_go: '파일 고르기',
    brought: '글 {n}개를 가져왔어요.', brought_skip: '글 {n}개를 가져왔고, 회의록이 아닌 파일 {k}개는 뺐어요.', brought_none: '회의록 글을 찾지 못했어요. "회의"로 시작하는 .txt 파일을 골라 주세요.',
    no_open: '단축어가 안 열렸나요?', setup: '처음 설정', search: '회의 찾기', no_match: '찾는 말이 들어 있는 회의가 없어요.',
    copy_ask: 'Claude용으로 복사', copy_all: '글만 복사', copied_ask: '정리 부탁과 글을 복사했어요. Claude에 붙여 넣으세요.', copied: '글을 복사했어요.', copy_failed: '복사하지 못했어요. 글을 길게 눌러 직접 복사해 주세요.',
    ask_text: '아래 회의 글로 회의록을 정리해 줘. 요약 세 줄, 결정한 것, 할 일(누가, 무엇을, 언제까지), 아직 안 정한 것 순서로 써 줘. 글에 없는 내용은 지어내지 말고, 잘 안 들린 곳은 확인이 필요하다고 적어 줘.',
    more: '더 보기', rename: '제목 바꾸기', who: '이 사람은 누구예요?', who_body: '이 회의에서만 바뀌어요.', remove: '목록에서 지우기', remove_body: '이 앱의 목록에서만 지워요. 메모와 파일 앱에 있는 것은 그대로 남아요.', remove_go: '지우기', removed: '목록에서 지웠어요.', speaker: '화자', nothing: '말소리가 없는 회의예요.',
    s1: '홈 화면에 추가하기', s1_body: 'Safari 아래쪽의 공유 버튼을 누르고 "홈 화면에 추가"를 고르세요. 그다음 홈 화면의 {app}로 다시 열어 주세요.', s1_done: '홈 화면에서 열었어요.',
    s2: '{app} 단축어 추가하기', s2_body: 'AirDrop으로 받은 {app} 파일을 열고 "단축어 추가"를 누르세요. 같은 이름이 있다고 하면 "대치"를 누르세요. AssemblyAI 키는 첫 녹음 뒤에 한 번 물어요. 키는 아이폰의 단축어 폴더에 저장되고 이 앱은 알지 못해요.', s2_go: '추가했어요',
    s3: '긴 녹음 보내기 허용하기', s3_body: '아이폰 설정 → 앱 → 단축어 → 고급에서 "대용량 데이터 공유 허용"을 켜세요.', s3_go: '켰어요',
    s4: '10초 시험하기', s4_body: '누르고 10초쯤 말한 뒤 중지하세요. 마이크, 파일, 메모, 인터넷을 물으면 "항상 허용"을 고르세요. 잠시 뒤 메모에 글이 생기면 성공이에요.', s4_go: '시험하기', s4_yes: '메모가 생겼어요',
    setup_done: '준비가 끝났어요', setup_done_body: '진짜 회의 전에 화면을 잠근 채 10분 녹음해 보고, 파일 앱의 녹음이 10분인지 꼭 확인하세요.', setup_later: '나중에 하기', setup_end: '시작하기', undo: '다시 하기',
    lang: '말', where: '어디에 저장되나요?', where_body: '소리와 글 파일은 파일 앱, 글은 메모 앱에 있어요. 가져온 글의 사본은 이 아이폰의 이 앱 안에만 있어요. 이 앱은 아무것도 밖으로 보내지 않아요. 글로 바꿀 녹음은 단축어가 AssemblyAI로 보내요.',
    wipe: '이 앱의 기록 모두 지우기', wipe_body: '시작한 기록, 가져온 글, 바꾼 이름이 이 앱에서 사라져요. 메모와 파일 앱에 있는 것은 그대로 남아요.', wiped: '이 앱의 기록을 모두 지웠어요.',
    store_bad: '이 아이폰의 저장 공간을 열지 못했어요. 녹음은 할 수 있지만 목록은 앱을 닫으면 사라져요.', version: '버전 {v}',
  },
  en: {
    cancel: 'Cancel', save: 'Save', ok: 'OK', back: 'Back', today: 'Today', yesterday: 'Yesterday', meeting_at: 'Meeting on {d}', settings: 'Settings',
    start: 'Record', bring: 'Bring in text', notes: 'Open Notes', files: 'Open Files',
    empty_title: 'Record with one button', empty_body: 'The {app} shortcut opens and starts recording. Afterwards the audio is saved in Files and the text in Notes.',
    honest: 'This list doesn’t fill itself. iPhone keeps apps from reading Notes and Files, so a meeting’s text appears here only after you bring it in and choose the file.',
    started_body: 'If it has finished, the text is in Notes. Bring in the text to read it here too.',
    started_title: 'Recording started at {t}', late: 'No note yet?', late_body: 'This finishes every meeting still waiting and puts it in Notes, without a new recording. It never sends a meeting twice on its own.', late_go: 'Finish them',
    bring_how: 'In the Shortcuts folder of Files, choose the text files (.txt) that start with “Meeting”. You can choose several at once. Text you already brought in won’t appear twice.', bring_go: 'Choose files',
    brought: 'Brought in {n} text(s).', brought_skip: 'Brought in {n} text(s) and left out {k} file(s) that aren’t minutes.', brought_none: 'No minutes found. Choose .txt files that start with “Meeting”.',
    no_open: 'Did the shortcut not open?', setup: 'First setup', search: 'Find a meeting', no_match: 'No meeting contains these words.',
    copy_ask: 'Copy for Claude', copy_all: 'Copy text only', copied_ask: 'The request and the text are copied. Paste them into Claude.', copied: 'The text is copied.', copy_failed: 'Copying didn’t work. Press and hold the text to copy it.',
    ask_text: 'Please write meeting minutes from the text below: a three-line summary, decisions, tasks (who, what, by when), then open questions. Don’t invent anything that isn’t in the text, and mark unclear passages as needing a check.',
    more: 'More', rename: 'Change title', who: 'Who is this?', who_body: 'This changes only this meeting.', remove: 'Remove from list', remove_body: 'It’s removed only from this app. Notes and Files stay as they are.', remove_go: 'Remove', removed: 'Removed from the list.', speaker: 'Speaker', nothing: 'No speech in this meeting.',
    s1: 'Add to Home Screen', s1_body: 'Tap the share button in Safari and choose “Add to Home Screen”. Then open {app} from the Home Screen.', s1_done: 'Opened from the Home Screen.',
    s2: 'Add the {app} shortcut', s2_body: 'Open the {app} file you received by AirDrop and tap “Add Shortcut”. If one with the same name exists, choose “Replace”. You’ll be asked for the AssemblyAI key once, after the first recording. It is kept in your Shortcuts folder; this app never sees it.', s2_go: 'I added it',
    s3: 'Allow long recordings', s3_body: 'In iPhone Settings → Apps → Shortcuts → Advanced, turn on “Allow Sharing Large Amounts of Data”.', s3_go: 'It’s on',
    s4: 'Try it for 10 seconds', s4_body: 'Tap, talk for about 10 seconds, then stop. If you’re asked about the microphone, files, Notes or the internet, choose “Always Allow”. It works if the text appears in Notes a little later.', s4_go: 'Try it', s4_yes: 'The note appeared',
    setup_done: 'You’re ready', setup_done_body: 'Before a real meeting, record for 10 minutes with the screen locked and check that the recording in Files is 10 minutes long.', setup_later: 'Do this later', setup_end: 'Start', undo: 'Do it again',
    lang: 'Language', where: 'Where is everything kept?', where_body: 'Audio and text files are in Files, and the text is in Notes. Copies of the text you bring in stay inside this app on this iPhone. This app sends nothing anywhere. The shortcut sends the recording to AssemblyAI to be transcribed.',
    wipe: 'Clear this app’s records', wipe_body: 'Started recordings, texts you brought in and changed names disappear from this app. Notes and Files stay as they are.', wiped: 'This app’s records are cleared.',
    store_bad: 'Storage on this iPhone couldn’t be opened. You can record, but the list disappears when the app closes.', version: 'Version {v}',
  },
  de: {
    cancel: 'Abbrechen', save: 'Sichern', ok: 'OK', back: 'Zurück', today: 'Heute', yesterday: 'Gestern', meeting_at: 'Besprechung am {d}', settings: 'Einstellungen',
    start: 'Aufnehmen', bring: 'Text holen', notes: 'Notizen öffnen', files: 'Dateien öffnen',
    empty_title: 'Mit einem Tipp aufnehmen', empty_body: 'Der Kurzbefehl {app} öffnet sich und nimmt sofort auf. Danach liegt der Ton in Dateien und der Text in Notizen.',
    honest: 'Diese Liste füllt sich nicht von selbst. Das iPhone lässt Apps nicht in Notizen und Dateien lesen. Der Text erscheint hier erst, wenn du ihn holst und die Datei auswählst.',
    started_body: 'Ist sie fertig, steht der Text in Notizen. Hole den Text, um ihn auch hier zu lesen.',
    started_title: 'Aufnahme ab {t}', late: 'Noch keine Notiz?', late_body: 'Alle offenen Besprechungen werden fertig gemacht und in Notizen gelegt, ohne neue Aufnahme. Von selbst wird nichts doppelt gesendet.', late_go: 'Fertig machen',
    bring_how: 'Wähle in Dateien im Ordner Kurzbefehle die Textdateien (.txt), die mit „Besprechung“ beginnen. Du kannst mehrere auf einmal wählen. Schon geholte Texte erscheinen nicht doppelt.', bring_go: 'Dateien wählen',
    brought: '{n} Text(e) geholt.', brought_skip: '{n} Text(e) geholt, {k} andere Datei(en) ausgelassen.', brought_none: 'Kein Protokoll gefunden. Wähle .txt-Dateien, die mit „Besprechung“ beginnen.',
    no_open: 'Hat sich der Kurzbefehl nicht geöffnet?', setup: 'Erste Einrichtung', search: 'Besprechung suchen', no_match: 'Keine Besprechung enthält diese Wörter.',
    copy_ask: 'Für Claude kopieren', copy_all: 'Nur Text kopieren', copied_ask: 'Auftrag und Text sind kopiert. Füge sie in Claude ein.', copied: 'Der Text ist kopiert.', copy_failed: 'Kopieren hat nicht geklappt. Halte den Text gedrückt, um ihn zu kopieren.',
    ask_text: 'Schreibe aus dem folgenden Text ein Besprechungsprotokoll: Zusammenfassung in drei Zeilen, Entscheidungen, Aufgaben (wer, was, bis wann), offene Punkte. Erfinde nichts, was nicht im Text steht, und markiere unklare Stellen als zu prüfen.',
    more: 'Mehr', rename: 'Titel ändern', who: 'Wer ist das?', who_body: 'Das gilt nur für diese Besprechung.', remove: 'Aus der Liste entfernen', remove_body: 'Nur aus dieser App. Notizen und Dateien bleiben, wie sie sind.', remove_go: 'Entfernen', removed: 'Aus der Liste entfernt.', speaker: 'Person', nothing: 'In dieser Besprechung wurde nicht gesprochen.',
    s1: 'Zum Home-Bildschirm', s1_body: 'Tippe in Safari auf „Teilen“ und wähle „Zum Home-Bildschirm“. Öffne {app} danach vom Home-Bildschirm.', s1_done: 'Vom Home-Bildschirm geöffnet.',
    s2: 'Kurzbefehl {app} hinzufügen', s2_body: 'Öffne die Datei {app}, die per AirDrop kam, und tippe auf „Kurzbefehl hinzufügen“. Gibt es den Namen schon, wähle „Ersetzen“. Nach der ersten Aufnahme wirst du einmal nach dem AssemblyAI-Schlüssel gefragt. Er liegt in deinem Ordner Kurzbefehle, diese App kennt ihn nicht.', s2_go: 'Hinzugefügt',
    s3: 'Lange Aufnahmen erlauben', s3_body: 'Schalte in den iPhone-Einstellungen → Apps → Kurzbefehle → Erweitert das Teilen großer Datenmengen ein.', s3_go: 'Ist an',
    s4: '10 Sekunden testen', s4_body: 'Tippe, sprich etwa 10 Sekunden und stoppe. Wähle bei Mikrofon, Dateien, Notizen und Internet „Immer erlauben“. Es klappt, wenn kurz darauf der Text in Notizen steht.', s4_go: 'Testen', s4_yes: 'Die Notiz ist da',
    setup_done: 'Alles bereit', setup_done_body: 'Nimm vor einer echten Besprechung 10 Minuten bei gesperrtem Bildschirm auf und prüfe, ob die Aufnahme in Dateien 10 Minuten lang ist.', setup_later: 'Später', setup_end: 'Los geht’s', undo: 'Noch einmal',
    lang: 'Sprache', where: 'Wo liegt was?', where_body: 'Ton- und Textdateien liegen in Dateien, der Text in Notizen. Kopien der geholten Texte bleiben in dieser App auf diesem iPhone. Diese App sendet nichts. Der Kurzbefehl sendet die Aufnahme zur Umwandlung an AssemblyAI.',
    wipe: 'Einträge dieser App löschen', wipe_body: 'Begonnene Aufnahmen, geholte Texte und geänderte Namen verschwinden aus dieser App. Notizen und Dateien bleiben, wie sie sind.', wiped: 'Die Einträge dieser App sind gelöscht.',
    store_bad: 'Der Speicher auf diesem iPhone ließ sich nicht öffnen. Aufnehmen geht, aber die Liste verschwindet beim Schließen der App.', version: 'Version {v}',
  },
};

let lang = 'ko';
export const getLang = () => lang;
export function pickLang(saved, system = '') {
  const want = saved || system.slice(0, 2);
  lang = WORDS[want] ? want : 'en';
  return lang;
}
export const t = (key, values = {}) => (WORDS[lang][key] ?? key).replace(/\{(\w+)\}/g, (_, k) => (k === 'app' ? NAME : values[k]));
export const ALL = WORDS;
