/* MBGアプリの翻訳（英語・中国語・韓国語）
   画面の文字を辞書で置きかえる。名前（translate="no"）や入力欄の中身は変えない。
   1行 = 日本語 | English | 中文 | 한국어 */
(function(){
const DICT = `
所属者|Members|成员|소속
カレンダー|Calendar|日历|캘린더
試合予定|Fights|比赛日程|경기 일정
ランキング|Rankings|排名|랭킹
手順書|Manual|操作手册|매뉴얼
申請|Requests|申请|신청
管理者|Admin|管理员|관리자
会長|President|会长|회장
トレーナー|Trainer|教练|트레이너
プロ選手|Pro boxer|职业选手|프로 선수
練習生（プロ志望）|Trainee (pro hopeful)|练习生（志向职业）|연습생 (프로 지망)
練習生|Trainee|练习生|연습생
一般会員|Member|普通会员|일반 회원
大学生|University student|大学生|대학생
高校生|High school student|高中生|고등학생
中学生|Junior high student|初中生|중학생
小学生|Elementary student|小学生|초등학생
スタッフ|Staff|工作人员|스태프
📘 使い方|📘 Guide|📘 使用说明|📘 사용법
🔰 こども|🔰 Kids|🔰 儿童版|🔰 어린이
松田ジム|Matsuda Gym|松田拳馆|마쓰다 체육관
MBGアプリ|MBG App|MBG应用|MBG 앱
試合|Fight|比赛|경기
ジム休み|Gym closed|休馆|휴관
スパーリング|Sparring|对练|스파링
祝日プロのみ|Holiday: pros only|节假日仅限职业|공휴일 프로만
会長不在|President away|会长不在|회장 부재
全部表示|Show all|全部显示|모두 보기
基本の|Regular|基本|기본
営業時間|hours|营业时间|영업시간
基本の営業時間|Regular hours|基本营业时间|기본 영업시간
17:00〜21:00|17:00–21:00|17:00–21:00|17:00–21:00
16:00〜一斉練習（19:00まで）|16:00– group practice (until 19:00)|16:00起 集体练习（到19:00）|16:00~ 단체 연습(19:00까지)
定休日|Closed|休息日|정기 휴무
プロのみ（練習希望者要相談）|Pros only (others: please ask)|仅限职业（其他人请先咨询）|프로만 (연습 희망자는 상담)
今日|Today|今天|오늘
営業|Open|营业|영업
🕐 営業|🕐 Open|🕐 营业|🕐 영업
休み|Closed|休息|휴무
🚪 休み|🚪 Closed|🚪 休息|🚪 휴무
基本の営業時間です|Regular hours|基本营业时间|기본 영업시간
基本の営業時間|Regular hours|基本营业时间|기본 영업시간
変更|Change|更改|변경
＋ 予定を追加|＋ Add event|＋ 添加日程|＋ 일정 추가
予定を追加|Add event|添加日程|일정 추가
予定を編集|Edit event|编辑日程|일정 편집
この日の予定はありません。|No events this day.|这一天没有日程。|이 날은 일정이 없습니다.
上の「＋ 予定を追加」から入れられます。|Use "＋ Add event" at the top.|可从上方“＋ 添加日程”添加。|위쪽 "＋ 일정 추가"에서 입력하세요.
プロ|Pro|职业|프로
スパー|Spar|对练|스파
予定|Plan|日程|일정
🥊 試合|🥊 Fight|🥊 比赛|🥊 경기
🥊 スパーリング|🥊 Sparring|🥊 对练|🥊 스파링
👤 会長不在|👤 President away|👤 会长不在|👤 회장 부재
終日|All day|全天|종일
日付|Date|日期|날짜
🕐 ジムの営業時間|🕐 Gym hours|🕐 拳馆营业时间|🕐 체육관 영업시간
基本どおり|Regular|照常|기본대로
時間を変える|Change hours|更改时间|시간 변경
休みにする|Close|设为休息|휴무로
＋ 時間帯を追加|＋ Add time slot|＋ 添加时段|＋ 시간대 추가
ひとこと|Note|备注|메모
📌 予定|📌 Plan|📌 日程|📌 일정
予定なし|No plan|无日程|일정 없음
開始時間|Start time|开始时间|시작 시간
場所|Place|地点|장소
空欄なら松田ジム|Blank = Matsuda Gym|留空即松田拳馆|비우면 마쓰다 체육관
スパーリングする人|Sparring boxer|对练的人|스파링하는 사람
＋ スパーリングする人を追加|＋ Add boxer|＋ 添加对练的人|＋ 스파링 인원 추가
対戦相手|Opponent|对手|상대
＋ 対戦相手を追加|＋ Add opponent|＋ 添加对手|＋ 상대 추가
他のジム|Other gym|其他拳馆|다른 체육관
松田ジムの所属者を選ぶ|Choose a Matsuda Gym member|选择松田拳馆成员|마쓰다 체육관 소속 선택
タイトル|Title|标题|제목
メモ|Memo|备注|메모
保存|Save|保存|저장
やめる|Cancel|取消|취소
削除|Delete|删除|삭제
編集|Edit|编辑|편집
閉じる|Close|关闭|닫기
← 戻る|← Back|← 返回|← 뒤로
戻る|Back|返回|뒤로
追加|Add|添加|추가
選ぶ|Choose|选择|선택
未定|TBD|未定|미정
なし|None|无|없음
任意|Optional|可选|선택
選んでください|Please choose|请选择|선택하세요
読み込み中…|Loading…|加载中…|불러오는 중…
保存しました|Saved|已保存|저장했습니다
削除しました|Deleted|已删除|삭제했습니다
コピーしました|Copied|已复制|복사했습니다
コピー|Copy|复制|복사
これからの試合|Upcoming|即将进行|예정된 경기
過去の試合|Past|已结束|지난 경기
＋ 試合を追加|＋ Add fight|＋ 添加比赛|＋ 경기 추가
試合日・会場・サポート担当|Date, venue and support team|比赛日期・场馆・支援人员|경기일・장소・지원 담당
出場選手|Boxers|出场选手|출전 선수
🎫 チケット|🎫 Tickets|🎫 门票|🎫 티켓
チケット|Tickets|门票|티켓
👥 サポート|👥 Support|👥 支援|👥 지원
サポート|Support|支援|지원
🥊 セコンド表|🥊 Corner sheet|🥊 助手表|🥊 세컨드 표
セコンド表|Corner sheet|助手表|세컨드 표
地図|Map|地图|지도
開始|Start|开始|시작
予定されている試合はありません。|No upcoming fights.|暂无比赛。|예정된 경기가 없습니다.
過去の試合はまだありません。|No past fights yet.|暂无已结束的比赛。|지난 경기가 아직 없습니다.
↻ 更新|↻ Update|↻ 更新|↻ 업데이트
← 試合予定|← Fights|← 比赛日程|← 경기 일정
上からメインの順です。|Main event first.|从主赛开始排列。|메인 경기부터 순서대로입니다.
選ぶとすぐ保存されます。|Saved as soon as you choose.|选择后立即保存。|선택하면 바로 저장됩니다.
編集できます|You can edit|可编辑|편집 가능
セコンド|Second|助手|세컨드
チーフ|Chief|主助手|치프
カットマン|Cutman|止血师|컷맨
コーナー|Corner|角落|코너
赤コーナー|Red corner|红角|레드 코너
青コーナー|Blue corner|蓝角|블루 코너
左|L|左|좌
右|R|右|우
バンテージ巻き|Hand wraps|缠绷带|붕대 감기
巻く人|Wrapped by|缠绷带的人|감는 사람
何時から|From|几点开始|몇 시부터
ウォーミングアップ|Warm-up|热身|워밍업
🕐 ウォーミングアップ|🕐 Warm-up|🕐 热身|🕐 워밍업
何時予定|Planned time|预定时间|예정 시간
サポートへ|To support|去支援页|지원으로
🪪 メンバー|🪪 Members|🪪 成员|🪪 멤버
👥 サポート（共通）|👥 Support (common)|👥 支援（共通）|👥 지원 (공통)
サポート（サポートで決めた内容）|Support (set on the support page)|支援（在支援页设定的内容）|지원 (지원 페이지에서 정한 내용)
役割 未定|Role TBD|角色未定|역할 미정
共通|Common|共通|공통
共通事項|Common tasks|共通事项|공통 사항
リーダー|Leader|负责人|리더
サポートメンバー|Support members|支援成员|지원 멤버
＋ メンバーを追加|＋ Add member|＋ 添加成员|＋ 멤버 추가
確認項目|Checklist|确认事项|확인 항목
現地に行く計画|Travel plan|前往现场的计划|현지 이동 계획
🕐 待ち合わせ：|🕐 Meet at:|🕐 集合：|🕐 집합:
📍 集合場所：|📍 Meeting place:|📍 集合地点：|📍 집합 장소:
🕐 集合時間：|🕐 Meeting time:|🕐 集合时间：|🕐 집합 시간:
待ち合わせ時間|Meeting time|集合时间|집합 시간
待ち合わせ場所|Meeting place|集合地点|집합 장소
🚃 一緒に行くメンバー|🚃 Going together|🚃 一起去的成员|🚃 함께 가는 멤버
🏟 現地集合メンバー|🏟 Meeting at venue|🏟 现场集合的成员|🏟 현지 집합 멤버
ウォーミングアップサポート|Warm-up support|热身支援|워밍업 지원
試合タイムキーパー|Timekeeper|比赛计时员|경기 타임키퍼
タイムキーパー|Timekeeper|计时员|타임키퍼
水バケツ準備・運搬|Water bucket prep & carry|准备和搬运水桶|물통 준비・운반
会場設営、片付け|Venue setup & cleanup|场地布置和收拾|경기장 설치・정리
チケット購入者|Ticket buyers|购票者|티켓 구매자
＋ 購入者を追加|＋ Add buyer|＋ 添加购票者|＋ 구매자 추가
まだ購入者はいません。|No buyers yet.|暂无购票者。|아직 구매자가 없습니다.
合計|Total|合计|합계
枚|tickets|张|장
ランキング入りしている選手はいません。|No ranked boxers.|没有上榜的选手。|랭킹에 든 선수가 없습니다.
JBC発表日|JBC released|JBC公布日|JBC 발표일
確認日|Checked|确认日|확인일
更新日|Updated|更新日|업데이트일
未設定|Not set|未设置|미설정
JBC（日本ランキング）|JBC (Japan rankings)|JBC（日本排名）|JBC (일본 랭킹)
ボクシングモバイル|Boxing Mobile|Boxing Mobile|복싱 모바일
日付・メモを編集|Edit dates & memo|编辑日期和备注|날짜・메모 편집
各選手のランキングは、選手タブの「編集」で書き換えます。|Edit each boxer's ranking from "Edit" on the Members tab.|各选手的排名在成员页的“编辑”中修改。|각 선수의 랭킹은 소속 탭의 "편집"에서 바꿉니다.
戦績：|Record: |战绩：|전적:
分類で絞り込み|Filter by category|按分类筛选|분류로 필터
すべて|All|全部|전체
＋ 登録する|＋ Register|＋ 注册|＋ 등록
＋ 所属者を追加|＋ Add member|＋ 添加成员|＋ 소속 추가
所属者の登録|Member registration|成员注册|소속 등록
所属者を追加|Add member|添加成员|소속 추가
所属者を編集|Edit member|编辑成员|소속 편집
顔写真を選ぶ|Choose photo|选择照片|사진 선택
写真を外す|Remove photo|移除照片|사진 삭제
名前（姓）|Last name|姓|성
名前（名）|First name|名|이름
ふりがな|Reading (hiragana)|读音（平假名）|읽는 법 (히라가나)
分類|Category|分类|분류
学年|Grade|年级|학년
年齢|Age|年龄|나이
階級|Weight class|级别|체급
送信する|Send|提交|보내기
登録する|Register|登记|등록
🔍 顔を拡大する（全身写真のとき）|🔍 Zoom to face (full-body photo)|🔍 放大脸部（全身照时）|🔍 얼굴 확대 (전신 사진일 때)
元に戻す|Reset|还原|되돌리기
上の四角が一覧での見え方です。|The square above shows how it looks in lists.|上方方框为列表中的显示效果。|위 사각형이 목록에서 보이는 모습입니다.
送信した内容は、管理者が確認してから掲載されます。送信後は自分では変更できないので、直したいときは管理者に伝えてください。|An admin checks your entry before it is shown. You can't change it after sending, so ask an admin if you need a fix.|提交的内容经管理员确认后才会显示。提交后无法自行修改，如需更改请联系管理员。|보낸 내용은 관리자가 확인한 뒤 게시됩니다. 보낸 후에는 직접 바꿀 수 없으니, 고치려면 관리자에게 알려 주세요.
登録の申請|Registration requests|注册申请|등록 신청
新しい申請はありません。|No new requests.|没有新的申请。|새 신청이 없습니다.
そのまま登録|Approve|直接登记|그대로 등록
編集して登録|Edit & approve|编辑后登记|편집 후 등록
却下|Reject|驳回|거절
会長・スタッフID|President / staff IDs|会长・员工ID|회장・스태프 ID
閲覧用の合言葉|Viewer passcode|浏览口令|열람용 암호
＋ 専用IDを作る|＋ Create personal ID|＋ 创建专用ID|＋ 전용 ID 만들기
＋ 合言葉を作る|＋ Create passcode|＋ 创建口令|＋ 암호 만들기
＋ リーダーIDを作る|＋ Create leader ID|＋ 创建负责人ID|＋ 리더 ID 만들기
まだIDはありません。|No IDs yet.|还没有ID。|아직 ID가 없습니다.
使用中の端末|Devices in use|使用中的设备|사용 중인 기기
管理者ログイン|Admin login|管理员登录|관리자 로그인
ログアウト|Log out|退出登录|로그아웃
会長・スタッフIDを入力|Enter president / staff ID|输入会长・员工ID|회장・스태프 ID 입력
このスマホの権限をやめる|Remove rights from this phone|取消此手机的权限|이 휴대폰의 권한 해제
ようこそ|Welcome|欢迎|환영합니다
合言葉|Passcode|口令|암호
開く|Open|打开|열기
合言葉を入れてください|Please enter the passcode|请输入口令|암호를 입력하세요
このスマホで一度入れれば、次からは入力不要です。|Enter it once on this phone and you won't need it again.|在此手机上输入一次后，下次无需再输入。|이 휴대폰에서 한 번 입력하면 다음부터는 필요 없습니다.
試合サポートの手順書|Fight support manual|比赛支援手册|경기 지원 매뉴얼
試合前から試合後までの流れ|From before to after the fight|从赛前到赛后的流程|경기 전부터 경기 후까지의 흐름
📘 使い方マニュアル|📘 User guide|📘 使用手册|📘 사용 설명서
🔰 小学生・中学生用のつかいかた|🔰 Guide for kids|🔰 中小学生用使用方法|🔰 초・중학생용 사용법
前日まで|Up to the day before|前一天为止|전날까지
計量の日|Weigh-in day|称重日|계체 날
当日の持ち物|What to bring|当天携带物品|당일 준비물
試合中のセコンド|Seconds during the fight|比赛中的助手|경기 중 세컨드
試合のあと|After the fight|赛后|경기 후
＋ 項目を追加|＋ Add item|＋ 添加项目|＋ 항목 추가
休|Off|休|휴
イベント|Event|活动|이벤트
その他|Other|其他|기타
🎉 イベント|🎉 Event|🎉 活动|🎉 이벤트
カレンダーに表示する名前|Name shown on calendar|日历上显示的名称|캘린더에 표시할 이름
短く（6文字くらい）|keep it short|简短（6个字左右）|짧게 (6자 정도)
イベント名|Event name|活动名称|이벤트 이름
任意・詳しく|optional, full name|可选・详细|선택・자세히
📮 出欠を取る|📮 Take attendance|📮 统计出席|📮 출석 확인
取る|Yes|统计|받기
取らない|No|不统计|안 받기
回答期限|Reply by|回复截止|회신 기한
カレンダーにも「〆」で出ます|also shown on the calendar with 〆|也会以“〆”显示在日历上|캘린더에도 "〆"로 표시
📮 出欠|📮 Attendance|📮 出席情况|📮 출석
📮 出欠の回答期限|📮 Attendance reply deadline|📮 出席回复截止|📮 출석 회신 기한
✓ 出席|✓ Attending|✓ 出席|✓ 참석
✕ 欠席|✕ Not attending|✕ 缺席|✕ 불참
△ 未定|△ Undecided|△ 未定|△ 미정
回答する人を選んでください|Please choose who is replying|请选择回复人|회신할 사람을 고르세요
回答する人を選ぶ（自分）|Choose who is replying (you)|选择回复人（自己）|회신할 사람 선택 (본인)
イベントの日を見る|See the event day|查看活动当天|이벤트 날 보기
※日曜と重なる日は休み|*Closed when it falls on a Sunday|※与周日重合时休息|※일요일과 겹치면 휴무
🪪 ライセンス発行・更新|🪪 License: new / renew|🪪 执照申请・更新|🪪 라이선스 발급・갱신
🪪 プロライセンス|🪪 Pro license|🪪 职业执照|🪪 프로 라이선스
🔄 更新手続き|🔄 Renewal|🔄 更新手续|🔄 갱신 절차
🆕 発行手続き|🆕 New license|🆕 申请手续|🆕 발급 절차
💴 更新にかかる費用|💴 Renewal fees|💴 更新费用|💴 갱신 비용
ライセンス|License|执照|라이선스
更新料|Renewal fee|更新费|갱신료
年間保険料|Annual insurance|年度保险费|연간 보험료
合計|Total|合计|합계
8回戦以上|8+ rounds|8回合以上|8라운드 이상
6回戦|6 rounds|6回合|6라운드
4回戦|4 rounds|4回合|4라운드
更新料に、年間保険料 8,000円 が加わります。|The annual insurance of ¥8,000 is added to the renewal fee.|更新费另加年度保险费8,000日元。|갱신료에 연간 보험료 8,000엔이 더해집니다.
📝 手続きの流れ|📝 Steps|📝 手续流程|📝 절차
病院で健康診断を受け、医師に記入・押印してもらう|Get a medical check-up at a hospital and have the doctor fill in and stamp the form|在医院接受体检，请医生填写并盖章|병원에서 건강검진을 받고 의사에게 작성・날인을 받습니다
健康診断書と費用（更新料＋保険料）をそろえて、会長に提出|Hand the form and the fees (renewal + insurance) to the head coach|备齐体检表和费用（更新费＋保险费），交给会长|건강진단서와 비용(갱신료＋보험료)을 준비해 회장에게 제출
📣 締切・提出先などのお知らせ|📣 Deadline & where to submit|📣 截止日期・提交处等通知|📣 마감・제출처 안내
👤 対象|👤 Who|👤 对象|👤 대상
💴 費用|💴 Fees|💴 费用|💴 비용
📎 必要なもの|📎 What you need|📎 所需材料|📎 필요한 것
📣 締切・提出先・メモ|📣 Deadline / where / notes|📣 截止・提交处・备注|📣 마감・제출처・메모
まだ書かれていません|Nothing written yet|尚未填写|아직 작성되지 않았습니다
🩺 健康診断書|🩺 Medical form|🩺 体检表|🩺 건강진단서
🩺 健康診断書（新規）|🩺 Medical form (new)|🩺 体检表（新申请）|🩺 건강진단서(신규)
🩺 健康診断書（更新）|🩺 Medical form (renewal)|🩺 体检表（更新）|🩺 건강진단서(갱신)
🖨 印刷|🖨 Print|🖨 打印|🖨 인쇄
選手氏名|Boxer's name|选手姓名|선수 이름
生年月日|Date of birth|出生日期|생년월일
住所|Address|住址|주소
級 未設定|class not set|级别未设定|등급 미설정
所属者の編集で級を設定できます|Set the class in member edit|可在编辑成员中设定级别|멤버 편집에서 등급을 설정할 수 있습니다
級は会長に確認してください|Ask the head coach about your class|级别请向会长确认|등급은 회장에게 확인하세요
名前を手入力する|Type a name|手动输入姓名|이름 직접 입력
プロライセンスの級|Pro license class|职业执照级别|프로 라이선스 등급
更新料の計算に使います|Used to calculate the renewal fee|用于计算更新费|갱신료 계산에 사용
未設定|Not set|未设定|미설정
用紙を読み込み中です。少し待ってからもう一度押してください|Loading the form. Please wait a moment and tap again|正在加载表格，请稍候再按一次|용지를 불러오는 중입니다. 잠시 후 다시 눌러 주세요
印刷用のファイルを作れませんでした|Could not create the print file|无法生成打印文件|인쇄용 파일을 만들 수 없습니다
✉️ 封筒印刷|✉️ Print envelopes|✉️ 打印信封|✉️ 봉투 인쇄
更新費用の内訳と名前を、封筒に印刷するPDFを作ります（1人1枚）。|Creates a PDF to print each boxer's name and fee breakdown on an envelope (one per person).|生成在信封上打印姓名和费用明细的PDF（每人一张）。|봉투에 이름과 비용 내역을 인쇄하는 PDF를 만듭니다(1인 1장).
封筒のサイズ|Envelope size|信封尺寸|봉투 크기
印刷する人|Who to print|打印对象|인쇄할 사람
全員|All|全部|전원
外す|Clear|取消|해제
級を設定すると選べます|Set a class to select|设定级别后可选择|등급을 설정하면 선택할 수 있습니다
🖨 PDFを作る|🖨 Create PDF|🖨 生成PDF|🖨 PDF 만들기
印刷する人を選んでください|Choose who to print|请选择打印对象|인쇄할 사람을 선택하세요
PDFを作れませんでした|Could not create the PDF|无法生成PDF|PDF를 만들 수 없습니다
保険料|Insurance|保险费|보험료
（年間）|(annual)|（年度）|(연간)
級|Class|级别|등급
📅 締切日|📅 Deadline|📅 截止日期|📅 마감일
📅 更新の締切日|📅 Renewal deadline|📅 更新截止日期|📅 갱신 마감일
締切日|Deadline|截止日期|마감일
締切日を消す|Remove deadline|删除截止日期|마감일 삭제
📅 カレンダーで見る ›|📅 See in calendar ›|📅 在日历中查看 ›|📅 캘린더에서 보기 ›
今日が締切|Due today|今天截止|오늘 마감
締切を過ぎました|Deadline passed|已过截止日期|마감이 지났습니다
まだ決まっていません|Not decided yet|尚未确定|아직 정해지지 않았습니다
「設定」から締切日を入れると、カレンダーにも載ります|Set a deadline and it also appears on the calendar|设定截止日期后也会显示在日历上|마감일을 설정하면 캘린더에도 표시됩니다
保存するとカレンダーにも「更新〆」として載ります。|When saved, it also appears on the calendar as "Renewal due".|保存后也会以“更新截止”显示在日历上。|저장하면 캘린더에도 "갱신 마감"으로 표시됩니다.
締切日を保存し、カレンダーに載せました|Deadline saved and added to the calendar|已保存截止日期并加入日历|마감일을 저장하고 캘린더에 추가했습니다
締切日を消しました|Deadline removed|已删除截止日期|마감일을 삭제했습니다
日付を選んでください|Choose a date|请选择日期|날짜를 선택하세요
締切日までにジムに提出|hand them in to the gym by the deadline|在截止日期前交到拳馆|마감일까지 체육관에 제출
更新〆|Renewal due|更新截止|갱신 마감
プロライセンス更新の締切|Pro license renewal deadline|职业执照更新截止|프로 라이선스 갱신 마감
知識|Knowledge|知识|지식
📖 ボクシングの知識|📖 Boxing basics|📖 拳击知识|📖 복싱 지식
⚖️ 階級|⚖️ Weight classes|⚖️ 级别|⚖️ 체급
📋 ルール|📋 Rules|📋 规则|📋 규칙
👊 技・用語|👊 Techniques & terms|👊 技术・术语|👊 기술・용어
🏆 団体|🏆 Organizations|🏆 组织|🏆 단체
🥊 プロ男子の階級（17階級）|🥊 Men's pro weight classes (17)|🥊 职业男子级别（17个）|🥊 프로 남자 체급(17체급)
🥋 アマチュア男子の階級（10階級）|🥋 Men's amateur weight classes (10)|🥋 业余男子级别（10个）|🥋 아마추어 남자 체급(10체급)
🪪 プロのライセンス|🪪 Pro licenses|🪪 职业执照|🪪 프로 라이선스
🔔 試合のきほん|🔔 Bout basics|🔔 比赛基础|🔔 경기 기본
🏁 勝ち負けの決まり方|🏁 How bouts are decided|🏁 胜负判定|🏁 승패 결정
⚖️ 計量・グローブ・試合の間隔|⚖️ Weigh-in, gloves, intervals|⚖️ 称重・拳套・比赛间隔|⚖️ 계체・글러브・경기 간격
👊 攻撃（パンチ）|👊 Offense (punches)|👊 进攻（拳法）|👊 공격(펀치)
🛡️ 防御|🛡️ Defense|🛡️ 防守|🛡️ 방어
🚫 反則|🚫 Fouls|🚫 犯规|🚫 반칙
🧍 構えとスタイル|🧍 Stance & style|🧍 架势与风格|🧍 자세와 스타일
📖 よく聞く言葉|📖 Common terms|📖 常用词|📖 자주 듣는 말
🗻 王座の階段（日本の選手の場合）|🗻 The title ladder (for boxers in Japan)|🗻 王座阶梯（日本选手）|🗻 왕좌의 계단(일본 선수)
🌍 世界の主要4団体|🌍 The four major world bodies|🌍 世界四大组织|🌍 세계 주요 4단체
🗾 日本とアジアの団体|🗾 Japan & Asia bodies|🗾 日本与亚洲组织|🗾 일본・아시아 단체
🆕 Zuffa Boxing（ズッファ・ボクシング）|🆕 Zuffa Boxing|🆕 Zuffa Boxing|🆕 Zuffa Boxing
🥋 アマチュアの団体|🥋 Amateur bodies|🥋 业余组织|🥋 아마추어 단체
📚 情報元|📚 Sources|📚 信息来源|📚 출처
ルール|Rules|规则|규칙
技・用語|Skills & terms|技术・术语|기술・용어
団体|Bodies|组织|단체
🔑 IDと権限|🔑 IDs & permissions|🔑 ID与权限|🔑 ID와 권한
👑 管理者|👑 Admin|👑 管理员|👑 관리자
あなた（Googleアカウントでログイン）|You (signed in with Google)|您（用Google账号登录）|당신(Google 계정으로 로그인)
ジムのオーナー（Googleアカウント）|Gym owner (Google account)|拳馆所有者（Google账号）|체육관 오너(Google 계정)
変更できません|Cannot be changed|不可更改|변경 불가
👥 所属者|👥 Members|👥 成员|👥 멤버
📅 カレンダー|📅 Calendar|📅 日历|📅 캘린더
🥊 試合|🥊 Fights|🥊 比赛|🥊 경기
📘 情報|📘 Info|📘 信息|📘 정보
📝 記録|📝 Records|📝 记录|📝 기록
🔑 ID管理|🔑 ID management|🔑 ID管理|🔑 ID 관리
🔐 合言葉・リーダーIDの管理|🔐 Passcodes & leader IDs|🔐 口令・领队ID管理|🔐 암호・리더 ID 관리
権限|Permissions|权限|권한
権限を変更|Change permissions|更改权限|권한 변경
🔑 権限を決める|🔑 Set permissions|🔑 设定权限|🔑 권한 정하기
この内容で保存しますか？|Save these settings?|按此内容保存吗？|이 내용으로 저장할까요?
権限を保存しました|Permissions saved|权限已保存|권한을 저장했습니다
権限なし（見るだけ）|No permissions (view only)|无权限（仅查看）|권한 없음(보기만)
アプリのインストール案内もつける|Include app install guide|附上应用安装说明|앱 설치 안내도 붙이기
この操作の権限がありません（会長に権限を付けてもらってください）|You don't have permission for this (ask the head coach)|没有此操作的权限（请让会长授予权限）|이 작업 권한이 없습니다(회장에게 권한을 받아 주세요)
そのほかの入り方|Other ways to sign in|其他进入方式|다른 접속 방법
登録・編集・削除、登録申請の承認|Add, edit, delete, approve requests|登记・编辑・删除、批准申请|등록・편집・삭제, 신청 승인
予定・営業時間・会長不在の入力|Events, opening hours, coach absence|日程・营业时间・会长不在|일정・영업시간・회장 부재
試合予定・セコンド表・サポート・チケット|Fights, corner sheet, support, tickets|比赛日程・助手表・支援・门票|경기 일정・세컨드표・서포트・티켓
ランキング・手順書・ライセンスの編集|Edit rankings, manuals, licenses|编辑排名・手册・执照|랭킹・매뉴얼・라이선스 편집
スコアカードの記録・投票用合言葉を見る|View scorecards & voting passphrases|查看评分卡记录・投票口令|스코어카드 기록・투표용 암호 보기
専用IDの作成・削除・権限の変更|Create/delete IDs, change permissions|创建・删除ID、更改权限|ID 생성・삭제・권한 변경
新しく作るIDの権限|Permissions for the new ID|新ID的权限|새로 만드는 ID의 권한
出欠|RSVP|出欠|출결
📮 イベントの出欠|📮 Event RSVPs|📮 活动出欠|📮 이벤트 출결
忘年会などの出欠をここでまとめて確認・回答できます。|Check and answer RSVPs for events like year-end parties here.|在这里统一确认和回复忘年会等活动的出欠。|송년회 등의 출결을 여기서 한 번에 확인・회신할 수 있습니다.
出欠を取っているイベントはありません。|No events are taking RSVPs.|没有正在收集出欠的活动。|출결을 받는 이벤트가 없습니다.
＋ 出欠を取るイベント|＋ Event with RSVP|＋ 收集出欠的活动|＋ 출결 받는 이벤트
終わったイベント|Past events|已结束的活动|끝난 이벤트
🗺 Googleマップで開く|🗺 Open in Google Maps|🗺 在Google地图中打开|🗺 Google 지도에서 열기
地図に出す場所|Place shown on the map|地图上显示的地点|지도에 표시할 장소
📁 辞めた人|📁 Former members|📁 已退会的人|📁 그만둔 사람
🗑 削除箱|🗑 Trash|🗑 回收站|🗑 휴지통
辞める|Leave gym|退会|그만두기
📁 ジムを辞める|📁 Leave the gym|📁 退出拳馆|📁 체육관 그만두기
辞めた日|Date left|退会日期|그만둔 날
辞めた人に移す|Move to former members|移到已退会|그만둔 사람으로 이동
戻す|Restore|恢复|되돌리기
完全に削除|Delete permanently|彻底删除|완전히 삭제
削除箱へ|To trash|移到回收站|휴지통으로
削除箱は空です。|The trash is empty.|回收站是空的。|휴지통이 비어 있습니다.
辞めた人はいません。|No former members.|没有已退会的人。|그만둔 사람이 없습니다.
健康診断|Medical check|体检|건강진단
予定あり|Scheduled|有预定|예정 있음
予定日|Scheduled date|预定日期|예정일
✓ 完了|✓ Done|✓ 完成|✓ 완료
まだ|Not yet|未完成|아직
世界|World|世界|세계
地域|Regional|地区|지역
＋ 増やす|＋ Add|＋ 增加|＋ 추가
手順書を増やす|Add a manual|增加手册|매뉴얼 추가
試合サポート|Fight support|比赛支援|경기 서포트
ジム戸締り|Closing the gym|拳馆锁门|체육관 문단속
大掃除|Big cleaning|大扫除|대청소
🩺 健康診断書を発行|🩺 Issue medical form|🩺 开具体检表|🩺 건강진단서 발행
ライセンス更新を「完了」にすると、健康診断の予定は消えます。毎年12月に入ると、次の年度のライセンス更新・健康診断の表示に切り替わります。|When the license renewal is set to "Done", the medical check disappears. Every December the display switches to the next year's renewal and medical check.|执照更新设为“完成”后，体检预定会消失。每年12月起，切换为下一年度的执照更新・体检显示。|라이선스 갱신을 "완료"로 하면 건강진단 예정은 사라집니다. 매년 12월이 되면 다음 연도의 라이선스 갱신・건강진단 표시로 바뀝니다.
✓ ライセンス更新が完了したので、健康診断の予定は表示されません。|✓ License renewal is done, so the medical check is no longer shown.|✓ 执照更新已完成，不再显示体检预定。|✓ 라이선스 갱신이 완료되어 건강진단 예정은 표시되지 않습니다.
💌 要望|💌 Requests|💌 意见|💌 요청
💌 要望・お問い合わせ|💌 Requests & Questions|💌 意见・咨询|💌 요청・문의
「こんな機能がほしい」「ここが使いにくい」「うまく動かない」などを、|Send ideas like "I want this feature", "This is hard to use" or "It doesn't work" |可以把“想要这样的功能”“这里不好用”“运行不正常”等，|'이런 기능이 있으면 좋겠다', '여기가 불편하다', '잘 작동하지 않는다' 등을 
管理者に直接送れます|directly to the administrator|直接发送给管理员|관리자에게 직접 보낼 수 있습니다
📸 スクショ（画面の写真）を付けると伝わりやすいです|📸 Attaching a screenshot makes it easier to understand|📸 附上截图会更容易理解|📸 스크린샷(화면 사진)을 붙이면 전달이 쉬워집니다
困っている画面・変えてほしい画面を開く|Open the screen you have trouble with or want changed|打开有问题或想修改的画面|문제가 있거나 바꾸고 싶은 화면을 엽니다
スクショを撮る|Take a screenshot|截图|스크린샷을 찍습니다
iPhone：横のボタンと音量の上ボタンを同時に押す／Android：電源ボタンと音量の下ボタンを同時に押す|iPhone: press the side button and volume up together / Android: press the power button and volume down together|iPhone：同时按侧边按钮和音量加键／Android：同时按电源键和音量减键|iPhone: 측면 버튼과 음량 위 버튼을 동시에 누르기／Android: 전원 버튼과 음량 아래 버튼을 동시에 누르기
下の「📷 写真を付ける」で選ぶ（3枚まで）|Choose it with "📷 Attach photo" below (up to 3)|用下面的“📷 添加照片”选择（最多3张）|아래 '📷 사진 첨부'로 고릅니다(3장까지)
「どの画面の・どこを・どうしたいか」を一言書いてもらえると、すぐ対応できます。|A short note on which screen, where, and what you want helps us respond quickly.|写一句“哪个画面・哪里・想怎样”，就能尽快处理。|'어느 화면의, 어디를, 어떻게 하고 싶은지' 한마디 써 주시면 바로 대응할 수 있습니다.
✍️ 送る|✍️ Send|✍️ 发送|✍️ 보내기
お名前|Your name|姓名|이름
種類|Type|类型|종류
内容|Message|内容|내용
✨ 追加してほしい機能|✨ Feature request|✨ 希望增加的功能|✨ 추가 기능 요청
🔧 直してほしい・使いにくい|🔧 Fix / hard to use|🔧 希望修改・不好用|🔧 수정 요청・불편한 점
❓ 質問|❓ Question|❓ 提问|❓ 질문
💬 その他|💬 Other|💬 其他|💬 기타
📷 写真を付ける|📷 Attach photo|📷 添加照片|📷 사진 첨부
管理者に送る|Send to admin|发送给管理员|관리자에게 보내기
送信中…|Sending…|发送中…|보내는 중…
内容を書いてください|Please write a message|请填写内容|내용을 써 주세요
写真は3枚までです|Up to 3 photos|照片最多3张|사진은 3장까지입니다
管理者に届きました。ありがとうございます！|Sent to the administrator. Thank you!|已送达管理员。谢谢！|관리자에게 전달되었습니다. 감사합니다!
送った要望|Sent requests|已发送的请求|보낸 요청
まだ要望は届いていません。|No requests yet.|还没有收到请求。|아직 요청이 없습니다.
未読|New|未读|새 요청
対応中|In progress|处理中|처리 중
対応ずみ|Done|已处理|처리 완료
管理者より|From the administrator|管理员回复|관리자 답장
返信|Reply|回复|답장
返信する|Send reply|回复|답장하기
返信しました|Reply sent|已回复|답장했습니다
送った人のアプリの「送った要望」に表示されます。|Shown under "Sent requests" in the sender's app.|会显示在发送者应用的“已发送的请求”中。|보낸 사람 앱의 '보낸 요청'에 표시됩니다.
この要望を削除しますか？|Delete this request?|要删除此请求吗？|이 요청을 삭제할까요?
💡 日付を|💡 You can|💡|💡 날짜를
すると、その日の予定を大きく表示します|a date to show that day's schedule large|日期可放大显示当天的日程|하면 그날의 일정을 크게 표시합니다
ダブルタップ|double-tap|双击|더블 탭
⚖️ 計量|⚖️ Weigh-in|⚖️ 过磅|⚖️ 계체
計量|Weigh-in|过磅|계체
空欄なら試合の前日に自動で入ります|If blank, it is set to the day before the fight|留空则自动设为比赛前一天|비워 두면 시합 전날로 자동 입력됩니다
計量日|Weigh-in date|过磅日期|계체 날짜
計量の時間|Weigh-in time|过磅时间|계체 시간
計量の場所|Weigh-in place|过磅地点|계체 장소
空欄でもOK|Optional|可留空|비워도 됩니다
計量なし（カレンダーに出さない）|No weigh-in (hide from calendar)|无过磅（不在日历显示）|계체 없음(캘린더에 표시 안 함)
📺 配信|📺 Streaming|📺 直播|📺 중계
1行に1つ。「配信サイト名｜URL｜日時など」|One per line: "Site name｜URL｜date etc."|每行一个：“网站名｜URL｜日期等”|한 줄에 하나: '사이트 이름｜URL｜일시 등'
試合の前日に自動で入っています。日付・時間・場所は試合予定の「編集」で変えられます|Added automatically for the day before the fight. Change the date, time or place with "Edit" in Fights.|已自动设为比赛前一天。日期・时间・地点可在比赛日程的“编辑”中修改|시합 전날로 자동 입력되었습니다. 날짜・시간・장소는 시합 일정의 '편집'에서 바꿀 수 있습니다
試合の日を見る|View fight day|查看比赛当天|시합 날 보기
配信を見る|Watch stream|观看直播|중계 보기
✏️ 計量を編集|✏️ Edit weigh-in|✏️ 编辑过磅|✏️ 계체 편집
✏️ 計量の時間・場所を入れる|✏️ Add weigh-in time & place|✏️ 填写过磅时间・地点|✏️ 계체 시간・장소 입력
計量の時間・場所はまだ入っていません|Weigh-in time and place not set yet|还没有填写过磅时间・地点|계체 시간・장소가 아직 없습니다
試合の前日に自動で入っています。|Added automatically for the day before the fight.|已自动设为比赛前一天。|시합 전날로 자동 입력되었습니다.
例：一宮総合体育館 会議室|e.g. Ichinomiya Gym meeting room|例：一宫综合体育馆 会议室|예: 이치노미야 종합체육관 회의실
上の「＋ 登録する」から登録できます。|You can register with "＋ Register" at the top.|可从上方“＋ 注册”注册。|위쪽 "＋ 등록하기"에서 등록할 수 있습니다.
上の「＋ 出欠を取るイベント」から作れます。|Create one with "＋ Event with RSVP" at the top.|可从上方“＋ 收集出席的活动”创建。|위쪽 "＋ 출결 이벤트"에서 만들 수 있습니다.
上の「＋ 項目を追加」から作れます。|Create one with "＋ Add item" at the top.|可从上方“＋ 添加项目”创建。|위쪽 "＋ 항목 추가"에서 만들 수 있습니다.
上の「＋ メンバーを追加」から所属者を選んでください。|Choose members with "＋ Add member" at the top.|请从上方“＋ 添加成员”选择成员。|위쪽 "＋ 멤버 추가"에서 소속자를 고르세요.
＋ この日に予定を追加|＋ Add event on this day|＋ 在这一天添加日程|＋ 이 날에 일정 추가
📖 履歴から選ぶ|📖 Choose from history|📖 从记录中选择|📖 기록에서 고르기
📖 相手の履歴|📖 Opponent history|📖 对手记录|📖 상대 기록
🔍 ジム名・選手名で検索|🔍 Search gym or boxer|🔍 按拳馆名・选手名搜索|🔍 체육관・선수 이름으로 검색
ジムだけ入れる|Gym only|只填拳馆|체육관만 입력
読み込み直しています…|Reloading…|正在重新载入…|다시 불러오는 중…
読み込み直しました|Reloaded|已重新载入|다시 불러왔습니다
読み込めないのでアプリを開き直します|Couldn't load, reopening the app|无法载入，重新打开应用|불러올 수 없어 앱을 다시 엽니다
🆔 未発行|🆔 No ID|🆔 未发放|🆔 미발급
🆔 未ログイン|🆔 Not signed in|🆔 未登录|🆔 미로그인
🆔 ログイン済|🆔 Signed in|🆔 已登录|🆔 로그인함
専用IDを入力|Enter your ID|输入专用ID|전용 ID 입력
🗳 イベント出欠の回答（自分の分）|🗳 Answer event attendance (yourself)|🗳 回复活动出席（本人）|🗳 이벤트 출결 응답(본인)
IDでログインしました|Signed in with ID|已用ID登录|ID로 로그인했습니다
このIDに所属者がひも付いていません。会長に聞いてください|This ID isn't linked to a member. Please ask the head coach.|此ID未关联成员。请询问会长。|이 ID에 소속자가 연결되어 있지 않습니다. 회장에게 물어보세요.
一般の人のIDは、|A general person's ID|一般人员的ID|일반인 ID는
だけができます。|only allows this.|仅能进行此操作。|만 할 수 있습니다.
📤 予定を送る|📤 Send schedule|📤 发送日程|📤 일정 보내기
📤 この日の予定を送る|📤 Send this day's schedule|📤 发送当天日程|📤 이 날 일정 보내기
1日|1 day|1天|1일
1週間|1 week|1周|1주
2週間|2 weeks|2周|2주
1ヶ月|1 month|1个月|1개월
いつから|Starting|从何时开始|언제부터
📷 予定表の画像もつける|📷 Attach schedule image|📷 附上日程图片|📷 일정표 이미지 첨부
文字が読める程度の軽い画像を一緒に送ります|Sends a light image that's easy to read|一起发送可看清文字的轻量图片|글자를 읽을 수 있는 가벼운 이미지를 함께 보냅니다
🕐 営業時間・休みも入れる|🕐 Include hours and closed days|🕐 包含营业时间・休息日|🕐 영업시간・휴무도 넣기
その日の営業時間や休みも文章に入れます|Adds each day's hours or closure to the text|在文字中加入当天营业时间或休息|그날의 영업시간이나 휴무도 문장에 넣습니다
✏️ 文章の雛形を変える|✏️ Edit message template|✏️ 修改文字模板|✏️ 문장 틀 바꾸기
最初の雛形に戻す|Reset template|恢复初始模板|처음 틀로 되돌리기
送る文章|Message|发送的文字|보낼 문장
このまま直してもOK|You can edit it|可以直接修改|그대로 고쳐도 됩니다
📤 送る（画像つき）|📤 Send (with image)|📤 发送（附图片）|📤 보내기(이미지 포함)
↕ 並び替え|↕ Sort|↕ 排序|↕ 정렬
おすすめ（級→階級）|Default (class → weight)|推荐（级别→重量级）|추천(급→체급)
あいうえお順|By name (kana)|按假名顺序|가나다순(일본어)
年齢（若い順）|Age (youngest first)|年龄（从小到大）|나이(어린 순)
年齢（年上順）|Age (oldest first)|年龄（从大到小）|나이(많은 순)
階級（軽い順）|Weight (lightest first)|重量级（从轻到重）|체급(가벼운 순)
級（A→B→C）|Class (A→B→C)|级别（A→B→C）|급(A→B→C)
★ いつもの並び|★ Default order|★ 默认顺序|★ 기본 순서
☆ いつもの並びにする|☆ Make default|☆ 设为默认|☆ 기본 순서로
この並びを、いつもの並びにしました|Saved as the default order|已设为默认顺序|기본 순서로 저장했습니다
予定を追加するときは、日付を押して下の|To add an event, tap a date and then|添加日程时，点击日期后按下方的|일정을 추가하려면 날짜를 누르고 아래의
「＋ この日に予定を追加」|"＋ Add event on this day"|“＋ 在这一天添加日程”|"＋ 이 날에 일정 추가"
を押します。|.|。|를 누릅니다.
予定を追加するときも、日付をダブルタップして|To add an event, double-tap a date and tap|添加日程时也双击日期，然后按|일정을 추가할 때도 날짜를 더블 탭하고
💬 LINEで送る|💬 Send by LINE|💬 用LINE发送|💬 LINE으로 보내기
持ち物・集合時間など|What to bring, meeting time, etc.|携带物品・集合时间等|준비물・집합 시간 등
例：13:30にホテルのロビー集合。パスポートサイズの写真を持参|e.g. Meet in the hotel lobby at 13:30. Bring a passport-size photo|例：13:30在酒店大堂集合。携带护照尺寸照片|예: 13:30 호텔 로비 집합. 여권 사진 지참
💺 座席表|💺 Seats|💺 座位表|💺 좌석표
会場の座席表を付けると、席の検索や誰がどこに座るかの登録ができます|Add the venue's seating chart to search seats and register who sits where|附上会场座位表，可以搜索座位并登记谁坐哪里|경기장 좌석표를 붙이면 좌석 검색과 누가 어디 앉는지 등록할 수 있습니다
一宮総合体育館|Ichinomiya Gymnasium|一宫综合体育馆|이치노미야 종합체육관
✕ 消す|✕ Clear|✕ 清除|✕ 지우기
↩ 検索をやめて全体に戻る|↩ Stop search and show all|↩ 停止搜索并返回全图|↩ 검색을 그만두고 전체로 돌아가기
✏️ 名前を登録|✏️ Register name|✏️ 登记姓名|✏️ 이름 등록
✏️ 変更|✏️ Change|✏️ 修改|✏️ 변경
⚠️ いつもと違う練習時間です|⚠️ Different practice hours today|⚠️ 练习时间与平时不同|⚠️ 평소와 다른 연습 시간입니다
🕐 練習時間・休みも入れる|🕐 Include practice hours and closed days|🕐 包含练习时间・休息日|🕐 연습 시간・휴무도 넣기
いつもの練習時間と、いつもと違う日・休みの日を文章に入れます|Adds the usual practice hours, plus days with different hours or closures|写入平时的练习时间，以及时间不同的日子和休息日|평소 연습 시간과 시간이 다른 날・휴무일을 넣습니다
キッズ|Kids|儿童班|키즈
この日だけお休み|Cancel this day only|仅这一天休息|이날만 휴무
🔁 毎週くり返す|🔁 Repeat weekly|🔁 每周重复|🔁 매주 반복
↩ 元に戻す|↩ Undo|↩ 撤销|↩ 되돌리기
📅 曜日を変える|📅 Change day|📅 更改日期|📅 요일 변경
この日に変える|Move to this day|改到这一天|이 날로 변경
🆘 緊急連絡先|🆘 Emergency contacts|🆘 紧急联系人|🆘 긴급 연락처
🔒 会長・トレーナーだけが見られます|🔒 Only the chairman and trainers can see this|🔒 仅会长和教练可以查看|🔒 회장・트레이너만 볼 수 있습니다
続柄|Relationship|关系|관계
電話番号|Phone number|电话号码|전화번호
＋ 追加|＋ Add|＋ 添加|＋ 추가
📞 かける|📞 Call|📞 拨打|📞 전화 걸기
未登録|Not registered|未登记|미등록
✉️ 封筒|✉️ Envelope|✉️ 信封|✉️ 봉투
見出し|Heading|标题|제목
内訳|Breakdown|明细|내역
＋ 項目を足す|＋ Add item|＋ 添加项目|＋ 항목 추가
✅ を外したものは、封筒に印刷されません。|Unticked items are not printed on the envelope.|取消✅的项目不会打印在信封上。|✅를 해제한 항목은 봉투에 인쇄되지 않습니다.
🖨 印刷する|🖨 Print|🖨 打印|🖨 인쇄하기
印刷できませんでした|Could not print|无法打印|인쇄할 수 없습니다
🗺 戸締りマップ|🗺 Lock-up map|🗺 锁门地图|🗺 문단속 지도
☑️ 押してチェック|☑️ Tap to check|☑️ 点击检查|☑️ 눌러서 체크
📷 写真・説明を見る|📷 View photos & notes|📷 查看照片・说明|📷 사진・설명 보기
窓閉め|Close windows|关窗|창문 닫기
照明スイッチ|Light switches|照明开关|조명 스위치
換気扇・換気|Ventilation|换气扇・换气|환풍기・환기
ストーブ|Stove|暖炉|난로
🔐 戸締りした人|🔐 Who locked up|🔐 锁门的人|🔐 문단속한 사람
✅ 今日のチェック|✅ Today's checks|✅ 今天的检查|✅ 오늘의 체크
⛶ 大きく見る|⛶ View large|⛶ 放大查看|⛶ 크게 보기
📍 ポイントを追加|📍 Add spot|📍 添加点位|📍 포인트 추가
✋ 位置を動かす|✋ Move spots|✋ 移动位置|✋ 위치 이동
⚪ 基本使用していない|⚪ Not normally used|⚪ 平时不使用|⚪ 평소 사용하지 않음
☑️ ここをチェックする|☑️ Check this spot|☑️ 检查这里|☑️ 여기 체크하기
❄️ 冬からコピー|❄️ Copy from winter|❄️ 从冬季复制|❄️ 겨울에서 복사
📜 過去の戸締りを見る|📜 Past lock-ups|📜 查看过去的锁门|📜 지난 문단속 보기
📜 過去の戸締り|📜 Past lock-ups|📜 过去的锁门|📜 지난 문단속
この月の記録はありません|No records this month|本月没有记录|이번 달 기록이 없습니다
✅ 完了|✅ Done|✅ 完成|✅ 완료
✓ 完了済み（押すと取り消す）|✓ Done (tap to undo)|✓ 已完成（点击取消）|✓ 완료됨(누르면 취소)
🧹 大掃除の日時|🧹 Cleaning date|🧹 大扫除日期|🧹 대청소 일시
👥 参加者|👥 Participants|👥 参加者|👥 참가자
📋 配置割振り|📋 Assignments|📋 分工|📋 배치 분담
🗺 作業場所|🗺 Work places|🗺 作业地点|🗺 작업 장소
🧰 持ち物・道具|🧰 Things to bring|🧰 携带物品・工具|🧰 준비물・도구
🎲 おまかせ割振り|🎲 Auto assign|🎲 自动分配|🎲 자동 배정
＋ 作業を追加|＋ Add task|＋ 添加作业|＋ 작업 추가
💬 割振りをLINEで送る|💬 Send assignments by LINE|💬 用LINE发送分工|💬 배정을 LINE으로 보내기
日時を決める|Set date|设定日期|일시 정하기
作業場所|Place|作业地点|작업 장소
担当者|In charge|负责人|담당자
割振り人数|People needed|分配人数|배정 인원
↕ 並べ替え|↕ Reorder|↕ 排序|↕ 순서 바꾸기
✓ 並べ替え完了|✓ Done reordering|✓ 排序完成|✓ 순서 변경 완료
✏️ 編集|✏️ Edit|✏️ 编辑|✏️ 편집
✅ この作業を完了にする|✅ Mark this task done|✅ 将此作业设为完成|✅ 이 작업을 완료로
🎲 おまかせ|🎲 Auto|🎲 自动|🎲 자동
🔒 自分と会長・トレーナーだけが見られます|🔒 Only you, the chairman and trainers can see this|🔒 仅本人和会长・教练可以查看|🔒 본인과 회장・트레이너만 볼 수 있습니다
🔒 本人（プロ選手）と会長・トレーナーだけが見られます|🔒 Only the boxer, the chairman and trainers can see this|🔒 仅本人（职业选手）和会长・教练可以查看|🔒 본인(프로 선수)과 회장・트레이너만 볼 수 있습니다
🔒 本人と会長・トレーナーだけが見られます|🔒 Only the person, the chairman and trainers can see this|🔒 仅本人和会长・教练可以查看|🔒 본인과 회장・트레이너만 볼 수 있습니다
📱 ホーム画面に入れる手順画像も送る|📱 Also send home-screen how-to images|📱 同时发送添加到主屏幕的步骤图片|📱 홈 화면 추가 방법 이미지도 보내기
iPhone用・Android用の2枚の画像を一緒に送ります|Sends two images (iPhone and Android) together|同时发送iPhone用・Android用两张图片|iPhone용・Android용 이미지 2장을 함께 보냅니다
📤 送る（文章＋手順画像）|📤 Send (text + how-to images)|📤 发送（文字＋步骤图片）|📤 보내기(문장＋방법 이미지)
文章だけLINEで送る|Send text only by LINE|仅用LINE发送文字|문장만 LINE으로 보내기
画像だけ送る|Send images only|仅发送图片|이미지만 보내기
📱 手順画像だけ送る|📱 Send how-to images only|📱 仅发送步骤图片|📱 방법 이미지만 보내기
↩ 申請に戻す|↩ Restore request|↩ 恢复申请|↩ 신청으로 되돌리기
🗂 却下履歴|🗂 Rejected history|🗂 驳回记录|🗂 거절 기록
削除しない限り、ここから元に戻せます|You can restore from here unless deleted|只要不删除，可在此恢复|삭제하지 않는 한 여기서 되돌릴 수 있습니다
📤 再送|📤 Resend|📤 重新发送|📤 재전송
📋 まだログインしていない人|📋 Not logged in yet|📋 尚未登录的人|📋 아직 로그인하지 않은 사람
松田ジムの人だけが使えるアプリです|This app is only for Matsuda Gym members|本应用仅限松田拳馆成员使用|마쓰다 체육관 사람만 쓸 수 있는 앱입니다
IDを持っている人|If you have an ID|已有ID的人|ID가 있는 분
📝 初めての人は申請する|📝 First time? Apply here|📝 第一次使用请申请|📝 처음인 분은 신청하기
IDをまだ持っていない人|If you don't have an ID yet|还没有ID的人|아직 ID가 없는 분
🔑 ログイン|🔑 Log in|🔑 登录|🔑 로그인
🔔 入り方が変わりました|🔔 The way to log in has changed|🔔 登录方式已更改|🔔 들어가는 방법이 바뀌었습니다
承認を待っています|Waiting for approval|正在等待批准|승인을 기다리고 있습니다
申請を取り消す|Cancel application|取消申请|신청 취소
📝 利用の申請|📝 Apply to use the app|📝 使用申请|📝 이용 신청
写真を撮る・選ぶ|Take / choose a photo|拍照・选择照片|사진 찍기・고르기
😊 ジムのみんながお互いの顔と名前を覚えられるように、お写真をお願いしています。見られるのはジムの人だけです。|😊 We ask for a photo so everyone at the gym can learn each other's faces and names. Only gym members can see it.|😊 为了让大家互相记住长相和名字，请提供照片。只有拳馆的人能看到。|😊 서로의 얼굴과 이름을 익힐 수 있도록 사진을 부탁드립니다. 체육관 사람만 볼 수 있습니다.
必須|Required|必填|필수
申請する|Apply|申请|신청하기
🎉 承認されました|🎉 Approved|🎉 已批准|🎉 승인되었습니다
承認されました|Approved|已批准|승인되었습니다
はじめる|Start|开始|시작하기
会長・トレーナーが確認します|The head coach or a trainer will check it|会长或教练会确认|회장・트레이너가 확인합니다
🔒 承認されるまで、名前・写真・予定などは|🔒 Until approved, names, photos and schedules are|🔒 批准之前，姓名・照片・日程等|🔒 승인될 때까지 이름・사진・일정 등은
何も見られません|not visible|都无法查看|볼 수 없습니다
承認されると、|Once approved, |批准后，|승인되면 
このスマホは自動で開きます|the app opens on this phone automatically|这部手机会自动打开应用|이 휴대폰에서 자동으로 열립니다
。IDの入力はいりません。|. No need to enter an ID.|。无需输入ID。|. ID 입력은 필요 없습니다.
合言葉・リーダーIDは使えなくなりました。|Passcodes and leader IDs no longer work. |口令・负责人ID已停用。|암호・리더 ID는 더 이상 쓸 수 없습니다. 
自分の専用ID|Enter your own ID|请输入自己的专用ID|자신의 전용 ID
会長・トレーナーに聞いてください|ask the head coach or a trainer|请询问会长或教练|회장・트레이너에게 물어보세요
IDがわからない時は|If you don't know your ID,|不知道ID时|ID를 모르면
一度入れれば、次からは入力不要です。|You only need to enter it once.|只需输入一次。|한 번만 입력하면 됩니다.
小学生・中学生は、保護者の方が入力してもOKです。|A parent may fill this in for school-age children.|中小学生可由家长填写。|초・중학생은 보호자가 입력해도 됩니다.
顔写真を選んでください|Please choose a photo|请选择照片|사진을 골라 주세요
年齢を入力してください|Please enter your age|请输入年龄|나이를 입력해 주세요
ふりがなを入力してください|Please enter furigana|请输入假名|후리가나를 입력해 주세요
これで使えます。次からは何も入力しません。|You're all set. No need to enter anything next time.|现在可以使用了，下次无需再输入。|이제 쓸 수 있습니다. 다음부터는 입력이 필요 없습니다.
あなたの専用ID|Your ID|您的专用ID|당신의 전용 ID
機種変更や別のスマホで使う時に入れてください|Use it when you change phones or use another one|更换手机或使用其他手机时请输入|기종 변경이나 다른 휴대폰에서 쓸 때 입력하세요
📋 IDをコピー|📋 Copy ID|📋 复制ID|📋 ID 복사
IDをLINEで送る|Send ID via LINE|用LINE发送ID|ID를 LINE으로 보내기
＋ IDを作る|＋ Create ID|＋ 创建ID|＋ ID 만들기
ID未発行|No ID issued|未发放ID|ID 미발급
🎉 全員ログインしています。|🎉 Everyone is logged in.|🎉 所有人都已登录。|🎉 모두 로그인했습니다.
📤 専用IDを再送する|📤 Resend the ID|📤 重新发送专用ID|📤 전용 ID 재전송
🔑 専用IDでログインする方法の画像も送る|🔑 Also send the ID login how-to image|🔑 同时发送用专用ID登录的方法图片|🔑 전용 ID 로그인 방법 이미지도 보내기
「専用IDを入力」からログインする手順の画像を1枚つけます|Adds one image showing how to log in from "専用IDを入力"|附上一张从“専用IDを入力”登录的步骤图片|"専用IDを入力"에서 로그인하는 방법 이미지 1장을 붙입니다
📤 送る（文章＋画像）|📤 Send (text + images)|📤 发送（文字＋图片）|📤 보내기(문장＋이미지)
🔑 専用IDでログイン|🔑 Log in with your ID|🔑 用专用ID登录|🔑 전용 ID로 로그인
専用IDをもらった人|People who received an ID|收到专用ID的人|전용 ID를 받은 사람
は、ここからログインできます|can log in here|可以从这里登录|은 여기서 로그인할 수 있습니다
👤 指定者のみ|👤 Designated only|👤 仅限指定者|👤 지정자만
（参加する人をこちらで決めます）|(we choose who takes part)|（由这里决定参加的人）|(참가할 사람을 여기서 정합니다)
指定者を1人以上選んでください|Choose at least one person|请至少选择1人|한 명 이상 고르세요
👤 指定する|👤 Designate|👤 指定|👤 지정
＋ 指定する人を追加|＋ Add people|＋ 添加指定的人|＋ 지정할 사람 추가
指定する人を1人以上選んでください|Choose at least one person|请至少选择1人|한 명 이상 고르세요
指定者のみ|Designated only|仅限指定者|지정자만
✍️ 作成：|✍️ Created: |✍️ 创建：|✍️ 작성: 
✏️ 編集：|✏️ Edited: |✏️ 编辑：|✏️ 편집: 
⚙️ 管理者の設定|⚙️ Admin settings|⚙️ 管理员设置|⚙️ 관리자 설정
📅 カレンダーの予定|📅 Calendar events|📅 日历日程|📅 캘린더 일정
予定を作った人を表示する|Show who created events|显示日程的创建者|일정 작성자 표시
予定を編集した人を表示する|Show who edited events|显示日程的编辑者|일정 편집자 표시
作成・編集の時刻も表示する|Also show the time|也显示创建・编辑的时间|작성・편집 시각도 표시
オフのときは日にちだけ出ます|When off, only the date is shown|关闭时只显示日期|끄면 날짜만 나옵니다
オンにしました|Turned on|已开启|켰습니다
オフにしました|Turned off|已关闭|껐습니다
2回タップ（ダブルタップ）|tap twice (double-tap)|点两下（双击）|두 번 탭(더블 탭)
その日の予定が|that day's events are|当天的日程会|그날의 일정이
表示されます|shown|显示|표시됩니다
予定を追加するときも、ダブルタップして「＋ この日に予定を追加」|To add an event, also double-tap and press "＋ この日に予定を追加"|添加日程时也双击，然后按“＋ この日に予定を追加”|일정을 추가할 때도 더블 탭하고 "＋ この日に予定を追加"
🗓 カレンダーの画面|🗓 Calendar screen|🗓 日历画面|🗓 캘린더 화면
カレンダーのタブの場所|Calendar tab position|日历标签的位置|캘린더 탭 위치
いちばん左|Far left|最左边|맨 왼쪽
2番目（所属者の右）|2nd (right of 所属者)|第2个（所属者右边）|두 번째(所属者 오른쪽)
「ダブルタップ」の案内|Double-tap hint|“双击”提示|"더블 탭" 안내
カレンダーの下|Below the calendar|日历下方|캘린더 아래
カレンダーの上|Above the calendar|日历上方|캘린더 위
出さない|Hide|不显示|표시 안 함
「📤 予定を送る」の場所|Position of "📤 予定を送る"|“📤 予定を送る”的位置|"📤 予定を送る" 위치
変更しました|Changed|已更改|변경했습니다
すると、その日の予定が|to see that day's events|，当天的日程会|하면 그날의 일정이
出ます|shown large|大显示|크게 나옵니다
予定の追加も、ダブルタップ →「＋ この日に予定を追加」|To add: double-tap →「＋ この日に予定を追加」|添加日程：双击 →「＋ この日に予定を追加」|일정 추가도 더블 탭 →「＋ この日に予定を追加」
予定の中の並び順|Order inside an event|日程中的顺序|일정 안의 순서
↑↓ で入れ替えられます（イベントの予定に出ます）|Swap with ↑↓ (applies to event entries)|用 ↑↓ 调换（用于活动日程）|↑↓로 바꿀 수 있습니다(이벤트 일정에 적용)
📝 メモ|📝 Memo|📝 备注|📝 메모
👤 指定者|👤 Designated|👤 指定者|👤 지정자
🗺 地図|🗺 Map|🗺 地图|🗺 지도
指定した人|Designated people|指定的人|지정한 사람
の回答|'s answer|的回答|의 회답
👤 回答する人を変える|👤 Answer as someone else|👤 更换回答的人|👤 회답할 사람 바꾸기
いまの回答：|Current answer: |当前回答：|현재 회답: 
押し直すと変えられます（同じボタンでとりけし）|Tap another to change (same button to clear)|再按可更改（按同一按钮取消）|다시 눌러 바꿀 수 있습니다(같은 버튼은 취소)
まだ回答していません。下から選んでください 👇|Not answered yet. Choose below 👇|还没有回答。请从下面选择 👇|아직 회답하지 않았습니다. 아래에서 고르세요 👇
回答期限が過ぎました|The deadline has passed|回答期限已过|회답 기한이 지났습니다
さんの回答：|'s answer: |的回答：|의 회답: 
まだ回答していません。|Not answered yet.|还没有回答。|아직 회답하지 않았습니다.
下から選んでください 👇|Choose below 👇|请从下面选择 👇|아래에서 고르세요 👇
🔑 専用IDでログインしてください|🔑 Please log in with your ID|🔑 请用专用ID登录|🔑 전용 ID로 로그인하세요
🔑 回答するには|🔑 To answer,|🔑 要回答，|🔑 회답하려면
専用IDを持っていない人は、会長に聞いてください。|If you don't have an ID, ask the chairman.|没有专用ID的人请问会长。|전용 ID가 없는 사람은 회장에게 물어보세요.
👤 回答する人を変える（管理者の代理回答）|👤 Change who answers (admin proxy)|👤 更换回答的人（管理员代答）|👤 회답할 사람 바꾸기(관리자 대리)
代わりに回答する人を選んでください|Choose who to answer for|请选择代为回答的人|대신 회답할 사람을 고르세요
🔑 まとめて権限を変更|🔑 Change all at once|🔑 批量更改权限|🔑 한꺼번에 권한 변경
出欠の回答だけ（変更なし）|Attendance answers only (fixed)|只能回答出缺勤（不可更改）|출결 회답만(변경 없음)
🗳 イベント出欠投票のみ|🗳 Event attendance voting only|🗳 仅限活动出缺勤投票|🗳 이벤트 출결 투표만
見る・自分の出欠の回答だけ。ほかの操作はできません（✅を付けると下の権限は外れます）|View and answer own attendance only. Nothing else (ticking clears the permissions below)|只能查看和回答自己的出缺勤，不能做其他操作（勾选后下方权限会取消）|보기와 자기 출결 회답만. 다른 조작은 불가(✅하면 아래 권한이 해제됩니다)
▼ 詳しく見る|▼ Details|▼ 查看详情|▼ 자세히 보기
タップで開く|Tap to open|点击展开|탭해서 펼치기
写真全体を見る|See full photo|查看整张照片|사진 전체 보기
顔のアップに戻す|Back to face close-up|返回脸部特写|얼굴 확대로 돌아가기
どこかをタップすると閉じます|Tap anywhere to close|点击任意处关闭|아무 곳이나 탭하면 닫힙니다
本人の確認|Confirm it's you|本人确认|본인 확인
合言葉|Passphrase|口令|암호
本人だけが知っている短い言葉（2〜8文字）|A short word only you know (2–8 characters)|只有本人知道的短词（2〜8个字）|본인만 아는 짧은 말(2~8자)
例：abc／ねこ／123|e.g. abc / cat / 123|例：abc／猫／123|예: abc／고양이／123
初めての方は、ここで入れた合言葉があなたの合言葉として登録されます。次から別のスマホで回答・採点するときも同じ合言葉を入れます。忘れたときは会長・トレーナーに聞いてください。|If this is your first time, what you enter here becomes your passphrase. Use the same one next time on another phone. If you forget it, ask the head coach or a trainer.|第一次使用时，这里输入的口令将登记为您的口令。下次用其他手机回复或评分时也输入同样的口令。忘记时请询问会长或教练。|처음이라면 여기에 입력한 암호가 본인 암호로 등록됩니다. 다음에 다른 휴대폰에서 회신·채점할 때도 같은 암호를 입력합니다. 잊으면 회장·트레이너에게 물어보세요.
決定|OK|确定|확인
合言葉は2〜8文字で入れてください|Enter 2–8 characters|请输入2〜8个字|2~8자로 입력해 주세요
合言葉が違います。わからないときは会長・トレーナーに聞いてください|Wrong passphrase. Ask the head coach or a trainer if you don't know it|口令不正确。不知道时请询问会长或教练|암호가 다릅니다. 모르면 회장·트레이너에게 물어보세요
合言葉を登録しました|Passphrase saved|口令已登记|암호를 등록했습니다
確認できました|Confirmed|已确认|확인되었습니다
もう一度、本人の合言葉を入れてください|Please enter your passphrase again|请再次输入本人口令|본인 암호를 다시 입력해 주세요
🗳 投票・採点用の合言葉|🗳 Passphrase for voting/scoring|🗳 投票・评分用口令|🗳 투표·채점용 암호
（本人確認用）|(identity check)|（本人确认用）|(본인 확인용)
リセット|Reset|重置|초기화
リセットすると、本人が次に選んだときに新しい合言葉を決め直します（今までのスマホも確認し直しになります）。|After a reset, the member sets a new passphrase the next time they pick their name (all phones must re-confirm).|重置后，本人下次选择时重新设定口令（之前的手机也需重新确认）。|초기화하면 본인이 다음에 이름을 고를 때 새 암호를 정합니다(기존 휴대폰도 다시 확인 필요).
まだ決まっていません（本人が最初に回答・採点するときに決めます）|Not set yet (the member sets it the first time they reply or score)|尚未设定（本人首次回复或评分时设定）|아직 없음(본인이 처음 회신·채점할 때 정합니다)
合言葉をリセットしました|Passphrase reset|口令已重置|암호를 초기화했습니다
📝 スコアカード入力|📝 Enter scorecard|📝 填写记分卡|📝 스코어카드 입력
📝 スコアカード|📝 Scorecard|📝 记分卡|📝 스코어카드
📊 記録|📊 Records|📊 记录|📊 기록
📊 スコア記録|📊 Score records|📊 评分记录|📊 점수 기록
📊 みんなのスコア記録を見る|📊 See everyone's scores|📊 查看大家的评分|📊 모두의 점수 기록 보기
← セコンド表|← Corner sheet|← 助手表|← 세컨드 표
採点する人を選んでください|Please choose who is scoring|请选择评分人|채점할 사람을 고르세요
👤 選ぶ|👤 Choose|👤 选择|👤 선택
が採点中|is scoring|正在评分|채점 중
採点する人を選ぶ|Choose who is scoring|选择评分人|채점할 사람 선택
赤コーナー|Red corner|红角|레드 코너
青コーナー|Blue corner|蓝角|블루 코너
採点のやり方（タップで開く）|How to score (tap to open)|评分方法（点击展开）|채점 방법 (탭해서 열기)
タップして採点|Tap to score|点击评分|탭해서 채점
採点|Score|评分|채점
赤|Red|红|레드
青|Blue|蓝|블루
計|Total|合计|합계
まだ採点していません|Not scored yet|尚未评分|아직 채점하지 않았습니다
まだ採点はありません。|No scores yet.|还没有评分。|아직 채점이 없습니다.
採点した人|Scorer|评分人|채점한 사람
各ラウンド：上が🔴赤、下が🔵青の点数|Each round: top 🔴 red, bottom 🔵 blue|每回合：上为🔴红，下为🔵蓝的分数|각 라운드: 위가 🔴레드, 아래가 🔵블루 점수
この試合の全カードを見る|See all bouts in this event|查看本场赛事的所有比赛|이 대회의 모든 경기 보기
採点は自動で保存されます。記録は会長・トレーナー・選手が見られます。|Scores are saved automatically. The president, trainers and boxers can see the records.|评分会自动保存。会长・教练・选手可以查看记录。|채점은 자동 저장됩니다. 기록은 회장・트레이너・선수가 볼 수 있습니다.
🔍 名前・ふりがなで検索|🔍 Search by name|🔍 按姓名搜索|🔍 이름으로 검색
見つかりません|Not found|未找到|찾을 수 없습니다
互角など|Even etc.|平局等|무승부 등
ラウンドを取った|Won the round|赢得本回合|라운드를 가져감
ダウンを奪った|Scored a knockdown|击倒对手|다운을 빼앗음
ダウン2回など大差|2 knockdowns / big gap|击倒2次等大比分|다운 2회 등 큰 차이
取ったが減点あり|Won but deducted|赢但被扣分|가져갔지만 감점
互角（差がない）|Even (no difference)|势均力敌|호각 (차이 없음)
互角・両者減点|Even, both deducted|势均力敌・双方扣分|호각・양쪽 감점
取り消し|Clear|取消|취소
📨 登録の案内を送る|📨 Send registration invite|📨 发送注册通知|📨 등록 안내 보내기
アプリのリンク・合言葉・登録のしかたを1つの文にしました。言語を選んで「コピー」し、LINEなどに貼り付けて送ってください。|The app link, passcode and steps in one message. Choose a language, tap "Copy" and paste it into LINE etc.|已将应用链接・口令・注册方法整理成一段文字。选择语言后点击“复制”，粘贴到LINE等发送。|앱 링크・암호・등록 방법을 하나의 문장으로 만들었습니다. 언어를 고르고 "복사"해서 LINE 등에 붙여 보내세요.
📋 コピー|📋 Copy|📋 复制|📋 복사
ジムのみんながお互いの顔と名前を覚えられるよう、顔写真のご登録をお願いいたします。お顔がはっきり写っている写真だと助かります。|So that everyone at the gym can learn each other's faces and names, we kindly ask you to add a photo of your face. A photo where your face is clearly visible would be very helpful.|为了让拳馆的大家能互相记住长相和名字，敬请登记您的照片。如能使用脸部清晰的照片，将不胜感激。|체육관 모두가 서로의 얼굴과 이름을 기억할 수 있도록 얼굴 사진 등록을 부탁드립니다. 얼굴이 잘 보이는 사진이면 큰 도움이 됩니다.
LINEで送る|Send by LINE|用LINE发送|LINE으로 보내기
✉️ メール|✉️ Email|✉️ 邮件|✉️ 메일
📤 その他|📤 Other|📤 其他|📤 기타
💬 SMS|💬 SMS|💬 短信|💬 SMS
使う合言葉|Passcode to use|使用的口令|사용할 암호
日本の方|Japanese|日本人|일본인
外国の方 / Foreign|Foreign|外国人 / Foreign|외국인 / Foreign
名前（ローマ字） / Name|Name (alphabet)|姓名（罗马字）|이름 (알파벳)
パスポートと同じ書き方 / as in passport|as in your passport|与护照相同|여권과 같이
カタカナ表記 / Katakana|Katakana|片假名|가타카나
自動で入ります。直せます|Filled in automatically; you can edit it|自动填写，可修改|자동 입력, 수정 가능
ニックネーム・通称 / Nickname|Nickname|昵称・通称|닉네임・통칭
取り込む|Import|导入|가져오기
ボクシングモバイルの試合予定を取り込む・更新する|Import / update fights from Boxing Mobile|从Boxing Mobile导入・更新比赛日程|복싱 모바일 경기 일정 가져오기・업데이트
ボクシングモバイルの選手を取り込む|Import boxers from Boxing Mobile|从Boxing Mobile导入选手|복싱 모바일 선수 가져오기
会長・スタッフIDを入力|Enter president / staff ID|输入会长・员工ID|회장・스태프 ID 입력
`;
/* 文の一部だけ置きかえる言葉（階級・順位など） */
const PHRASES = `
ライトヘビー級|Light Heavyweight|轻重量级|라이트헤비급
スーパーミドル級|Super Middleweight|超中量级|슈퍼미들급
スーパーウェルター級|Super Welterweight|超次中量级|슈퍼웰터급
スーパーライト級|Super Lightweight|超轻量级|슈퍼라이트급
スーパーフェザー級|Super Featherweight|超羽量级|슈퍼페더급
スーパーバンタム級|Super Bantamweight|超最轻量级|슈퍼밴텀급
スーパーフライ級|Super Flyweight|超蝇量级|슈퍼플라이급
ライトフライ級|Light Flyweight|轻蝇量级|라이트플라이급
クルーザー級|Cruiserweight|次重量级|크루저급
ウェルター級|Welterweight|次中量级|웰터급
ミニマム級|Minimumweight|迷你轻量级|미니멈급
フェザー級|Featherweight|羽量级|페더급
バンタム級|Bantamweight|最轻量级|밴텀급
ミドル級|Middleweight|中量级|미들급
ライト級|Lightweight|轻量级|라이트급
フライ級|Flyweight|蝇量级|플라이급
ヘビー級|Heavyweight|重量级|헤비급
世界ユース|World Youth|世界青年|세계 유스
日本ユース|Japan Youth|日本青年|일본 유스
タイトルマッチ|title fight|头衔赛|타이틀전
王座決定|vacant title|王座决定|왕좌 결정
王者|Champion|冠军|챔피언
契約|catchweight|契约|계약
（メイン）| (Main)|（主赛）| (메인)
セミファイナル|Semi-final|半主赛|세미파이널
日本|Japan |日本|일본
`;
const parse = txt => txt.trim().split("\n").map(l=>l.split("|"));
const COL = {en:1, "zh-CN":2, ko:3};
const dict = {}; const phr = {};
for(const lang of Object.keys(COL)){
  dict[lang] = new Map(parse(DICT).map(r=>[r[0], r[COL[lang]]]));
  phr[lang] = parse(PHRASES).map(r=>[r[0], r[COL[lang]]]);
}
const WDJ = "日月火水木金土";
const WD = {en:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], "zh-CN":["周日","周一","周二","周三","周四","周五","周六"], ko:["일","월","화","수","목","금","토"]};
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONF = ["January","February","March","April","May","June","July","August","September","October","November","December"];
function rules(t, L){
  const wd = c => WD[L][WDJ.indexOf(c)] || c;
  t = t.replace(/(\d{4})年(\d{1,2})月(\d{1,2})日（(.)）/g, (m,y,mo,d,w)=> L==="en" ? `${wd(w)}, ${MON[mo-1]} ${d}, ${y}` : L==="ko" ? `${y}년 ${mo}월 ${d}일 (${wd(w)})` : `${y}年${mo}月${d}日（${wd(w)}）`);
  t = t.replace(/^(\d{4})年(\d{1,2})月$/, (m,y,mo)=> L==="en" ? `${MONF[mo-1]} ${y}` : L==="ko" ? `${y}년 ${mo}월` : m);
  t = t.replace(/(\d{1,2})月(\d{1,2})日（(.)）/g, (m,mo,d,w)=> L==="en" ? `${wd(w)}, ${MON[mo-1]} ${d}` : L==="ko" ? `${mo}월 ${d}일 (${wd(w)})` : `${mo}月${d}日（${wd(w)}）`);
  t = t.replace(/^(\d{4})年$/, (m,y)=> L==="en" ? y : L==="ko" ? `${y}년` : m);
  t = t.replace(/(\d+):(\d+) 開始/g, (m,h,mi)=> L==="en" ? `Starts ${h}:${mi}` : L==="ko" ? `${h}:${mi} 시작` : `${h}:${mi} 开始`);
  t = t.replace(/^スパー(\d+)$/, (m,n)=> L==="en" ? `Spar ${n}` : L==="ko" ? `스파 ${n}` : `对练${n}`);
  t = t.replace(/^(\d+)ラウンドの採点$/, (m,n)=> L==="en" ? `Round ${n} score` : L==="ko" ? `${n}라운드 채점` : `第${n}回合评分`);
  t = t.replace(/全(\d+)ラウンド/g, (m,n)=> L==="en" ? `${n} rounds` : L==="ko" ? `전 ${n}라운드` : `共${n}回合`);
  t = t.replace(/^採点 (\d+)人：$/, (m,n)=> L==="en" ? `${n} scorers: ` : L==="ko" ? `채점 ${n}명: ` : `评分 ${n}人：`);
  t = t.replace(/第(\d+)試合/g, (m,n)=> L==="en" ? `Bout ${n}` : L==="ko" ? `제${n}경기` : `第${n}场`);
  t = t.replace(/(\d+)戦(\d+)勝(\(\d+KO\))?(?:(\d+)敗(\(\d+KO\))?)?(?:(\d+)分)?/g, (m,f,w,wk,l,lk,dr)=>{
    if(L==="en") return `${f} fights ${w}W${wk||""}${l?` ${l}L${lk||""}`:""}${dr?` ${dr}D`:""}`;
    if(L==="ko") return `${f}전 ${w}승${wk||""}${l?` ${l}패${lk||""}`:""}${dr?` ${dr}무`:""}`;
    return `${f}战${w}胜${wk||""}${l?`${l}负${lk||""}`:""}${dr?`${dr}平`:""}`; });
  const hd = t.match(/^(.+)（(\d+)）$/); if(hd && dict[L].has(hd[1])) return `${dict[L].get(hd[1])} (${hd[2]})`;
  t = t.replace(/^戦績：/, dict[L].get("戦績：")||"");
  t = t.replace(/(\d+)歳/g, (m,n)=> L==="en" ? `${n} yrs` : L==="ko" ? `${n}세` : `${n}岁`);
  t = t.replace(/(小学|中学|高校|大学)(\d)年/g, (m,k,n)=>{ const i = ["小学","中学","高校","大学"].indexOf(k);
    return L==="en" ? `${["Elementary","Junior high","High school","University"][i]} yr ${n}` : L==="ko" ? `${["초등","중학","고교","대학"][i]} ${n}학년` : `${["小学","初中","高中","大学"][i]}${n}年级`; });
  t = t.replace(/([^\s・]+)出身/g, (m,pl)=> L==="en" ? `from ${pl}` : L==="ko" ? `${pl} 출신` : `${pl}人`);
  for(const [a,b] of phr[L]) if(t.includes(a)) t = t.split(a).join(b);
  t = t.replace(/(\d+)回戦/g, (m,n)=> L==="en" ? ` ${n} rounds` : L==="ko" ? ` ${n}라운드` : `${n}回合`);
  t = t.replace(/(\d+)位/g, (m,n)=> L==="en" ? ` #${n}` : L==="ko" ? ` ${n}위` : `第${n}名`);
  return t.replace(/  +/g," ");
}
const orig = new WeakMap();
const skip = el => !el || el.closest?.('.notranslate,[translate="no"],script,style,textarea');
function trNode(n, L){
  let src = orig.get(n);
  if(src === undefined){ src = n.nodeValue; }
  if(L === "ja"){ if(orig.has(n) && n.nodeValue !== src) n.nodeValue = src; return; }
  const s = src.trim(); if(!s || !/[぀-ヿ一-鿿]/.test(s)) return;
  let out = dict[L].get(s);
  if(out === undefined) out = rules(s, L);
  if(out === s) return;
  orig.set(n, src);
  const v = src.replace(s, out);
  if(n.nodeValue !== v) n.nodeValue = v;
}
function trAttr(el, L){
  const k = "data-ph-ja"; let src = el.getAttribute(k);
  if(src === null){ src = el.getAttribute("placeholder"); if(!src || !/[぀-ヿ一-鿿]/.test(src)) return; el.setAttribute(k, src); }
  const out = L==="ja" ? src : (dict[L].get(src) ?? rules(src, L));
  if(el.getAttribute("placeholder") !== out) el.setAttribute("placeholder", out);
}
function walk(root, L){
  if(root.nodeType === 3){ if(!skip(root.parentElement)) trNode(root, L); return; }
  if(root.nodeType !== 1 || skip(root)) return;
  if(root.hasAttribute?.("placeholder")) trAttr(root, L);
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT, { acceptNode: n => n.nodeType===1 ? (skip(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT });
  root.querySelectorAll?.("[placeholder]").forEach(el=>{ if(!skip(el)) trAttr(el, L); });
  let n; while((n = tw.nextNode())) trNode(n, L);
}
let L = "ja"; try{ L = localStorage.getItem("mbgLang") || "ja"; }catch(e){}
if(!COL[L]) L = "ja";
let queued = false;
const GUIDE = {en:"guide-en.html", "zh-CN":"guide-zh.html", ko:"guide-ko.html"};
function guides(){
  document.querySelectorAll("a.hguide").forEach(a=>{ if(!a.dataset.hrefJa) a.dataset.hrefJa = a.getAttribute("href");
    const v = L==="ja" ? a.dataset.hrefJa : GUIDE[L]+"?v=5"; if(a.getAttribute("href")!==v) a.setAttribute("href", v); });
}
function names(){
  const roman = L==="en" || L==="ko";
  document.querySelectorAll("[data-en]").forEach(el=>{ if(!el.hasAttribute("data-ja")) el.setAttribute("data-ja", el.textContent);
    const v = roman ? el.getAttribute("data-en") : el.getAttribute("data-ja"); if(el.textContent !== v) el.textContent = v; });
}
const run = () => { queued = false; guides(); names(); walk(document.body, L); document.documentElement.lang = L==="ja"?"ja":L; };
const mo = new MutationObserver(() => { if(L!=="ja" && !queued){ queued = true; requestAnimationFrame(run); } });
function start(){ mo.observe(document.body, {childList:true, subtree:true, characterData:true}); if(L!=="ja") run(); mark(); }
const mark = () => document.querySelectorAll(".langbar button[data-lang]").forEach(b=>b.classList.toggle("on", b.dataset.lang===L));
document.addEventListener("click", e => { const b = e.target.closest(".langbar button[data-lang]"); if(!b) return; const lang = b.dataset.lang; if(lang===L) return;
  L = COL[lang] ? lang : "ja"; try{ localStorage.setItem("mbgLang", L); }catch(e){}
  mark(); run(); window.dispatchEvent(new Event("mbglang")); });
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
