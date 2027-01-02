export type LocalGenre = {
  id: string;
  name: string;
  color: string;
  icon: string;
};

export type LocalCard = {
  id: string;
  genreId: string;
  question: string;
  description: string;
};

export const OFFLINE_GENRES: LocalGenre[] = [
  { id: 'daily', name: '日常', color: '#0891b2', icon: '☀️' },
  { id: 'hobby', name: '趣味', color: '#059669', icon: '🎨' },
  { id: 'work', name: '仕事', color: '#2563eb', icon: '💼' },
  { id: 'love', name: '恋愛', color: '#db2777', icon: '💗' },
  { id: 'past', name: '過去', color: '#d97706', icon: '🕰️' },
  { id: 'future', name: '未来', color: '#7c3aed', icon: '🚀' },
  { id: 'what-if', name: 'もしも', color: '#222', icon: '✨' },
  { id: 'ultimate-choice', name: '究極の2択', color: '#ea580c', icon: '⚖️' },
];

export const OFFLINE_CARDS: LocalCard[] = [
  { id: 'daily-1', genreId: 'daily', question: '最近ハマっている食べ物やコンビニスイーツは？', description: 'おすすめがあれば教えてください' },
  { id: 'daily-2', genreId: 'daily', question: 'スマホのバッテリー残量、何％くらいから気になりだす？', description: '充電器を持ち歩く派ですか？' },
  { id: 'daily-3', genreId: 'daily', question: '世間では人気だけど、自分はハマらなかったものは？', description: '理由や、試してみた感想を教えてください' },
  { id: 'daily-4', genreId: 'daily', question: 'おにぎりの具TOP3は？', description: '1位の理由は？' },
  { id: 'daily-5', genreId: 'daily', question: '自分を動物に例えるなら？', description: 'そう思う理由も教えてください' },
  { id: 'daily-6', genreId: 'daily', question: '第一印象で誤解されやすいことは？', description: '実際の自分との違いはありますか？' },
  { id: 'daily-7', genreId: 'daily', question: '人にはなかなか気づかれない、地味なこだわりは？', description: '自分だけのルールや習慣はありますか？' },
  { id: 'daily-8', genreId: 'daily', question: '朝起きて最初にすることは？', description: '起きてから家を出るまでの習慣も教えてください。' },
  { id: 'daily-9', genreId: 'daily', question: '外出するときに必ず持っていくものは？', description: 'それを持ち歩く理由も教えてください。' },
  { id: 'daily-10', genreId: 'daily', question: 'ちょっと休憩したいとき、何をすることが多い？', description: '気分転換になる理由も聞かせてください。' },
  { id: 'hobby-1', genreId: 'hobby', question: '今年挑戦したいことは？', description: '新しい趣味や目標はありますか？' },
  { id: 'hobby-2', genreId: 'hobby', question: 'インドア派？アウトドア派？', description: 'どんな遊びが好きですか？' },
  { id: 'hobby-3', genreId: 'hobby', question: '時間を忘れて夢中になれることは？', description: 'どんなところが楽しいですか？' },
  { id: 'hobby-4', genreId: 'hobby', question: '人におすすめしたい趣味や作品は？', description: 'おすすめポイントを教えてください' },
  { id: 'hobby-5', genreId: 'hobby', question: 'これから始めてみたい趣味は？', description: '始めるならいつ、何から？' },
  { id: 'hobby-6', genreId: 'hobby', question: '最近よく聴いている曲やアーティストは？', description: 'どんなときに聴きたくなりますか？' },
  { id: 'hobby-7', genreId: 'hobby', question: '楽器を始めるなら何に挑戦したい？', description: '弾いてみたい曲はありますか？' },
  { id: 'hobby-8', genreId: 'hobby', question: '最近ちょっとうれしかったことは？', description: '小さなことでも聞かせてください' },
  { id: 'hobby-9', genreId: 'hobby', question: '最近観てよかった映画・ドラマ・動画は？', description: '人にすすめたいポイントは？' },
  { id: 'hobby-10', genreId: 'hobby', question: '地元のちょっとした自慢は？', description: '地元の人ならではのおすすめもぜひ' },
  { id: 'work-1', genreId: 'work', question: '仕事で一番大変だったことは？', description: 'どう乗り越えましたか？' },
  { id: 'work-2', genreId: 'work', question: 'リモートワークと出社、どっち派？', description: 'それぞれの良さを教えてください' },
  { id: 'work-3', genreId: 'work', question: '尊敬する上司や先輩はいますか？', description: 'どんなところを尊敬していますか？' },
  { id: 'work-4', genreId: 'work', question: '仕事でこれから身につけたいスキルは？', description: 'どんな場面で活かしたいですか？' },
  { id: 'work-5', genreId: 'work', question: 'どんなときに仕事で成長したと感じる？', description: '最近の経験を振り返ってみてください' },
  { id: 'work-6', genreId: 'work', question: '理想の働き方はどんなスタイル？', description: '場所や時間、チームの雰囲気など' },
  { id: 'work-7', genreId: 'work', question: '一緒に働きたいと思うのはどんな人？', description: 'その人のどんなところに惹かれますか？' },
  { id: 'work-8', genreId: 'work', question: '仕事をしていてうれしかったことは？', description: 'どんな出来事が印象に残っていますか？' },
  { id: 'work-9', genreId: 'work', question: '仕事をするときに心がけていることは？', description: 'そうしている理由も教えてください' },
  { id: 'work-10', genreId: 'work', question: 'この職場やチームに来て、驚いたことは？', description: 'よい意味でも意外だったことでも大丈夫です' },
  { id: 'love-1', genreId: 'love', question: '初恋はいつでしたか？', description: 'その時の気持ちを教えてください' },
  { id: 'love-2', genreId: 'love', question: '理想のデートプランは？', description: 'どんなデートをしてみたいですか' },
  { id: 'love-3', genreId: 'love', question: '告白された・した経験は？', description: '印象に残っているエピソードを教えてください' },
  { id: 'love-4', genreId: 'love', question: '恋人に求める条件TOP3は？', description: '何を重視しますか？' },
  { id: 'love-5', genreId: 'love', question: '遠距離恋愛はアリ？ナシ？', description: 'その理由も教えてください' },
  { id: 'love-6', genreId: 'love', question: 'どんな愛情表現をされるとうれしい？', description: '言葉や行動など、思い浮かぶものを教えてください' },
  { id: 'love-7', genreId: 'love', question: '好きな人と一緒に行ってみたい場所は？', description: '場所でもデートのアイデアでも大丈夫です' },
  { id: 'love-8', genreId: 'love', question: '恋愛で意見が違ったとき、どう向き合いたい？', description: '話し合うときに大切にしたいことは？' },
  { id: 'love-9', genreId: 'love', question: '相手のどんな一面に惹かれますか？', description: '外見でも内面でも、印象に残るところを教えてください' },
  { id: 'love-10', genreId: 'love', question: '恋愛で大切にしたい時間の過ごし方は？', description: '一緒の時間と一人の時間、どちらも聞かせてください' },
  { id: 'past-1', genreId: 'past', question: '初めて買ったゲームやCDは？', description: '選んだ理由や思い出を教えてください' },
  { id: 'past-2', genreId: 'past', question: '子どもの頃の夢は？', description: '何になりたかったですか？' },
  { id: 'past-3', genreId: 'past', question: '学生時代の思い出を教えてください', description: '一番印象に残っていることは？' },
  { id: 'past-4', genreId: 'past', question: '初めてのアルバイトは？', description: 'どんな経験をしましたか？' },
  { id: 'past-5', genreId: 'past', question: '昔好きだった遊びや夢中だったことは？', description: '今も好きなところはありますか？' },
  { id: 'past-6', genreId: 'past', question: '今の自分に影響を与えた人や出来事は？', description: 'どんな影響がありましたか？' },
  { id: 'past-7', genreId: 'past', question: '過去の自分に一言伝えるなら？', description: 'いつ頃の自分に伝えたいですか？' },
  { id: 'past-8', genreId: 'past', question: '子どものころに勘違いしていたことは？', description: '今思うと笑える思い違いを聞かせてください' },
  { id: 'past-9', genreId: 'past', question: 'サンタを何歳まで信じていた？', description: '覚えていたら、きっかけも教えてください' },
  { id: 'past-10', genreId: 'past', question: '今だから笑える失敗談は？', description: '話せる範囲で聞かせてください' },
  { id: 'future-1', genreId: 'future', question: '5年後の自分を想像してください', description: 'どんな生活をしていたいですか？' },
  { id: 'future-2', genreId: 'future', question: 'いつか行きたい場所は？', description: '旅行先の夢を教えてください' },
  { id: 'future-3', genreId: 'future', question: '将来住みたい場所は？', description: '都会？田舎？海外？' },
  { id: 'future-4', genreId: 'future', question: '老後の夢はありますか？', description: 'どんな人生を送りたいですか？' },
  { id: 'future-5', genreId: 'future', question: '人生でやり遂げたいことは？', description: 'バケットリストを教えてください' },
  { id: 'future-6', genreId: 'future', question: '旅先では計画を立てて回る？それとも気分で寄り道する？', description: '旅のスタイルを教えてください' },
  { id: 'future-7', genreId: 'future', question: '次の休みに、近場で出かけるならどこへ行きたい？', description: 'そこで何をして過ごしたいですか？' },
  { id: 'future-8', genreId: 'future', question: 'これから身につけたいことは？', description: '学んでみたい理由も教えてください' },
  { id: 'future-9', genreId: 'future', question: 'これから実現したい小さな目標は？', description: 'まず何から始められそうですか？' },
  { id: 'future-10', genreId: 'future', question: 'いつか参加してみたいイベントは？', description: '誰と行ってみたいですか？' },
  { id: 'what-if-1', genreId: 'what-if', question: 'もし宝くじで1億円当たったら？', description: '何に使いますか？' },
  { id: 'what-if-2', genreId: 'what-if', question: 'もし1日だけ誰かと入れ替われるなら？', description: '誰になってみたいですか？' },
  { id: 'what-if-3', genreId: 'what-if', question: 'もし透明人間になれたら？', description: '何をしてみたいですか？' },
  { id: 'what-if-4', genreId: 'what-if', question: 'もし無人島に1つだけ持っていけるなら？', description: '何を選びますか？' },
  { id: 'what-if-5', genreId: 'what-if', question: '自由に1か月過ごせるなら何をする？', description: '仕事や予定を気にせず考えてみてください' },
  { id: 'what-if-6', genreId: 'what-if', question: 'どこにでも瞬間移動できるならどこへ行く？', description: 'そこで何をしたいですか？' },
  { id: 'what-if-7', genreId: 'what-if', question: '動物と話せたら、どの動物に何を聞く？', description: '気になる理由も教えてください' },
  { id: 'what-if-8', genreId: 'what-if', question: '特別な才能を一つ得られるなら何を選ぶ？', description: 'その才能でやってみたいことは？' },
  { id: 'what-if-9', genreId: 'what-if', question: '今日から新しいルールを一つ作るなら？', description: 'どんなルールがあったら楽しそうですか？' },
  { id: 'what-if-10', genreId: 'what-if', question: '人生最後の晩ごはんに選ぶなら、何を食べたい？', description: 'その一食に欠かせないものは？' },
  { id: 'ultimate-choice-1', genreId: 'ultimate-choice', question: '一生食べ続けるなら、お米？それともパン？', description: '主食に欠かせないものは？' },
  { id: 'ultimate-choice-2', genreId: 'ultimate-choice', question: '旅行は分刻みで計画して満喫する？それとも現地で気になった場所へ寄り道？', description: '過去の旅の思い出も教えてください' },
  { id: 'ultimate-choice-3', genreId: 'ultimate-choice', question: '旅先で一日延長するなら、人気の観光地をもう一つ回る？それとも地元の人しか知らない場所を探す？', description: 'どんな場所を見つけたい？' },
  { id: 'ultimate-choice-4', genreId: 'ultimate-choice', question: '住むなら、幽霊が出る家？それともゴキブリが出る家？', description: 'どちらならまだ耐えられそう？' },
  { id: 'ultimate-choice-5', genreId: 'ultimate-choice', question: '親友には耳が痛くても本音を言ってほしい？それともまず気持ちに寄り添ってほしい？', description: '自分ならどちらの友達でいたい？' },
  { id: 'ultimate-choice-6', genreId: 'ultimate-choice', question: '一年分の予算で夢の旅行を一度する？それとも毎日の暮らしを少しずつ快適にする？', description: '思い出と日々の便利さ、どちらを選ぶ？' },
  { id: 'ultimate-choice-7', genreId: 'ultimate-choice', question: '毎日食べるなら、お寿司？それとも焼肉？', description: '飽きずに続けられる理由も教えてください' },
  { id: 'ultimate-choice-8', genreId: 'ultimate-choice', question: 'タイムスリップするなら、過去？それとも未来？', description: '行ってみたい時代や見てみたいものは？' },
  { id: 'ultimate-choice-9', genreId: 'ultimate-choice', question: 'きのこ派？それともたけのこ派？', description: '好きなところも教えてください' },
  { id: 'ultimate-choice-10', genreId: 'ultimate-choice', question: '一生飲めないとしたら、炭酸飲料？それともコーヒー？', description: 'なくなると困るのはどっち？' },
];

export const OFFLINE_CARD_COUNTS: number[] = [5, 10, 20, 30];
export const OFFLINE_CUSTOM_CARDS_STORAGE_KEY = 'talk-theme-card-custom-cards';
