/* MOOD COCKTAIL · 한국어 / English 전환
   화면의 한국어 문장을 아래 사전으로 영어로 바꿔 보여 줘요. 선택한 언어는 이 브라우저에 기억돼요. */
(function () {
  var KEY = 'mc-lang';

  // 무드 이름, 술, 재료, 지역처럼 여러 문장에 섞여 나오는 낱말
  var W = {
    '설렘': 'Butterflies', '편안함': 'At Ease', '신남': 'Upbeat', '상쾌함': 'Refreshed', '차분함': 'Mellow',
    '포근함': 'Snug', '몽글함': 'Dreamy', '자신감': 'Confidence', '그리움': 'Longing', '축하': 'Celebration',
    '흥': 'Good Vibes', '다정함': 'Tenderness', '몰입': 'In the Zone', '산뜻함': 'Bright', '혼자만의 시간': 'Me Time',
    '감성': 'Sentimental', '짜릿함': 'Thrill', '일탈': 'Breakaway', '위로': 'Solace', '여유': 'Easygoing',
    '우아함': 'Grace', '깊은 밤': 'Late Night', '씁쓸달콤': 'Bittersweet',
    '복분자주': 'Bokbunja (black raspberry wine)', '약주': 'Yakju (clear rice wine)', '스파클링 막걸리': 'Sparkling makgeolli',
    '증류식 소주': 'Distilled soju', '안동소주': 'Andong soju', '이강주': 'Igangju', '생막걸리': 'Fresh makgeolli',
    '오미자 와인': 'Omija wine', '매실주': 'Maesil (plum) wine', '사과 스파클링 와인': 'Sparkling apple wine',
    '면천두견주': 'Myeoncheon Dugyeonju', '문배주': 'Munbaeju', '제주 감귤 와인': 'Jeju tangerine wine',
    '감홍로': 'Gamhongro', '한산소곡주': 'Hansan Sogokju', '화이트 럼': 'White rum', '테킬라': 'Tequila',
    '위스키': 'Whisky', '진': 'Gin', '버번 위스키': 'Bourbon whiskey',
    '딸기': 'Strawberry', '로즈': 'Rose', '라벤더': 'Lavender', '레몬': 'Lemon', '패션프루트': 'Passion fruit',
    '라임': 'Lime', '민트': 'Mint', '베리': 'Berry', '오크': 'Oak', '배': 'Pear', '시나몬': 'Cinnamon', '꿀': 'Honey',
    '복숭아': 'Peach', '바닐라': 'Vanilla', '자몽': 'Grapefruit', '토닉': 'Tonic', '녹차': 'Green tea',
    '청포도': 'Green grape', '수박': 'Watermelon', '진달래 꽃잎': 'Azalea petals', '생강': 'Ginger', '유자': 'Yuja citron',
    '탄산수': 'Sparkling water', '대추': 'Jujube', '계피': 'Cassia', '무화과': 'Fig', '소금': 'Salt',
    '따뜻한 물': 'Warm water', '엘더플라워 시럽': 'Elderflower syrup', '오이': 'Cucumber', '오렌지 필': 'Orange peel',
    '비터스': 'Bitters', '각설탕': 'Sugar cube', '캄파리': 'Campari', '스위트 베르무트': 'Sweet vermouth', '오렌지': 'Orange',
    '서울': 'Seoul', '경기': 'Gyeonggi', '부산': 'Busan', '대구': 'Daegu', '인천': 'Incheon', '대전': 'Daejeon', '광주': 'Gwangju',
    '성수': 'Seongsu', '연남': 'Yeonnam', '서면': 'Seomyeon', '동성로': 'Dongseong-ro', '수원': 'Suwon', '광화문': 'Gwanghwamun',
    '제휴 바': 'Partner bar', '칵테일 공방': 'Cocktail studio', '예시': 'Example', '전체': 'All', '닫기': 'Close',
    '경포해변': 'Gyeongpo Beach', '안목해변': 'Anmok Beach', '커피거리': 'Coffee Street', '오죽헌': 'Ojukheon',
    '안목해변 커피거리': 'Anmok Beach Coffee Street', '강릉 무드 트립': 'Gangneung Mood Trip'
  };

  // 문장 그대로 바꾸는 사전
  var D = {
    // 메뉴 · 공통
    '브랜드': 'Brand', '무드': 'Moods', '키트': 'Kits', '#챌린지': '#Challenge', '🎮 게임': '🎮 Game', '✈️ 여행': '✈️ Trip',
    '스토어': 'Store', '로그인 · 가입': 'Log in · Sign up', 'FAQ': 'FAQ',
    '오늘 기분대로,': 'Pick your mood,', '칵테일 한 잔.': 'pour a cocktail.', '오늘 기분대로, 칵테일 한 잔.': 'Pick your mood, pour a cocktail.',
    '기분을 고르면 그 기분에 맞는 칵테일 키트가 와요. 레시피 카드대로 둘이 함께 만들어 보세요.': 'Pick a mood and a cocktail kit made for it arrives at your door. Make it together by following the recipe card.',
    '무드 찾기': 'Find a mood', '강릉 여행': 'Gangneung trip', '여행 영상': 'Trip video', '게임': 'Game',
    '오늘의 무드 찾기': "Find today's mood", 'MOOD TABLE 둘러보기': 'Explore MOOD TABLE', '🍸 무드 셰이커 게임하기': '🍸 Play Mood Shaker',
    '기분별 레시피 23가지': '23 recipes by mood', '같은 기분끼리, MOOD TABLE': 'Same mood, same table: MOOD TABLE', '전통주는 술까지 상자에': 'Korean traditional liquor kits include the liquor',
    '설레고 들뜨는 밤': 'Nights full of butterflies', '쉬고 싶은 밤': 'Nights to unwind', '기분 전환이 필요한 밤': 'Nights that need a reset', '생각이 깊어지는 밤': 'Thoughtful nights',
    'AI 생성 이미지 · ChatGPT': 'AI-generated image · ChatGPT', '눌러서 보고 구매하기': 'Tap to view & buy',
    '기분 고르기': 'Pick a mood', '23가지 무드': '23 moods', '키트 보기': 'See kits', '1종 / 2종 / 5종 박스': '1 / 2 / 5-mood boxes',
    '브랜드 이야기': 'Our story', '왜 기분으로 고를까': 'Why choose by mood', '같은 기분끼리 함께 만드는 모임': 'Meetups where people in the same mood make drinks together',
    '강릉 1박 2일': 'Gangneung, 2 days 1 night', '커플 여행, 밤엔 둘의 칵테일': 'A couple trip, with cocktails for two at night', '15초로 보는 강릉 무드 트립': 'The Gangneung Mood Trip in 15 seconds',
    '오늘 당신의 기분은?': "What's your mood today?",
    '만든 칵테일을 사진으로 남겨 공유해 주세요. 계절마다 새로운 무드도 찾아올게요.': 'Snap and share the cocktail you made. New moods arrive every season.',
    '#오늘의무드': '#TodaysMood', '#오늘의칵테일': '#TodaysCocktail', '#기분을마시다': '#DrinkYourMood', '#무드칵테일': '#MoodCocktail',
    '#오늘의무드 릴스 챌린지 참여하기 →': 'Join the #TodaysMood Reels challenge →', '한정 Mood 출시 소식 받기': 'Get news on limited moods', '알림 받기': 'Notify me',
    '네이버 스마트스토어': 'Naver Smart Store', 'Founder 황서진': 'Founder Hwang Seojin',
    'MOOD COCKTAIL · 문의 yellowsj1214@gmail.com · 키트 구매와 배송은 네이버 스마트스토어에서 진행돼요. · 칵테일 이미지: AI 생성 (ChatGPT)': 'MOOD COCKTAIL · Contact yellowsj1214@gmail.com · Kits are sold and shipped through Naver Smart Store. · Cocktail images: AI-generated (ChatGPT)',
    'MOOD COCKTAIL · 문의 yellowsj1214@gmail.com': 'MOOD COCKTAIL · Contact yellowsj1214@gmail.com',
    '지나친 음주는 건강에 해롭습니다.': 'Excessive drinking is harmful to your health.',
    '오늘의 무드는?': "What's your mood?", '잠시 후 자동으로 들어가요': "You'll enter automatically in a moment", '바로가기': 'Shortcuts',
    '오늘 밤 분위기로 무드 보기': "Browse moods by tonight's vibe",
    '오늘의 무드는? MOOD COCKTAIL 들어가기 (잠시 후 자동으로 들어가요)': "What's your mood? Enter MOOD COCKTAIL (opens automatically in a moment)",
    '오늘 기분을 말해 주면': 'Tell me how you feel today', '딱 맞는 무드를 골라 드릴게요': "and I'll pick the perfect mood", 'AI 무드 바텐더 열기': 'Open AI Mood Bartender',

    // 브랜드
    '칵테일 키트는 보통 “무슨 술로 만들까?”에서 시작해요. MOOD COCKTAIL은 “오늘 기분 어때?”에서 시작해요. 기분을 고르면 맛, 향, 색이 정해지고, 그 한 잔을 직접 만들어 마셔요.': 'Most cocktail kits start with “Which liquor should I use?” MOOD COCKTAIL starts with “How do you feel today?” Your mood sets the taste, aroma and color, and you make that drink yourself.',
    '이럴 때 꺼내 보세요': 'Perfect for', '여행 숙소에서 특별한 밤을 보내고 싶을 때': 'A special night at your travel stay', '집 데이트가 늘 비슷할 때': 'When date nights at home feel the same',
    '홈파티에 뭘 들고 갈지 고민될 때': "When you don't know what to bring to a house party", '술 좋아하는 사람에게 줄 선물을 찾을 때': 'A gift for someone who loves a drink',
    '키트 받기': 'Get the kit', '함께 만들기': 'Make it together', '한 잔': 'Sip', '사진 남기기': 'Take a photo',
    '칵테일의 베이스를, 우리 술로': 'Korean liquor as the cocktail base',
    '전통주 무드 키트에는 지역 양조장에서 빚은 우리 술이 함께 들어가요. 익숙한 전통주가 칵테일이 되면 어떤 맛이 나는지 직접 만들어 보세요. 위스키나 진이 어울리는 무드는 Bar Collection으로 따로 모았어요.': 'Traditional-liquor mood kits include Korean liquor brewed at local breweries. Find out how familiar traditional liquor tastes as a cocktail. Moods that suit whisky or gin are collected separately in the Bar Collection.',
    '키트에 담는 우리 술': 'Korean liquor in the kit', '전통주 무드 키트에는 레시피에 맞는 미니 전통주가 함께 들어 있어요.': 'Traditional-liquor mood kits come with a mini bottle of the liquor the recipe needs.',
    '레시피는 모두에게': 'Recipes for everyone', '무드별 레시피를 모두 공개해요. 재료를 한 번에 받고 싶다면 네이버 스마트스토어의 키트를 이용해 주세요.': 'All mood recipes are open to everyone. To get every ingredient at once, order a kit from Naver Smart Store.',
    '무드마다 다른 베이스': 'A different base for every mood', '무드의 맛과 향에 맞춰 술의 종류부터 다르게 골랐어요.': 'We chose the liquor itself to match each mood’s taste and aroma.',
    '기분과 칵테일을 하나로': 'Mood and cocktail, as one',
    '요즘 20~30대는 단순한 제품 구매보다 자신의 취향과 개성을 표현할 수 있는 상품과 새로운 경험을 선호합니다. 인스타그램, 릴스로 음식과 음료의 비주얼을 공유하는 문화에 착안해, 기분을 선택하고 그 감정에 어울리는 칵테일을 직접 만들어 즐기는 감성형 칵테일을 기획했습니다.': 'People in their 20s and 30s today prefer products and experiences that express their taste over simply buying things. Inspired by the culture of sharing food and drink on Instagram and Reels, I planned an emotional cocktail brand: choose a mood, then make and enjoy a cocktail that matches it.',
    '주류 선택, 맛과 향의 조합, 칵테일 개발과 비주얼 연출. 믹솔로지스트의 전문 분야를 하나의 상품으로 담았습니다. 앞으로는 소비자의 취향과 감정에 맞는 칵테일을 추천하고, 새로운 Mood를 계속 개발해 나갈 예정입니다.': 'Choosing liquor, pairing flavors and aromas, developing cocktails and styling them: a mixologist’s craft in a single product. Next, we plan to recommend cocktails that fit each customer’s taste and feelings, and keep creating new moods.',
    'Founder 황서진 더 알아보기 →': 'More about Founder Hwang Seojin →',

    // 무드 목록
    '무드 컬렉션': 'Mood Collection', '오늘의 기분을 고르면 어울리는 한 잔을 보여드려요. 믹솔로지스트와 함께 만든 새 무드도 이곳에 계속 더해져요.': 'Pick today’s mood and we’ll show you the drink for it. New moods made with mixologists keep arriving here.',
    '23개의 무드': '23 moods', '오늘 밤': 'Tonight', '설레는 밤': 'Butterflies', '기분 전환': 'Reset', '깊어지는 밤': 'Deep night',
    '만든 사람': 'Made by', '전통주 포함 키트': 'Kit includes liquor', '술 별도 준비': 'Liquor not included',
    '기분이 올라가는 날, 함께 잔을 부딪히기 좋은 무드': 'Moods for raising a glass together on a high day', '개의 무드': ' moods', '전체 보기 →': 'See all →', '베이스': 'Base',
    '하루를 내려놓고 천천히 마시는 부드러운 무드': 'Soft moods for slowing down after the day', '머리는 맑게, 마음은 또렷하게 만드는 무드': 'Moods that clear your head and sharpen your mind',
    '혼자 또는 둘이, 조용히 기울이는 무드': 'Quiet moods for one or two', '믹솔로지스트 콜라보 무드': 'Mixologist collab moods', '새로운 무드가 곧 더해져요.': 'New moods are coming soon.',
    '오늘 밤 분위기로 묶어 보기': "Group by tonight's vibe", '만든 사람으로 거르기': 'Filter by maker', '키트 구성으로 거르기': 'Filter by kit type',

    // 무드 자세히 보기
    '추천 술': 'Liquor', '함께 보면 좋은 무드 ·': 'You may also like ·', '이 무드 키트 스마트스토어에서 보기 →': 'See this mood kit on Smart Store →',
    '이 무드로 모이는 MOOD TABLE 보기': 'See MOOD TABLE meetups for this mood',
    '딸기, 로즈, 복분자주를 활용한 달콤하고 로맨틱한 칵테일': 'A sweet, romantic cocktail with strawberry, rose and bokbunja',
    '잔에 딸기 2개를 가볍게 으깨 넣어요': 'Lightly muddle 2 strawberries in the glass', '복분자주 45ml와 로즈 시럽 15ml를 얼음과 함께 저어요': 'Stir 45ml bokbunja and 15ml rose syrup with ice', '차갑게 거른 뒤 장미 꽃잎을 띄워요': 'Strain cold and float a rose petal',
    '패션프루트, 라임, 스파클링 막걸리를 활용한 상큼하고 활기찬 칵테일': 'A zesty, lively cocktail with passion fruit, lime and sparkling makgeolli',
    '패션프루트 반 개를 잔에 담아요': 'Scoop half a passion fruit into the glass', '라임즙 10ml와 얼음을 넣어요': 'Add 10ml lime juice and ice', '스파클링 막걸리 120ml를 천천히 부어요': 'Slowly pour 120ml sparkling makgeolli',
    '우리 사과로 빚은 스파클링 와인에 청포도와 레몬을 더해, 터지는 기포만큼 신나는 축하의 칵테일': 'Sparkling wine from Korean apples with green grape and lemon: a celebration cocktail as lively as its bubbles',
    '청포도 3알을 잔에 넣어요': 'Drop 3 green grapes in the glass', '레몬즙 5ml를 더해요': 'Add 5ml lemon juice', '차갑게 둔 사과 스파클링 와인으로 채워요': 'Top with chilled sparkling apple wine',
    '수박과 라임을 깔끔한 증류식 소주에 담아, 음악이 절로 흐르는 밤처럼 시원하고 흥이 나는 칵테일': 'Watermelon and lime in clean distilled soju: cool and fun, like a night with the music on',
    '수박을 으깨 즙 60ml를 만들어요': 'Crush watermelon into 60ml of juice', '증류식 소주 45ml, 라임즙 10ml와 얼음을 병에 넣고 흔들어요': 'Shake 45ml distilled soju, 10ml lime juice and ice in a bottle', '잔에 거르고 수박 조각을 꽂아요': 'Strain into a glass and garnish with a watermelon wedge',
    '화이트 럼에 라임과 민트를 듬뿍 넣어, 처음 만난 사람과도 금방 친해지는 짜릿하고 상쾌한 칵테일': 'White rum with plenty of lime and mint: a thrilling, refreshing drink that breaks the ice with new friends',
    '민트 잎 8장과 라임 반 개를 잔에 넣고 가볍게 눌러요': 'Gently press 8 mint leaves and half a lime in the glass', '화이트 럼 45ml와 시럽 15ml를 넣고 잘게 부순 얼음을 채워요': 'Add 45ml white rum and 15ml syrup, then fill with crushed ice', '탄산수로 채우고 민트를 올려요': 'Top with sparkling water and garnish with mint',
    '테킬라에 자몽과 라임, 잔 테두리 소금을 더해, 오늘만큼은 틀에서 벗어나고 싶은 밤의 칵테일': 'Tequila with grapefruit, lime and a salted rim: for nights when you want to break the routine',
    '잔 테두리에 라임을 바르고 소금을 묻혀요': 'Rub lime on the rim and dip it in salt', '테킬라 45ml와 라임즙 10ml를 얼음 위에 부어요': 'Pour 45ml tequila and 10ml lime juice over ice', '자몽 주스나 자몽 탄산수로 채워요': 'Top with grapefruit juice or grapefruit soda',
    '라벤더, 레몬, 약주를 활용한 은은하고 차분한 칵테일': 'A gentle, calming cocktail with lavender, lemon and yakju',
    '잔에 얼음을 가득 채워요': 'Fill a glass with ice', '약주 60ml, 라벤더 시럽 15ml, 레몬즙 10ml를 넣고 저어요': 'Stir in 60ml yakju, 15ml lavender syrup and 10ml lemon juice', '레몬 슬라이스와 라벤더로 마무리해요': 'Finish with a lemon slice and lavender',
    '배와 생강 향이 든 전주 이강주에 시나몬과 꿀을 더해, 추운 밤 담요를 덮은 듯 따뜻하고 포근한 칵테일': 'Jeonju Igangju, scented with pear and ginger, plus cinnamon and honey: warm as a blanket on a cold night',
    '이강주 45ml와 배즙 60ml를 끓기 직전까지 데워요': 'Warm 45ml Igangju and 60ml pear juice until just before boiling', '꿀 한 스푼을 녹여요': 'Stir in a spoonful of honey', '시나몬 스틱과 배 슬라이스를 올려요': 'Garnish with a cinnamon stick and a pear slice',
    '복숭아와 바닐라를 부드러운 생막걸리에 녹여, 구름처럼 몽글몽글한 질감을 살린 달콤한 칵테일': 'Peach and vanilla in smooth fresh makgeolli: a sweet cocktail with a soft, cloud-like texture',
    '복숭아 퓌레 30ml를 잔에 넣어요': 'Add 30ml peach purée to the glass', '생막걸리 120ml와 바닐라 시럽 10ml를 붓고 저어요': 'Pour in 120ml fresh makgeolli and 10ml vanilla syrup and stir', '복숭아 슬라이스로 장식해요': 'Garnish with a peach slice',
    '진달래로 빚은 면천두견주에 배를 더해, 소중한 사람과 나누기 좋은 다정하고 은은한 꽃향 칵테일': 'Azalea-brewed Myeoncheon Dugyeonju with pear: a tender, softly floral drink to share with someone dear',
    '배즙 30ml를 잔에 넣어요': 'Add 30ml pear juice to the glass', '면천두견주 60ml를 붓고 얼음과 저어요': 'Pour in 60ml Dugyeonju and stir with ice', '꽃잎을 띄워 마무리해요': 'Finish with a floating petal',
    '위스키에 꿀과 레몬, 따뜻한 물을 더해, 지친 하루를 토닥여 주는 따뜻한 위로의 한 잔': 'Whisky with honey, lemon and warm water: a comforting drink after a long day',
    '잔에 꿀 한 스푼과 레몬즙 10ml를 넣어요': 'Add a spoonful of honey and 10ml lemon juice to the glass', '위스키 45ml를 붓고 따뜻한 물 90ml를 더해요': 'Pour in 45ml whisky and add 90ml warm water', '저어서 꿀을 녹이고 레몬 슬라이스를 올려요': 'Stir to dissolve the honey and add a lemon slice',
    '레몬, 민트, 증류식 소주를 활용한 시원하고 깔끔한 칵테일': 'A cool, clean cocktail with lemon, mint and distilled soju',
    '민트 잎을 가볍게 눌러 향을 내요': 'Gently press mint leaves to release the aroma', '증류식 소주 45ml, 레몬즙 15ml, 시럽 10ml를 넣어요': 'Add 45ml distilled soju, 15ml lemon juice and 10ml syrup', '잘게 부순 얼음과 탄산수로 채워요': 'Top with crushed ice and sparkling water',
    '다섯 가지 맛을 내는 오미자 와인에 자몽과 토닉을 더해, 새콤하고 쌉쌀한 끝맛이 또렷한 칵테일': 'Five-flavor omija wine with grapefruit and tonic: tart, with a crisp bitter finish',
    '얼음을 채운 잔에 오미자 와인 60ml를 부어요': 'Pour 60ml omija wine into a glass of ice', '자몽즙 30ml를 더해요': 'Add 30ml grapefruit juice', '토닉워터로 채우고 자몽 조각을 꽂아요': 'Top with tonic water and add a grapefruit wedge',
    '배 향이 나는 문배주에 생강과 레몬을 더해, 흐트러진 생각을 모아주는 알싸하고 깔끔한 칵테일': 'Pear-scented Munbaeju with ginger and lemon: a sharp, clean drink that gathers scattered thoughts',
    '생강 한 조각을 눌러 향을 내요': 'Press a slice of ginger to release the aroma', '문배주 45ml, 레몬즙 10ml, 시럽 10ml를 큰 얼음 위에 부어요': 'Pour 45ml Munbaeju, 10ml lemon juice and 10ml syrup over a large ice cube', '레몬 껍질로 향을 입혀요': 'Express a lemon peel over the top',
    '제주 감귤 와인에 유자와 탄산을 더해, 햇살 같은 상큼함으로 기분을 환기하는 칵테일': 'Jeju tangerine wine with yuja and bubbles: sunny freshness that lifts your mood',
    '유자청 한 스푼을 잔에 넣어요': 'Add a spoonful of yuja syrup to the glass', '제주 감귤 와인 90ml와 얼음을 넣어요': 'Add 90ml Jeju tangerine wine and ice', '탄산수로 채우고 가볍게 저어요': 'Top with sparkling water and stir gently',
    '위스키에 차가운 탄산수와 레몬을 더한 하이볼, 바람 쐬듯 가볍게 여유를 되찾는 칵테일': 'A highball of whisky, cold soda and lemon: light, like stepping out for fresh air',
    '키 큰 잔에 얼음을 가득 채워요': 'Fill a tall glass with ice', '위스키 45ml를 붓고 차가운 탄산수 120ml를 천천히 더해요': 'Pour 45ml whisky and slowly add 120ml cold soda', '레몬 껍질로 향을 내고 한 번만 저어요': 'Express a lemon peel and stir just once',
    '진에 엘더플라워와 오이, 토닉을 더해, 맑고 우아한 꽃향이 퍼지는 칵테일': 'Gin with elderflower, cucumber and tonic: clear and elegant, with a floral aroma',
    '오이를 얇고 길게 잘라 잔 안쪽에 둘러요': 'Slice cucumber into long thin ribbons and line the glass', '진 45ml와 엘더플라워 시럽 15ml를 얼음 위에 부어요': 'Pour 45ml gin and 15ml elderflower syrup over ice', '토닉워터로 채우고 가볍게 저어요': 'Top with tonic water and stir gently',
    '안동소주, 베리, 오크 향을 활용한 깊고 부드러운 칵테일': 'A deep, smooth cocktail with Andong soju, berries and oak',
    '블랙베리 3알을 으깨 넣어요': 'Muddle 3 blackberries', '안동소주 45ml와 베리 시럽 15ml를 얼음과 저어요': 'Stir 45ml Andong soju and 15ml berry syrup with ice', '잔에 거르고 블랙베리 꼬치를 올려요': 'Strain into a glass and add a blackberry skewer',
    '매실주에 은은한 녹차와 꿀을 더해, 오래된 사진을 들추는 듯 잔잔하고 그리운 칵테일': 'Plum wine with gentle green tea and honey: quiet and nostalgic, like looking through old photos',
    '녹차를 진하게 우려 식혀요': 'Brew strong green tea and let it cool', '매실주 45ml, 녹차 45ml, 꿀 10ml를 얼음과 섞어요': 'Mix 45ml plum wine, 45ml green tea and 10ml honey with ice', '녹차 잎 하나를 올려요': 'Top with a green tea leaf',
    '붉은 빛의 감홍로에 대추와 계피를 더해, 혼자 천천히 음미하기 좋은 깊고 따뜻한 칵테일': 'Ruby-red Gamhongro with jujube and cassia: a deep, warm drink to savor slowly alone',
    '대추 하나를 반으로 잘라 넣어요': 'Halve a jujube and drop it in', '감홍로 45ml와 계피 시럽 10ml를 큰 얼음 위에 부어요': 'Pour 45ml Gamhongro and 10ml cassia syrup over a large ice cube', '천천히 저어 향이 퍼지게 해요': 'Stir slowly to let the aroma open up',
    '달큰한 한산소곡주에 무화과와 꿀을 더해, 달빛 아래 감성이 차오르는 부드럽고 달콤한 칵테일': 'Sweet Hansan Sogokju with fig and honey: soft and sweet, for moonlit, sentimental nights',
    '무화과 반 개를 으깨 넣어요': 'Muddle half a fig', '한산소곡주 60ml와 꿀 10ml를 얼음과 저어요': 'Stir 60ml Sogokju and 10ml honey with ice', '잔에 거르고 무화과를 올려요': 'Strain into a glass and top with fig',
    '버번 위스키에 비터스와 오렌지 향을 입힌 올드패션드, 밤이 깊어질수록 맛있는 단단한 한 잔': 'An Old Fashioned of bourbon, bitters and orange: a sturdy drink that tastes better as the night goes on',
    '각설탕 하나에 비터스 2방울을 뿌려 녹여요': 'Dissolve a sugar cube with 2 dashes of bitters', '버번 위스키 60ml와 큰 얼음 하나를 넣고 천천히 저어요': 'Add 60ml bourbon and one large ice cube and stir slowly', '오렌지 껍질을 비틀어 향을 입혀요': 'Twist an orange peel over the top',
    '진과 캄파리, 스위트 베르무트를 같은 비율로 섞은 네그로니, 씁쓸하면서도 달콤한 마음 같은 칵테일': 'A Negroni of equal parts gin, Campari and sweet vermouth: bitter and sweet, like the heart',
    '진, 캄파리, 스위트 베르무트를 30ml씩 준비해요': 'Measure 30ml each of gin, Campari and sweet vermouth', '큰 얼음 위에 붓고 20초 정도 저어요': 'Pour over a large ice cube and stir for about 20 seconds', '오렌지 슬라이스를 올려 마무리해요': 'Finish with an orange slice',

    // 키트
    '무드 키트 둘러보기': 'Explore mood kits',
    '무드에 필요한 재료를 한 번에 담은 키트예요. 전통주 무드는 미니 전통주까지 함께 담고, 위스키·진·럼 같은 바 무드는 술을 뺀 재료만 담아요. 구매는 네이버 스마트스토어에서 해요.': 'Each kit holds everything a mood needs. Traditional-liquor moods include a mini bottle; bar moods (whisky, gin, rum) include everything except the liquor. Buy on Naver Smart Store.',
    '네이버 스마트스토어 바로가기': 'Go to Naver Smart Store', '영수증 등록 시 +1,000P 적립': '+1,000P when you register your receipt', '원하는 Mood 1종으로 구성': 'Any 1 mood of your choice',
    '미니 전통주 (전통주 무드)': 'Mini traditional liquor (traditional moods)', '무드 시럽': 'Mood syrup', '가니시': 'Garnish', '레시피 카드': 'Recipe card', 'Mood 카드': 'Mood card',
    '스마트스토어에서 보기 →': 'View on Smart Store →', '영수증 등록 시 +2,000P 적립': '+2,000P when you register your receipt', '원하는 Mood 2종으로 구성': 'Any 2 moods of your choice',
    '무드 시럽 2종': '2 mood syrups', '가니시 2종': '2 garnishes', '영수증 등록 시 +5,000P 적립': '+5,000P when you register your receipt', 'The First Collection 5종 전체 구성': 'All 5 moods of The First Collection',
    '미니 전통주 5종': '5 mini traditional liquors', '무드 시럽 5종': '5 mood syrups', '가니시 5종': '5 garnishes', '레시피 카드 · Mood 카드': 'Recipe cards · Mood cards', '전용 코스터': 'Exclusive coaster', '프리미엄 패키지': 'Premium packaging',
    '※ 전통주 무드 키트에는 미니 전통주가 들어 있어요. 위스키·진·럼 같은 술은 키트에 들어 있지 않아 따로 준비해 주세요. 구매와 배송은 모두 네이버 스마트스토어에서 진행돼요.': '※ Traditional-liquor mood kits include a mini bottle. Whisky, gin and rum are not included, so please get them yourself. All purchases and shipping go through Naver Smart Store.',

    // MOOD TABLE
    '같은 기분, 같은 테이블.': 'Same mood, same table.', '같은 기분인 사람들과 한 테이블에 모여, 레시피대로 칵테일을 함께 만들어 마셔요.': 'Gather at one table with people in the same mood and make cocktails together from the recipe.',
    '▶ 시연 모드로 체험하기': '▶ Try demo mode', '＋ 모임 열기': '＋ Host a meetup', '무드 고르기': 'Pick a mood', '오늘 기분에 맞는 무드를 골라요': "Choose the mood that fits today",
    '모임 찾기': 'Find a meetup', '같은 무드 모임에 참여하거나 직접 열어요': 'Join a meetup with the same mood or host your own', '공개된 레시피대로 다 같이 한 잔': 'Everyone makes a drink from the open recipe',
    '내 상태': 'My status', '아직 회원이 아니에요': "You're not a member yet", '회원가입': 'Sign up', '지역': 'Area', '분위기': 'Vibe',
    '금요일 밤, 한 주 끝난 걸 축하해요': "Friday night: let's celebrate the end of the week", '퇴근하고 가볍게 잔 부딪히고 싶은 분들 모여요.': 'For anyone who wants a light toast after work.',
    '모임장': 'Host', '예시 호스트': 'Example host', '참여 인원': 'Members', '참여하기': 'Join', '레시피 보기': 'See recipe',
    '조용히 쉬어가는 일요일 저녁': 'A quiet Sunday evening', '잔잔한 음악과 함께 천천히 마셔요.': 'Slow drinks with soft music.',
    '음악 틀고 다 같이 흥 내는 밤': 'Music on, good vibes all night', '좋아하는 노래 한 곡씩 들고 와요.': 'Bring one favorite song each.',
    '옛날 노래 들으며 매실주 한 잔': 'Plum wine and old songs', '추억 이야기 나누는 느긋한 모임이에요.': 'A relaxed meetup for sharing memories.',
    '막걸리 칵테일 처음 만들어 봐요': 'First time making makgeolli cocktails', '처음이어도 괜찮아요. 레시피대로 같이 만들어요.': "First-timers welcome. We'll follow the recipe together.",
    '일 끝나고 머리 식히는 한 잔': 'One drink to cool down after work', '각자 하루 이야기 나누고 일찍 헤어져요.': "Share how our days went and head home early.", '모집 마감': 'Full',
    'MOOD POINT는 이렇게 써요': 'How MOOD POINT works', '쌓기': 'Earn', '키트 영수증을 등록하면 SINGLE 1,000P · DUO 2,000P · FULL BOX 5,000P': 'Register a kit receipt: SINGLE 1,000P · DUO 2,000P · FULL BOX 5,000P',
    '모임 열기': 'Host a meetup', '기본 2,000P + 1명당 500P (4명 4,000P · 8명 6,000P)': 'Base 2,000P + 500P per person (4 people 4,000P · 8 people 6,000P)',
    '쿠폰으로 바꾸기': 'Swap for coupons', '모임을 열지 않으면 1P = 1원 할인 쿠폰으로': "If you don't host, turn points into discount coupons (1P = ₩1)",
    'SAFE TABLE · 안전하게 만나는 약속': 'SAFE TABLE · Our promise to meet safely', '본인·셀피 인증을 마친 성인 회원만 참여해요': 'Only adult members verified by ID and selfie can join',
    '제휴 바·칵테일 공방 같은 공개된 장소에서만 만나요': 'We only meet in public places such as partner bars and cocktail studios', '4~8명 소규모 모임만, 1:1 만남은 없어요': 'Small groups of 4–8 only, never one-on-one',
    '술은 원하는 만큼만, 권하거나 강요하지 않아요': 'Drink only as much as you want; no one pushes', '불편한 행동은 모임 중에도 바로 신고할 수 있어요': 'You can report uncomfortable behavior right away, even during the meetup',
    '연락처는 서로 원할 때만 주고받아요': 'Contact details are shared only if both want to',
    '지역으로 거르기': 'Filter by area', '오늘 밤 분위기로 거르기': "Filter by tonight's vibe", '시연 회원': 'Demo member', '시연 모드': 'Demo mode',
    '· 가입·인증 없이 둘러보는 중이에요. MOOD POINT': "· You're browsing without signing up. Use MOOD POINT", '로 모임 참여와 모임 열기를 해 볼 수 있어요.': ' to try joining and hosting meetups.',
    '시연 끝내기': 'End demo', 'MOOD POINT 8,000P · 모임을 열 수 있어요': 'MOOD POINT 8,000P · You can host a meetup', '시연 모드예요. 모임에 참여하거나 직접 열어 보세요': "You're in demo mode. Try joining or hosting a meetup",
    '참여 확정': 'Confirmed', '참여 취소하기': 'Cancel', 'MOOD TABLE 모임 열기': 'Host a MOOD TABLE meetup', '예시로 채우기': 'Fill with example',
    '모임 이름': 'Meetup name', '인원': 'Group size', '장소 (공개된 제휴 바·공방)': 'Place (public partner bar or studio)', '일시': 'Date & time', '한 줄 소개': 'One-line intro',
    '모임은 공개된 장소에서 4~8명으로만 열 수 있어요.': 'Meetups can only be held in public places with 4–8 people.', '필요한 포인트': 'Points needed', '취소': 'Cancel',
    '예: 퇴근하고 FRESH 한 잔': 'e.g. A FRESH drink after work', '예: 성수 · 제휴 바': 'e.g. Seongsu · Partner bar', '예: 12월 11일 (금) 20:00': 'e.g. Dec 11 (Fri) 20:00',
    '어떤 분위기의 모임인지 적어 주세요': 'Describe the vibe of your meetup', '시연 모드를 끝냈어요': 'Demo mode ended', '모임을 열었어요': 'Meetup created',

    // 챌린지 · 릴스
    '#오늘의무드 챌린지': '#TodaysMood Challenge',
    '오늘의 기분을 한 잔으로 바꾸는 15초. 같은 틀로 찍어 올리면 누구나 참여할 수 있어요. 참여하면 MOOD POINT를, 베스트로 뽑히면 더 큰 포인트와 공식 계정 소개를 드려요.': '15 seconds to turn today’s mood into a drink. Anyone can join by filming in the same format. Join to earn MOOD POINT; best picks get bigger points and a feature on our official account.',
    '내 릴스 제출하기': 'Submit my Reel', '릴스 제출하기 · +500P': 'Submit a Reel · +500P', '15초 촬영 순서': 'The 15-second shot list', '0~3초': '0–3 sec', '3~9초': '3–9 sec', '9~12초': '9–12 sec', '12~15초': '12–15 sec',
    '"오늘 내 기분은 ___" 자막과 함께 지금 표정 그대로': 'Your face as it is now, with the caption "My mood today is ___"',
    '키트 재료를 잔에 붓는 장면. 얼음 소리, 탄산 소리는 그대로 살려 주세요': 'Pour the kit ingredients into the glass. Keep the sound of ice and fizz',
    '잔을 들어 화면을 가렸다가 내리면 표정과 조명이 바뀌는 전환 컷': 'Raise the glass to cover the camera, lower it, and your face and lighting change',
    '"오늘의 무드: CHILL"처럼 무드 이름 자막으로 마무리': 'End with the mood name as a caption, like "Today\'s mood: CHILL"',
    '@moodcocktail_kr 태그': 'Tag @moodcocktail_kr', '참여 보상': 'Rewards', '릴스 1개 +500P': '+500P per Reel',
    '릴스 링크를 제출하고 확인되면 MOOD POINT가 쌓여요. 한 주에 최대 2개까지 적립돼요.': 'Submit your Reel link and earn MOOD POINT once it’s confirmed. Up to 2 per week.',
    '이번 주 베스트': 'Best of the week', '+5,000P · 공식 계정 소개': '+5,000P · Featured on our account',
    '매주 월요일 베스트 무드 릴스를 뽑아 이 페이지와 @moodcocktail_kr에 소개해요.': 'Every Monday we pick the best mood Reels and feature them here and on @moodcocktail_kr.',
    '베스트 리뷰': 'Best reviews', '키트와 MOOD TABLE 후기 중 좋은 리뷰도 함께 소개하고 포인트를 드려요.': 'We also feature great kit and MOOD TABLE reviews and give points.',
    '무드 릴스': 'Mood Reels', '칵테일 소개': 'Meet the cocktails', '오늘 기분엔 어떤 칵테일? 무드별 칵테일을 만나 보세요.': 'Which cocktail fits today? Meet the cocktails by mood.',
    '무드 23가지 보러 가기 →': 'See all 23 moods →', '만드는 법': 'How to make', 'CHEERS 축하 칵테일, 레시피 카드대로 3단계면 끝.': 'CHEERS, the celebration cocktail: 3 steps on the recipe card.',
    'CHEERS 레시피 보기 →': 'See CHEERS recipe →', '같은 기분인 사람들과 한 테이블에서 함께 한 잔.': 'A drink together at one table with people in the same mood.', 'MOOD TABLE 둘러보기 →': 'Explore MOOD TABLE →',
    '이번 주 베스트 리뷰': "This week's best reviews", '키트 후기': 'Kit review',
    '키트를 써 본 고객의 실제 후기가 여기에 들어가요. 어떤 기분일 때 마셨는지, 맛은 어땠는지 같은 이야기를 소개해요.': 'Real reviews from customers who tried a kit will go here: what mood they were in and how it tasted.',
    '@리뷰_자리': '@review_spot', 'MOOD TABLE 후기': 'MOOD TABLE review',
    'MOOD TABLE 모임에 참여한 회원의 후기가 들어갈 자리예요. 모임 분위기와 만난 사람들 이야기를 담아요.': 'Reviews from members who joined a MOOD TABLE meetup will go here: the vibe and the people they met.',
    '혼자, 가족과, 연인과 마신 다양한 상황의 후기를 골라 소개해요.': 'We pick reviews from all kinds of moments: alone, with family, with a partner.',
    '내 릴스 제출하고 500P 받기': 'Submit my Reel and get 500P', '#오늘의무드 태그를 달고 올린 릴스 링크를 붙여 넣어 주세요. 확인되면 포인트가 쌓이고, 베스트 후보에 올라가요.': 'Paste the link to your Reel tagged #TodaysMood. Once confirmed you earn points and become a best-pick candidate.',
    '릴스 링크': 'Reel link', '릴스 속 무드': 'Mood in the Reel', '베스트로 뽑히면 이 페이지와 공식 계정에 릴스를 소개하는 데 동의해요.': 'I agree that my Reel may be featured on this page and our account if picked.',
    '회원가입하고 제출하기': 'Sign up and submit', '칵테일 소개 숏츠 영상': 'Cocktail intro short', '만드는 법 숏츠 영상': 'How-to short', 'MOOD TABLE 숏츠 영상': 'MOOD TABLE short',

    // FAQ
    '자주 묻는 질문': 'FAQ', 'MOOD POINT는 어떻게 쌓고 쓰나요?': 'How do I earn and use MOOD POINT?',
    '스마트스토어에서 산 키트 영수증을 등록하면 SINGLE 1,000P, DUO 2,000P, FULL BOX 5,000P가 쌓여요. 모임 참여는 1번에 500P이고(취소하면 돌려받아요), 기본 2,000P에 참여 인원 1명당 500P를 더한 포인트로 MOOD TABLE 모임을 열 수 있고(4명 모임 4,000P), 모임을 열지 않는다면 1P = 1원으로 다음 구매 할인 쿠폰으로 바꿀 수 있어요. 안 쓴 포인트는 계속 남아 있어요.': 'Register the receipt for a kit bought on Smart Store to earn SINGLE 1,000P, DUO 2,000P or FULL BOX 5,000P. Joining a meetup costs 500P (refunded if you cancel). You can host a MOOD TABLE meetup with a base 2,000P plus 500P per person (4,000P for 4 people), or swap points for a discount coupon on your next order (1P = ₩1). Unused points never expire.',
    '키트는 어디서 사나요?': 'Where can I buy a kit?', '키트는 네이버 스마트스토어에서만 판매해요. 이 사이트에서는 무드와 레시피를 둘러보고, 마음에 드는 키트가 있으면 스토어 버튼으로 이동하면 돼요.': 'Kits are sold only on Naver Smart Store. Browse moods and recipes here, then tap the Store button when you find a kit you like.',
    '키트에 술도 들어 있나요?': 'Does the kit include liquor?',
    "전통주 무드 키트에는 미니 전통주가 함께 들어 있어요. 위스키, 진, 럼처럼 전통주가 아닌 술을 쓰는 바 무드는 온라인으로 함께 팔 수 없어서, 술을 뺀 재료만 담고 술은 따로 준비해요. 무드 카드에 '전통주 포함 키트' 또는 '술 별도 준비'로 표시해 뒀어요.": "Traditional-liquor mood kits come with a mini bottle. Bar moods that use whisky, gin or rum can't be sold with liquor online, so they include everything except the liquor. Each mood card is marked 'Kit includes liquor' or 'Liquor not included'.",
    '칵테일을 처음 만들어 봐도 괜찮을까요?': 'Is it OK if I’ve never made a cocktail?', '네. 키트마다 순서대로 따라 하면 되는 레시피 카드가 들어 있어요. 따로 도구가 없어도 집에 있는 잔과 얼음으로 만들 수 있어요.': 'Yes. Every kit has a step-by-step recipe card. No special tools needed: a glass and ice at home will do.',
    'MOOD TABLE은 어떻게 참여하나요?': 'How do I join MOOD TABLE?', 'MOOD TABLE 화면에서 지역과 무드로 모임을 찾고 참여 신청을 하면 돼요. 원하는 모임이 없으면 직접 모임을 열 수도 있어요.': 'Find a meetup by area and mood on the MOOD TABLE page and request to join. If none suits you, host your own.',
    '남은 술은 어떻게 보관하나요?': 'How should I store leftover liquor?', '막걸리와 약주는 냉장 보관하고 개봉 후에는 빨리 드세요. 증류주는 뚜껑을 닫아 서늘한 곳에 두면 돼요.': 'Keep makgeolli and yakju refrigerated and finish them soon after opening. Close distilled spirits tightly and keep them somewhere cool.',

    // 회원가입 · AI
    '1 / 6 · 휴대폰 본인인증': '1 / 6 · Phone verification', 'MOOD TABLE 회원가입': 'MOOD TABLE sign-up', '휴대폰 본인인증': 'Phone verification',
    '안전한 만남을 위해 모든 회원은 실명으로 인증해요. 이름과 연락처는 다른 회원에게 보이지 않아요.': 'For safe meetups, every member verifies with their real name. Your name and contact details are never shown to other members.',
    '통신사': 'Carrier', '알뜰폰': 'MVNO', '이름 (실명)': 'Name (legal name)', '주민등록번호 앞 7자리': 'First 7 digits of resident registration number', '휴대폰 번호': 'Phone number',
    '인증번호 받기': 'Get code', '다음': 'Next', '생년월일 6자리': 'Date of birth (6 digits)', '주민등록번호 뒷자리 첫 숫자': 'First digit of the back part', '이름(실명)을 적어 주세요.': 'Please enter your legal name.',
    '무드 바텐더': 'Mood Bartender', '무드 추천 · 사이트 안내 · AI': 'Mood picks · Site guide · AI',
    '안녕하세요, 무드 바텐더예요. 오늘 기분은 어때요? 누구랑 마실 건지도 골라 주면 딱 맞는 무드를 추천해 드릴게요. "여행 영상 보여줘", "키트 가격 알려줘"처럼 사이트에서 찾고 싶은 것도 물어보세요.': 'Hi, I’m the Mood Bartender. How are you feeling today? Tell me who you’re drinking with and I’ll recommend the right mood. You can also ask me to find things on the site, like "show me the trip video" or "how much are the kits?"',
    '혼자': 'Alone', '연인과': 'With a partner', '친구·가족과': 'With friends or family', '새로운 사람들과': 'With new people', '오늘의 기분': "Today's mood", '추천받기': 'Get a pick',
    'AI 무드 바텐더': 'AI Mood Bartender', '누구와 마시나요': 'Who are you drinking with?', '예: 일이 많아서 지쳤어요. 조용히 쉬고 싶어요': "e.g. I'm worn out from work and want some quiet",

    // 강릉 여행 (tour.html)
    '← 홈으로': '← Home', 'MOOD TRIP · 커플 1박 2일 여행상품': 'MOOD TRIP · 2-day couple travel package', '1박 2일': '2 days, 1 night',
    '낮에는 둘이서 강릉 바다를 걷고, 밤에는 숙소에서 그날의 무드를 담은 칵테일을 함께 만드는 커플 여행.': 'A couple trip: walk the Gangneung coast by day, and make a cocktail that captures the day’s mood at your stay by night.',
    '커플 대상': 'For couples', '2인 기준': 'Price for 2', 'MOOD DUO 키트 포함': 'MOOD DUO kit included', '상품 구성': "What's included",
    '숙박 1박': '1-night stay', '2인 1실': 'One room for two', 'MOOD DUO 키트': 'MOOD DUO kit', '무드 2종': '2 moods', '무드 코스 안내지': 'Mood route guide', '장소별 어울리는 무드': 'A matching mood for each place',
    '조식': 'Breakfast', '2일차 아침': 'Day 2 morning', '상품 구성은 예시예요. 실제로 판매 중인 여행상품이 아니에요.': 'This package is an example. It is not a travel product on sale.',
    '추천 장소 3곳': '3 recommended spots', '강릉을 대표하는 넓은 백사장 해변. 둘이 나란히 바다를 따라 걷기 좋아요.': "Gangneung's signature wide sandy beach, perfect for a walk side by side along the sea.",
    '바다를 따라 카페가 줄지어 있는 거리. 창가에 앉아 바다를 보며 쉬기 좋아요.': 'A street lined with cafés along the sea. Great for relaxing by a window with an ocean view.',
    '신사임당과 율곡 이이가 태어난 곳으로 알려진 옛집. 조용히 산책하기 좋아요.': 'A historic house known as the birthplace of Shin Saimdang and Yulgok Yi I. Lovely for a quiet stroll.',
    '운영 시간과 입장료는 방문 전에 강릉시 안내에서 확인해 주세요.': 'Check opening hours and admission with Gangneung City before visiting.',
    '여행의 밤, 둘의 무드 칵테일': 'Trip night: mood cocktails for two', '재료': 'Ingredients', '추천 시간': 'Best time',
    '딸기 · 로즈 · 복분자주': 'Strawberry · Rose · Bokbunja', '1일차 밤, 바다 산책 후': 'Day 1 night, after a walk by the sea', '무화과 · 꿀 · 한산소곡주': 'Fig · Honey · Hansan Sogokju', '1일차 늦은 밤, 하루를 돌아보며': 'Day 1 late night, looking back on the day',
    '원하는 Mood 2종으로 구성 · 미니 전통주, 무드 시럽 2종, 가니시 2종, 레시피 카드': 'Any 2 moods · mini traditional liquor, 2 mood syrups, 2 garnishes, recipe card',
    '홈페이지 가격': 'Website price', '무드와 키트 정보는 MOOD COCKTAIL 홈페이지 내용 그대로예요. 다른 무드 2종으로 바꿔 구성할 수도 있어요.': 'Mood and kit details match the MOOD COCKTAIL website. You can swap in any other 2 moods.',
    '1박 2일 일정표': '2-day itinerary', '1일차': 'Day 1', '바다와 설렘': 'Sea and butterflies', '강릉 도착 · 점심': 'Arrive in Gangneung · Lunch', '강릉역 근처에서 점심': 'Lunch near Gangneung Station',
    '바다 보이는 카페에서 쉬기': 'Relax at a café with a sea view', '경포해변 산책': 'Walk on Gyeongpo Beach', '해 질 무렵 백사장 걷기': 'Walk the sand at sunset', '숙소 체크인 · 저녁': 'Check in · Dinner', '짐 풀고 저녁 식사': 'Unpack and have dinner',
    '🍸 무드 칵테일 타임': '🍸 Mood cocktail time', 'LOVE · MOONLIGHT 두 잔을 함께 만들기': 'Make LOVE and MOONLIGHT together', '2일차': 'Day 2', '느긋하고 다정하게': 'Slow and tender',
    '숙소에서 아침': 'Breakfast at the stay', '체크아웃': 'Check out', '짐 정리': 'Pack up', '오죽헌 산책': 'Stroll at Ojukheon', '옛집 둘러보며 천천히 걷기': 'Wander slowly around the old house',
    '점심': 'Lunch', '강릉에서 마지막 식사': 'Last meal in Gangneung', '여행 끝': 'Trip ends', '오늘의 무드 사진 남기기 #오늘의무드': "Post today's mood photo #TodaysMood",
    '시간은 예시예요. 교통편과 가게 영업시간은 방문 전에 꼭 확인해 주세요.': 'Times are examples. Always check transport and opening hours before you go.',
    '예상 비용 (2인)': 'Estimated cost (2 people)', '항목': 'Item', '금액': 'Amount', '왕복 교통 (서울 ↔ 강릉)': 'Round trip (Seoul ↔ Gangneung)', '숙박 1박 (조식 포함)': '1-night stay (breakfast included)',
    '식사 3끼': '3 meals', '카페 · 간식': 'Café · Snacks', '강릉 시내 교통': 'Local transport', '합계': 'Total',
    '키트 가격(36,900원)만 홈페이지에 나온 가격이고, 나머지는 모두 실제 가격이 아닌 예시예요.': 'Only the kit price (₩36,900) comes from the website; every other amount is an example, not a real price.',
    '둘만의 무드 여행이 궁금하다면': 'Curious about a mood trip for two?', '일정, 무드 구성, 키트 등 무엇이든 편하게 물어봐 주세요.': 'Ask us anything about the itinerary, moods or kits.',
    '문의하기': 'Contact us', '홈으로 돌아가기': 'Back to home',

    // 홍보 영상 (promo.html)
    '커플 1박 2일 · 장소마다 그날의 무드': 'A 2-day couple trip · a mood for every place', '밤엔 숙소에서,': 'At night, at your stay,', '둘이 만드는 한 잔': 'a drink made by two',
    '2인 예상 비용': 'Estimated cost for 2', '무드 키트 36,900원 포함': 'Includes ₩36,900 mood kit', '찍으면 바로 열려요': 'Scan to open',
    '19세 미만 음주 금지 · 지나친 음주는 건강에 해롭습니다': 'No drinking under 19 · Excessive drinking is harmful to your health', '↻ 다시보기': '↻ Replay',
    '강릉 사진: Wikimedia Commons ·': 'Gangneung photos: Wikimedia Commons ·', '· 크기 조절해 사용 · 칵테일 이미지: AI 생성 (ChatGPT)': '· resized · Cocktail images: AI-generated (ChatGPT)',
    '강릉 바다 위 다리와 해변': 'A footbridge over the sea and beach in Gangneung', '경포해변 모래사장의 나무 그네': 'A wooden swing on the sand at Gyeongpo Beach', '안목해변 ANMOK 조형물': 'The ANMOK sign at Anmok Beach', '오죽헌 한옥과 담장': 'Hanok and stone wall at Ojukheon',

    // 게임 (game/index.html)
    '점수': 'Score', '남은 시간': 'Time left', '콤보': 'Combo', '이 재료만 잡으세요!': 'Catch only these ingredients!', '🍸 잔에서 재료가 튀어나와요': '🍸 Ingredients pop out of the glasses',
    '내 무드 레시피 재료': 'Your mood’s recipe ingredients', '를 터치하면': ': tap them for', '다른 재료를 넣으면': 'Wrong ingredient:', '(0점 아래로는 안 내려가요) · 시간은': '(never below 0) · Time:',
    '30초': '30 sec', '연속 3번': '3 in a row', '맞히면 그다음부터': 'and after that', '씩': 'each', '빈 잔이나 다른 재료를 누르면 콤보가 끊겨요': 'Tapping an empty glass or a wrong ingredient breaks your combo',
    '🎟️ 가상 쿠폰:': '🎟️ Virtual coupons:', '1,000원 ·': '₩1,000 ·', '2,000원 ·': '₩2,000 ·', 'LOVE 만들기 시작': 'Start making LOVE', '🎲 랜덤 무드': '🎲 Random mood', '🏅 순위표': '🏅 Leaderboard',
    '게임 속 칵테일 정보는 MOOD COCKTAIL 무드 컬렉션 기준이에요.': 'Cocktail info in the game follows the MOOD COCKTAIL collection.', '소리 끄기': 'Sound off', '소리 켜기': 'Sound on',
    '최고 기록': 'Best', '🎉 신기록!': '🎉 New record!', '🔥 콤보 ×2': '🔥 Combo ×2', '콤보 끊김': 'Combo broken', '🏆 마스터 바텐더의 한 잔': "🏆 A master bartender's drink",
    '✨ 잔이 가득 찼어요!': '✨ Your glass is full!', '🍸 딱 좋은 한 잔': '🍸 Just right', '💧 조금 연한 한 잔': '💧 A bit weak', '🧊 얼음만 남았어요…': '🧊 Only ice left…', '🎉 이 무드 최고 기록!': '🎉 Best for this mood!',
    '오늘의 무드 칵테일': "Today's mood cocktail", '이상이면': 'or more gets a', '앞으로': 'Only', '남았어요': 'to go', '다시 하기': 'Play again', '다른 무드': 'Other mood', '🍸 홈페이지': '🍸 Website',
    '가상 할인 쿠폰': 'Virtual discount coupon', '이 쿠폰으로': 'With this coupon', '에 구매할 수 있어요': 'is your price', '쿠폰 코드 복사': 'Copy coupon code', '더 모으면': 'more for',
    '에 구매!': 'price!', '🏆 최고 등급 쿠폰이에요!': '🏆 Top-tier coupon!', '복사했어요 ✓': 'Copied ✓', '코드를 길게 눌러 복사하세요': 'Long-press the code to copy',
    '한 모금 쿠폰': 'Sip coupon', '셰이커 쿠폰': 'Shaker coupon', '마스터 바텐더 쿠폰': 'Master Bartender coupon', 'MOOD SINGLE 키트': 'MOOD SINGLE kit',
    '별명은 2~10자로 적어 주세요.': 'Nickname must be 2–10 characters.', '전화번호·이메일·링크는 넣을 수 없어요.': "Phone numbers, emails and links aren't allowed.", '< > 기호는 쓸 수 없어요.': "< and > aren't allowed.",
    '모두의 순위표': 'Global leaderboard', '이 휴대폰 순위표': 'This phone’s leaderboard', '별명 (2~10자)': 'Nickname (2–10 chars)', '등록됨': 'Saved', '등록': 'Save',
    '이번 기록은 이미 등록했어요.': 'This score is already saved.', '모든 참가자가 함께 보는 순위표예요.': 'A leaderboard everyone can see.', '이 휴대폰의 순위표에 저장돼요.': 'Saved to this phone’s leaderboard.', '등록 중…': 'Saving…',
    '등록하지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.': "Couldn't save. Check your connection and try again.", '순위표': 'Leaderboard', '이 휴대폰에서 등록한 기록이에요': 'Scores saved on this phone',
    '아직 기록이 없어요. 첫 번째 주인공이 되어 보세요!': 'No scores yet. Be the first!', '순위표를 불러오지 못했어요.': "Couldn't load the leaderboard.", '잠시 뒤 다시 열어 주세요.': 'Please try again shortly.',
    '불러오는 중…': 'Loading…', '🏅 순위표에 올리기': '🏅 Add to leaderboard', '· 실명 대신 별명만 적어 주세요': '· Use a nickname, not your real name', '📱 이 휴대폰 최고 기록': '📱 Best on this phone',
    '참여하기 · 500P': 'Join · 500P',
    '남성만 참여 가능': 'Men only',
    '여성만 참여 가능': 'Women only',
    '남성만': 'Men only',
    '여성만': 'Women only',
    '누구나': 'Anyone',
    '참여자 프로필 보기 →': 'See member profiles →',
    '참여자 프로필': 'Member profiles',
    '시연 성별': 'Demo gender',
    '여성': 'Female',
    '남성': 'Male',
    '참여 조건': 'Who can join',
    '모임장도 조건에 맞아야 열 수 있어요.': 'The host must also meet this condition.',
    '모임 참여': 'Join a meetup',
    '모임 1번 참여에 500P · 취소하면 돌려받아요': '500P per meetup · refunded if you cancel',
    '좋아하는 무드 ·': 'Favorite mood ·',
    '예시 회원 프로필이에요. 실제 회원은 가입할 때 올린 프로필 사진이 보여요.': 'These are example profiles. Real members show the profile photo they uploaded when signing up.',
    '프로필은 본인·셀피 인증을 마친 회원끼리만 볼 수 있어요. 이름과 연락처는 보이지 않아요.': 'Profiles are visible only to members verified by ID and selfie. Names and contact details stay hidden.',
    '참여를 취소했어요 · 500P를 돌려드렸어요': 'Cancelled · 500P refunded',
    '남성만 참여할 수 있는 모임이에요': 'This meetup is for men only',
    '여성만 참여할 수 있는 모임이에요': 'This meetup is for women only',
    '참여하려면 500P가 필요해요. 키트 영수증을 등록해 포인트를 모아 주세요': 'You need 500P to join. Register a kit receipt to earn points',
    '참여를 취소했어요': 'Cancelled',
    '모임 참여는 1번에 500P이고(취소하면 돌려받아요), 기본 2,000P에 참여 인원 1명당 500P를 더한 포인트로 MOOD TABLE 모임을 열 수 있고(4명 모임 4,000P), 모임을 열지 않는다면 1P = 1원으로 다음 구매 할인 쿠폰으로 바꿀 수 있어요. 안 쓴 포인트는 계속 남아 있어요.': 'Register the receipt for a kit bought on Smart Store to earn SINGLE 1,000P, DUO 2,000P or FULL BOX 5,000P. Joining a meetup costs 500P (refunded if you cancel). You can host a MOOD TABLE meetup with a base 2,000P plus 500P per person (4,000P for 4 people), or swap points for a discount coupon on your next order (1P = ₩1). Unused points never expire.',
    '시연 회원 (나)': 'Demo member (me)',
    '성수불꽃': 'SeongsuSpark',
    '금요일러': 'FridayFan',
    '하이볼소녀': 'HighballGirl',
    '퇴근요정': 'OffWorkFairy',
    '연남산책': 'YeonnamWalker',
    '라벤더향': 'LavenderScent',
    '느린하루': 'SlowDay',
    '서면DJ': 'SeomyeonDJ',
    '흥부자': 'VibeKing',
    '노래방왕': 'KaraokeKing',
    '수박바': 'MelonBar',
    '리듬타는곰': 'GroovyBear',
    '부산갈매기': 'BusanGull',
    '카세트': 'Cassette',
    '라디오키드': 'RadioKid',
    '막걸리초보': 'MakgeolliNewbie',
    '복숭아덕후': 'PeachLover',
    '몽글구름': 'FluffyCloud',
    '수원새내기': 'SuwonNewbie',
    '바닐라라떼': 'VanillaLatte',
    '광화문직장인': 'GwanghwamunWorker',
    '야근탈출': 'NoOvertime',
    '집중모드': 'FocusMode',
    '일찍퇴근': 'EarlyLeaver',
    '금요일엔 무조건 CHEERS!': 'Fridays mean CHEERS!',
    '한 주 버틴 나에게 건배': 'A toast to surviving the week',
    '하이볼 좋아해요': 'I love highballs',
    '칼퇴하고 바로 가요': 'Heading straight there after work',
    '조용한 대화 좋아해요': 'I like quiet conversations',
    '차분하게 한 잔': 'One calm drink',
    '음악 들으며 쉬고 싶어요': 'Want to unwind with music',
    '노래 선곡 맡겨 주세요': 'Leave the playlist to me',
    '처음 봐도 금방 친해져요': 'I make friends fast',
    '신나는 노래 준비했어요': 'I brought upbeat songs',
    'GROOVE 처음 마셔 봐요': 'First time trying GROOVE',
    '춤은 못 춰도 흥은 있어요': 'Can\'t dance, but I\'ve got the vibe',
    '부산 토박이예요': 'I\'m a Busan local',
    '옛날 노래 좋아해요': 'I love old songs',
    '90년대 노래 추천해요': 'I’ll recommend 90s songs',
    '칵테일 처음 만들어 봐요': 'My first time making cocktails',
    '복숭아 들어가면 다 좋아요': 'Anything with peach is good',
    '편하게 이야기해요': 'Let\'s chat casually',
    '수원 사는 친구 찾아요': 'Looking for friends in Suwon',
    '달달한 거 좋아해요': 'I like sweet drinks',
    '일 끝나고 딱 한 잔': 'Just one drink after work',
    '오늘은 야근 없어요': 'No overtime tonight',
    '일찍 들어가요': 'I\'ll head home early',
    '가볍게 마시고 헤어져요': 'A light drink, then home',
    '리뷰': 'Reviews',
    '키트와 MOOD TABLE을 써 본 이야기를 남겨 주세요.': 'Tell us how the kit or MOOD TABLE went.',
    '종류': 'Type',
    '키트 후기': 'Kit review',
    'MOOD TABLE 후기': 'MOOD TABLE review',
    '닉네임': 'Nickname',
    '2~10자': '2–10 characters',
    '별점': 'Rating',
    '어떤 기분일 때 마셨는지, 맛은 어땠는지 적어 주세요 (10자 이상)': 'What mood were you in, and how did it taste? (10+ characters)',
    '서버 연결 전이라 리뷰는 이 기기에만 저장돼요.': 'No server yet, so reviews are saved only on this device.',
    '리뷰 남기기': 'Post review',
    '아직 리뷰가 없어요. 첫 리뷰를 남겨 주세요.': 'No reviews yet. Be the first to write one.',
    '삭제': 'Delete',
    '닉네임은 2~10자로 적어 주세요. 전화번호·이메일·링크는 넣을 수 없어요.': 'Nickname must be 2–10 characters, with no phone numbers, emails or links.',
    '리뷰를 10자 이상 적어 주세요.': 'Please write at least 10 characters.',
    '리뷰를 남겼어요. 고마워요!': 'Review posted. Thank you!',
    '직접 질문하기': 'Ask a question',
    '찾는 답이 없으면 질문을 남겨 주세요.': 'Can\'t find your answer? Leave a question.',
    '분류': 'Category',
    '키트·구매': 'Kits · Orders',
    '배송': 'Shipping',
    '기타': 'Other',
    '질문': 'Question',
    '궁금한 점을 적어 주세요 (5자 이상)': 'What would you like to know? (5+ characters)',
    '서버 연결 전이라 질문은 이 기기에만 저장돼요. 답변을 받으려면 \'이메일로 보내기\'를 눌러 주세요.': 'No server yet, so questions are saved only on this device. To get an answer, tap \'Send by email\'.',
    '질문 남기기': 'Post question',
    '내가 남긴 질문': 'My questions',
    '답변 기다리는 중': 'Awaiting answer',
    '이메일로 보내기': 'Send by email',
    '질문을 5자 이상 적어 주세요.': 'Please write at least 5 characters.',
    '질문을 남겼어요. 답변을 받으려면 이메일로도 보내 주세요': 'Question posted. Send it by email too to get an answer',
    '🍓 딸기': '🍓 Strawberry', '🌹 로즈': '🌹 Rose', '🍷 복분자주': '🍷 Bokbunja', '쨍': 'Clink'
  };

  var DAYS = { '월': 'Mon', '화': 'Tue', '수': 'Wed', '목': 'Thu', '금': 'Fri', '토': 'Sat', '일': 'Sun' };
  var MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function w(k) { return W[k] || D[k] || null; }
  function date(m, d, day, time) { return MON[+m] + ' ' + d + ' (' + (DAYS[day] || day) + ')' + (time ? ' ' + time : ''); }

  // 낱말이 섞인 문장 (이름 · 기분, 날짜, 가격 등)
  var R = [
    [/^([A-Z]+) (.+) 칵테일 보고 구매하기$/, function (m) { return w(m[2]) && m[1] + ' ' + w(m[2]) + ' cocktail · view & buy'; }],
    [/^([A-Z]+) (.+) 자세히 보기$/, function (m) { return w(m[2]) && 'See ' + m[1] + ' ' + w(m[2]) + ' details'; }],
    [/^([A-Z]+) 자세히 보기$/, function (m) { return m[1] + ' details'; }],
    [/^([A-Z]+) 칵테일 \((.+) 베이스\)$/, function (m) { return w(m[2]) && m[1] + ' cocktail (' + w(m[2]) + ' base)'; }],
    [/^([A-Z]+) (.+) 칵테일$/, function (m) { return w(m[2]) && m[1] + ' ' + w(m[2]) + ' cocktail'; }],
    [/^([A-Z]+) 만들기 시작$/, function (m) { return 'Start making ' + m[1]; }],
    [/^어울리는 무드 · ([A-Z]+) (.+)$/, function (m) { return w(m[2]) && 'Mood match · ' + m[1] + ' ' + w(m[2]); }],
    [/^미니 (.+)까지 키트에 함께 들어 있어요\.$/, function (m) { return w(m[1]) && 'A mini bottle of ' + w(m[1]) + ' is included in the kit.'; }],
    [/^(.+)는 키트에 들어 있지 않아요\. 가까운 곳에서 따로 준비해 주세요\.$/, function (m) { return w(m[1]) && w(m[1]) + ' is not included in the kit. Please pick it up nearby.'; }],
    [/^남 (\d+) · 여 (\d+)$/, function (m) { return 'M ' + m[1] + ' · F ' + m[2]; }],
    [/^남 (\d+) · 여 (\d+) · (누구나|남성만|여성만) 참여$/, function (m) { return 'M ' + m[1] + ' · F ' + m[2] + ' · ' + ({ '누구나': 'Anyone can join', '남성만': 'Men only', '여성만': 'Women only' })[m[3]]; }],
    [/^(남성|여성) · (\d+)대( 초반| 중반| 후반)?$/, function (m) { return (m[1] === '남성' ? 'Male' : 'Female') + ' · ' + ({ ' 초반': 'early ', ' 중반': 'mid ', ' 후반': 'late ' }[m[3]] || '') + m[2] + 's'; }],
    [/^MOOD POINT ([\d,]+)P · 모임을 열 수 있어요$/, function (m) { return 'MOOD POINT ' + m[1] + 'P · You can host a meetup'; }],
    [/^(.+) \(나\)$/, function (m) { return (w(m[1]) || m[1]) + ' (me)'; }],
    [/^별 (\d)개$/, function (m) { return m[1] + ' star' + (m[1] === '1' ? '' : 's'); }],
    [/^별점 (\d)점$/, function (m) { return 'Rated ' + m[1] + ' of 5'; }],
    [/^약 ([\d,]+)원$/, function (m) { return 'approx. ₩' + m[1]; }],
    [/^([\d,]+)원$/, function (m) { return '₩' + m[1]; }],
    [/^(\d+)점$/, function (m) { return m[1] + ' pts'; }],
    [/^(\d+) \/ (\d+)명$/, function (m) { return m[1] + ' / ' + m[2] + ' people'; }],
    [/^(\d+)명 · ([\d,]+)P$/, function (m) { return m[1] + ' people · ' + m[2] + 'P'; }],
    [/^(\d+)명$/, function (m) { return m[1] + ' people'; }],
    [/^기본 2,000P \+ (\d+)명 × 500P$/, function (m) { return 'Base 2,000P + ' + m[1] + ' people × 500P'; }],
    [/^내 포인트 ([\d,]+)P$/, function (m) { return 'My points ' + m[1] + 'P'; }],
    [/^(\d+)월 (\d+)일 \((.)\) (\d\d:\d\d)$/, function (m) { return date(m[1], m[2], m[3], m[4]); }],
    [/^참여했어요! (\d+)월 (\d+)일 \((.)\) (\d\d:\d\d), (.+)에서 만나요$/, function (m) { var p = phrase(m[5]); return 'You’re in! See you on ' + date(m[1], m[2], m[3], m[4]) + ' at ' + (p || m[5]) + '.'; }],
    [/^맞힌 재료 (\d+)개 · 잘못 넣은 재료 (\d+)개 · 최고 콤보 (\d+)$/, function (m) { return 'Correct ' + m[1] + ' · Wrong ' + m[2] + ' · Best combo ' + m[3]; }],
    [/^(.+) 베이스 · (.*)$/, function (m) { return w(m[1]) && w(m[1]) + ' base · ' + m[2]; }],
    [/^(.+) 최고 기록: (\d+)$/, function (m) { return m[1] + ' best: ' + m[2]; }],
    [/^🎉 (\d+)위로 순위표에 올랐어요!$/, function (m) { return '🎉 You made the leaderboard at #' + m[1] + '!'; }],
    [/^🚀 순위가 올랐어요! (\d+)위 → (\d+)위$/, function (m) { return '🚀 You moved up! #' + m[1] + ' → #' + m[2]; }],
    [/^MISSION CLEAR · (\d+)점 달성$/, function (m) { return 'MISSION CLEAR · ' + m[1] + ' pts'; }],
    [/^완성 · 최고 콤보 (\d+)$/, function (m) { return 'Complete · Best combo ' + m[1]; }],
    [/^(\d+)점 · ([\d,]+)원$/, function (m) { return m[1] + ' pts · ₩' + m[2]; }],
    [/^([\d,]+)원 쿠폰!$/, function (m) { return '₩' + m[1] + ' coupon!'; }]
  ];

  // 낱말만으로 된 문장: "서울 성수 · 제휴 바", "LOVE · 설렘" 등
  function phrase(t) {
    var parts = t.split(/( · |, | )/), hit = false;
    // 긴 낱말부터 맞춰 보기 위해 다시 조립
    var out = [], i = 0;
    while (i < parts.length) {
      var done = false;
      for (var j = parts.length; j > i; j--) {
        var chunk = parts.slice(i, j).join('');
        if (/[\uac00-\ud7a3]/.test(chunk) && w(chunk)) { out.push(w(chunk)); i = j; hit = true; done = true; break; }
      }
      if (!done) { if (/[\uac00-\ud7a3]/.test(parts[i])) return null; out.push(parts[i]); i++; }
    }
    return hit ? out.join('') : null;
  }

  function tr(s) {
    var m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), t = m[2];
    if (!t || !/[\uac00-\ud7a3]/.test(t)) return null;
    var out = D[t] || W[t] || null;
    if (!out) for (var i = 0; i < R.length && !out; i++) { var x = t.match(R[i][0]); if (x) out = R[i][1](x) || null; }
    if (!out) out = phrase(t);
    return out == null ? null : m[1] + out + m[3];
  }

  var ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];
  var lang = 'ko';
  try { lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'ko'; } catch (e) {}

  function doText(n) {
    var v = n.nodeValue;
    if (lang === 'en') {
      var pn = n.parentNode, hn = pn && pn.closest && pn.closest('[data-nick]'), nk = hn && hn.getAttribute('data-nick');
      var o = nk ? ((tr(nk) || '').trim().charAt(0) || null) : tr(v);
      if (o != null && o !== v) { n.__ko = v; n.__en = o; n.nodeValue = o; }
    } else if (n.__ko != null && v === n.__en) { n.nodeValue = n.__ko; n.__ko = null; }
  }
  function doEl(el) {
    if (!el.getAttribute) return;
    el.__koA = el.__koA || {};
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute(a);
      if (v == null) continue;
      if (lang === 'en') { var o = tr(v); if (o != null && o !== v) { el.__koA[a] = [v, o]; el.setAttribute(a, o); } }
      else if (el.__koA[a] && el.__koA[a][1] === v) { el.setAttribute(a, el.__koA[a][0]); delete el.__koA[a]; }
    }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 || root.nodeName === 'SCRIPT' || root.nodeName === 'STYLE' || root.id === 'mc-lang') return;
    doEl(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) { var p = n.parentNode; if (p && (p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE')) continue; doText(n); }
      else if (n.id !== 'mc-lang') doEl(n);
    }
  }

  var titleKo = null;
  function apply() {
    document.documentElement.lang = lang;
    walk(document.body);
    if (lang === 'en') { if (titleKo == null) titleKo = document.title; var t = tr(document.title); if (t) document.title = t; }
    else if (titleKo != null) document.title = titleKo;
    paintBtn();
  }

  var btn;
  function paintBtn() {
    if (!btn) return;
    btn.innerHTML = '<span class="' + (lang === 'ko' ? 'on' : '') + '">한국어</span><span class="' + (lang === 'en' ? 'on' : '') + '">EN</span>';
    btn.setAttribute('aria-label', lang === 'ko' ? 'Switch to English' : '한국어로 보기');
  }
  function makeBtn() {
    var st = document.createElement('style');
    st.textContent = '#mc-lang{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;gap:2px;padding:3px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:rgba(22,24,38,.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);cursor:pointer;font:600 12px/1 Pretendard,system-ui,sans-serif;color:#e9e9ed;box-shadow:0 4px 14px rgba(0,0,0,.35)}#mc-lang span{padding:6px 10px;border-radius:999px;opacity:.65}#mc-lang span.on{background:#9184d9;color:#161826;opacity:1}';
    document.head.appendChild(st);
    btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'mc-lang';
    btn.onclick = function () {
      lang = lang === 'ko' ? 'en' : 'ko';
      try { localStorage.setItem(KEY, lang); } catch (e) {}
      apply();
    };
    document.body.appendChild(btn);
  }

  var busy = false;
  var mo = new MutationObserver(function (list) {
    if (busy || lang !== 'en') return;
    busy = true;
    try {
      for (var i = 0; i < list.length; i++) {
        var r = list[i];
        if (r.type === 'characterData') doText(r.target);
        else if (r.type === 'attributes') doEl(r.target);
        else for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
      }
    } finally { busy = false; }
  });

  function start() {
    makeBtn(); apply();
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.MoodLang = { tr: tr, get: function () { return lang; } };
})();
