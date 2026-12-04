// 저장소 맨 위의 웹앱(index.html 한 파일 + 아이콘)을 www/로 복사하고,
// APK 안에서만 쓰는 Capacitor 코어(공유·파일 저장 연결)를 첫 스크립트 앞에 끼워 넣는다.
import { mkdirSync, rmSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
rmSync('www', { recursive: true, force: true }); mkdirSync('www');
for (const f of ['index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png']) copyFileSync('../' + f, 'www/' + f);
copyFileSync('node_modules/@capacitor/core/dist/capacitor.js', 'www/capacitor.js');
const p = 'www/index.html'; let s = readFileSync(p, 'utf8');
const i = s.indexOf('<script>'); if (i < 0) throw new Error('index.html에 <script>가 없음');
s = s.slice(0, i) + '<script src="capacitor.js"></script>\n' + s.slice(i);
writeFileSync(p, s); console.log('www 준비 완료');
