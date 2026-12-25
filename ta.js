/* Tamil switch for the pages that are drawn by script: programme finder, study plan, My progress, refund policy.
   Text is matched exactly against the list below; anything not listed stays in English. */
(function(){
'use strict';
var T={
// shared
'← Mentorship home':'← முகப்பு','← Student Corner':'← மாணவர் பகுதி','Your name':'உங்கள் பெயர்','Phone / WhatsApp number':'போன் / வாட்ஸ்அப் எண்',
'Talk to us on WhatsApp':'வாட்ஸ்அப்பில் பேசுங்கள்','English':'English','Quants':'Quants','Reasoning':'Reasoning','General Awareness':'General Awareness','Other':'மற்றவை','Yes':'ஆம்','No':'இல்லை',
'Prelims':'Prelims','Mains':'Mains','Score':'மதிப்பெண்','Rank':'தரவரிசை','Test':'டெஸ்ட்','Week':'வாரம்','Time':'நேரம்','What':'என்ன',
// scorecard analysis
'Which stage was it?':'இது எந்தக் கட்டம்?',
'Exam':'தேர்வு','Total':'மொத்தம்','Your total':'உங்கள் மொத்தம்',
'Scorecard analysis':'ஸ்கோர்கார்டு பகுப்பாய்வு','Analyse every exam you wrote in 2026':'2026-இல் நீங்கள் எழுதிய ஒவ்வொரு தேர்வையும் பகுப்பாய்வு செய்யுங்கள்',
'Enter all your 2026 bank exams in one place, Prelims and Mains. Type the marks from your official scorecards and the questions you attempted. You get your accuracy, your gap from each cut-off, your strong and weak areas, an action plan and your rank among aspirants at your level.':'2026-இல் நீங்கள் எழுதிய எல்லா வங்கித் தேர்வுகளையும் (Prelims, Mains) ஒரே இடத்தில் உள்ளிடுங்கள். அதிகாரப்பூர்வ ஸ்கோர்கார்டில் உள்ள மதிப்பெண்களையும், நீங்கள் முயற்சித்த கேள்விகளின் எண்ணிக்கையையும் கொடுங்கள். உங்கள் துல்லியம், ஒவ்வொரு கட்-ஆஃபிலிருந்தும் உள்ள இடைவெளி, பலமான மற்றும் பலவீனமான பகுதிகள், செயல் திட்டம், உங்கள் நிலையில் உள்ளவர்களிடையே உங்கள் தரவரிசை ஆகியவை கிடைக்கும்.',
'About you':'உங்களைப் பற்றி','State you applied for':'விண்ணப்பித்த மாநிலம்','Category':'பிரிவு','Mains exams written before 2026':'2026-க்கு முன் எழுதிய Mains தேர்வுகள்','Choose':'தேர்ந்தெடுங்கள்','10 or more':'10 அல்லது அதற்கு மேல்',
'Count every bank or insurance Mains you sat before 1 January 2026. This sets your level: 0 to 2 Mains, 3 to 7 Mains, or more than 7. You are ranked against aspirants at the same level.':'1 ஜனவரி 2026-க்கு முன் நீங்கள் எழுதிய ஒவ்வொரு வங்கி அல்லது காப்பீட்டு Mains தேர்வையும் கணக்கிடுங்கள். இதுவே உங்கள் நிலையைத் தீர்மானிக்கும்: 0 முதல் 2 Mains, 3 முதல் 7 Mains, அல்லது 7-க்கு மேல். அதே நிலையில் உள்ளவர்களுடன் உங்கள் தரவரிசை கணக்கிடப்படும்.',
'Your 2026 exams':'உங்கள் 2026 தேர்வுகள்','Tick every exam of the 2026 cycle that you wrote or will write. For each one, choose where it stands:':'2026 சுழற்சியில் நீங்கள் எழுதிய அல்லது எழுதப்போகும் ஒவ்வொரு தேர்வையும் டிக் செய்யுங்கள். ஒவ்வொன்றுக்கும் அதன் நிலையைத் தேர்ந்தெடுங்கள்:',
'Marks are out: enter marks and attempts.':'மதிப்பெண்கள் வெளியாகிவிட்டன: மதிப்பெண்களையும் முயற்சித்த கேள்விகளையும் உள்ளிடுங்கள்.','Written, but marks are not released: enter your attempts now and add the marks later.':'எழுதிவிட்டேன், ஆனால் மதிப்பெண்கள் வெளியாகவில்லை: முயற்சித்த கேள்விகளை இப்போது உள்ளிடுங்கள்; மதிப்பெண்களைப் பிறகு சேருங்கள்.','Yet to write: register it now and come back after the exam.':'இன்னும் எழுதவில்லை: இப்போது பதிவு செய்து, தேர்வுக்குப் பிறகு மீண்டும் வாருங்கள்.',
'Your name and number':'உங்கள் பெயரும் எண்ணும்','Your ranks':'உங்கள் தரவரிசைகள்','Enter all your 2026 bank exams in one place, Prelims and Mains. Type the marks from your official scorecards and the questions you attempted. Results are published for everyone together on results day: your accuracy, your gap from each cut-off, your strong and weak areas, an action plan and your rank among aspirants at your level.':'2026-இல் நீங்கள் எழுதிய அனைத்து வங்கித் தேர்வுகளையும், Prelims மற்றும் Mains, ஒரே இடத்தில் பதிவு செய்யுங்கள். உங்கள் அதிகாரப்பூர்வ ஸ்கோர்கார்டில் உள்ள மதிப்பெண்களையும் நீங்கள் முயற்சித்த கேள்விகளையும் உள்ளிடுங்கள். முடிவுகள் அனைவருக்கும் ஒரே நாளில் வெளியிடப்படும்: உங்கள் துல்லியம், ஒவ்வொரு கட்-ஆஃபிலிருந்தும் உள்ள இடைவெளி, வலுவான மற்றும் பலவீனமான பகுதிகள், செயல் திட்டம், உங்கள் நிலையில் உள்ளவர்களிடையே உங்கள் தரவரிசை.','Phone number you entered with':'நீங்கள் பதிவு செய்த மொபைல் எண்','Entered':'பதிவு செய்தது','Results are published for everyone together on results day. Your analysis, strong and weak areas, action plan and rank will all open then.':'முடிவுகள் அனைவருக்கும் ஒரே நாளில் வெளியிடப்படும். உங்கள் பகுப்பாய்வு, வலுவான மற்றும் பலவீனமான பகுதிகள், செயல் திட்டம், தரவரிசை அனைத்தும் அன்று திறக்கும்.','If a scorecard is still to come, open this page again and add the marks. Your latest entry is the one that counts.':'இன்னும் ஸ்கோர்கார்டு வர வேண்டியிருந்தால், இந்தப் பக்கத்தை மீண்டும் திறந்து மதிப்பெண்களைச் சேர்க்கவும். உங்கள் கடைசிப் பதிவே கணக்கில் எடுக்கப்படும்.','On results day, open this page and type the same phone number under “See your result”.':'முடிவு நாளன்று, இந்தப் பக்கத்தைத் திறந்து “உங்கள் முடிவைப் பாருங்கள்” பகுதியில் அதே மொபைல் எண்ணை உள்ளிடுங்கள்.','You will see your full analysis and where you stand among every student who entered.':'உங்கள் முழு பகுப்பாய்வையும், பதிவு செய்த அனைத்து மாணவர்களிடையே உங்கள் இடத்தையும் காண்பீர்கள்.','Results are not published yet. They open for everyone together on results day. If you have entered, your scorecards are safe.':'முடிவுகள் இன்னும் வெளியிடப்படவில்லை. முடிவு நாளன்று அனைவருக்கும் ஒன்றாகத் திறக்கும். நீங்கள் பதிவு செய்திருந்தால், உங்கள் ஸ்கோர்கார்டுகள் பாதுகாப்பாக உள்ளன.','Swipe the chart sideways to see all of it.':'முழு வரைபடத்தையும் பார்க்க பக்கவாட்டில் நகர்த்துங்கள்.','Already entered? See your result':'ஏற்கனவே பதிவு செய்தீர்களா? உங்கள் முடிவைப் பாருங்கள்','See my result':'என் முடிவைக் காட்டு','Save my scorecards':'என் ஸ்கோர்கார்டுகளைச் சேமி','What you entered':'நீங்கள் பதிவு செய்தவை','What happens next':'அடுத்து என்ன நடக்கும்','Your score against the cut-off':'கட்-ஆஃபுடன் உங்கள் மதிப்பெண்','Strong and weak areas':'வலுவான மற்றும் பலவீனமான பகுதிகள்','Attempts and accuracy, section by section':'பிரிவு வாரியாக முயற்சிகளும் துல்லியமும்','Where your next marks are':'உங்கள் அடுத்த மதிப்பெண்கள் எங்கே உள்ளன','Prelims against Mains':'Prelims மற்றும் Mains ஒப்பீடு','In between':'இடைநிலை','Swipe the table sideways to see accuracy and rank.':'துல்லியம் மற்றும் தரவரிசையைப் பார்க்க அட்டவணையைப் பக்கவாட்டில் நகர்த்துங்கள்.','Name of the exam':'தேர்வின் பெயர்','Analyse my year':'என் ஆண்டைப் பகுப்பாய்வு செய்',
'Your year at a glance':'உங்கள் ஆண்டு ஒரே பார்வையில்','What the year shows':'இந்த ஆண்டு காட்டுவது என்ன','Strong areas':'பலமான பகுதிகள்','Weak areas':'பலவீனமான பகுதிகள்','Your action plan':'உங்கள் செயல் திட்டம்','Exam by exam':'தேர்வு வாரியாக',
'Rank at your level':'உங்கள் நிலையில் தரவரிசை','Rank among everyone':'அனைவரிடையே தரவரிசை',
'Save or print this analysis':'இந்தப் பகுப்பாய்வைச் சேமிக்க அல்லது அச்சிட','Add or change an exam':'தேர்வைச் சேர்க்க அல்லது மாற்ற',
'Against the cut-off':'கட்-ஆஃபுடன் ஒப்பீடு','Lost to wrong answers':'தவறான பதில்களால் இழப்பு','Working out your rank…':'உங்கள் தரவரிசை கணக்கிடப்படுகிறது…','Find my programme':'என் திட்டத்தைக் கண்டுபிடி',
// programme finder
'Which mentorship fits me?':'எந்த மென்டர்ஷிப் எனக்குப் பொருந்தும்?','Find your programme in one minute':'ஒரு நிமிடத்தில் உங்கள் திட்டத்தைக் கண்டுபிடியுங்கள்',
'Five questions. No test, no marks.':'ஐந்து கேள்விகள். டெஸ்ட் இல்லை, மதிப்பெண் இல்லை.','Show my programme':'என் திட்டத்தைக் காட்டு','Please answer all five questions.':'ஐந்து கேள்விகளுக்கும் பதில் சொல்லுங்கள்.',
'Where are you in your preparation?':'உங்கள் தயாரிப்பு எந்த நிலையில் உள்ளது?','I am just starting':'இப்போதுதான் தொடங்குகிறேன்','I have written Prelims but not cleared it':'Prelims எழுதியுள்ளேன், ஆனால் தேர்ச்சி பெறவில்லை',
'I clear Prelims but miss Mains':'Prelims தேர்ச்சி பெறுகிறேன், Mains-இல் தவறுகிறேன்','I have cleared Mains at least once':'ஒரு முறையாவது Mains தேர்ச்சி பெற்றுள்ளேன்',
'Which section costs you the most marks?':'எந்தப் பகுதியில் அதிக மதிப்பெண் இழக்கிறீர்கள்?','All of them equally':'எல்லாவற்றிலும் சமமாக',
'How do you spend your day?':'உங்கள் நாள் எப்படிச் செல்கிறது?','Full time preparation':'முழுநேரத் தயாரிப்பு','I have a job':'வேலைக்குச் செல்கிறேன்','I manage a home':'வீட்டைக் கவனிக்கிறேன்','I am in college':'கல்லூரியில் படிக்கிறேன்',
'What do you need most right now?':'இப்போது உங்களுக்கு மிகவும் தேவை எது?','Someone to teach me from the basics':'அடிப்படையிலிருந்து கற்றுத்தர ஒருவர்','A daily plan and someone who checks on me':'தினசரி திட்டமும், என்னைக் கண்காணிக்க ஒருவரும்',
'Speed and accuracy in one section':'ஒரு பகுதியில் வேகமும் துல்லியமும்','Mains-level practice and feedback':'Mains நிலைப் பயிற்சியும் கருத்தும்',
'Which exam are you aiming for first?':'முதலில் எந்தத் தேர்வை இலக்காகக் கொண்டுள்ளீர்கள்?','Not decided yet':'இன்னும் முடிவு செய்யவில்லை',
'The mentorship that fits you':'உங்களுக்குப் பொருந்தும் மென்டர்ஷிப்','Join now':'இப்போதே சேருங்கள்','See full details':'முழு விவரம் பாருங்கள்','Take the free 20-minute test':'இலவச 20 நிமிட டெஸ்ட் எழுதுங்கள்',
'Want a call before you join?':'சேருவதற்கு முன் பேச விரும்புகிறீர்களா?','Want us to tell you when the batch opens?':'பேட்ச் தொடங்கும்போது தெரிவிக்க வேண்டுமா?',
'Ask for a call':'அழைப்பு கேளுங்கள்','Add me to the waitlist':'என்னைக் காத்திருப்புப் பட்டியலில் சேருங்கள்','Waitlist students get the joining link first.':'காத்திருப்புப் பட்டியலில் உள்ளவர்களுக்கே சேரும் லிங்க் முதலில் கிடைக்கும்.',
'We use your number only to contact you about admissions. We never share it.':'உங்கள் எண்ணை சேர்க்கை தொடர்பாக உங்களைத் தொடர்புகொள்ள மட்டுமே பயன்படுத்துவோம். யாருடனும் பகிர மாட்டோம்.',
'Thank you. Our team will call you soon.':'நன்றி. எங்கள் குழு விரைவில் உங்களை அழைக்கும்.',
'You are on the waitlist. We will message you on WhatsApp the day admissions open.':'நீங்கள் காத்திருப்புப் பட்டியலில் சேர்ந்துவிட்டீர்கள். சேர்க்கை தொடங்கும் நாளில் வாட்ஸ்அப்பில் தகவல் அனுப்புவோம்.',
'Full Time Aspirants':'முழுநேர மாணவர்கள்','Working Aspirants':'வேலைக்குச் செல்பவர்கள்','Homemakers':'வீட்டைக் கவனிப்பவர்கள்',
'You are building from the base. This programme gives you every beginner class in English, Aptitude and Reasoning, a schedule made for your day, and a mentor who follows up daily.':'நீங்கள் அடிப்படையிலிருந்து தொடங்குகிறீர்கள். இந்தத் திட்டத்தில் English, Aptitude, Reasoning ஆரம்ப நிலை வகுப்புகள் அனைத்தும், உங்கள் நாளுக்கு ஏற்ற அட்டவணையும், தினமும் கண்காணிக்கும் வழிகாட்டியும் கிடைக்கும்.',
"Quants is where your marks are going. Velu Sir's programme starts with a weak-topic assessment, then daily homework, same-day doubt clearing and weekly sectional tests.":'நீங்கள் மதிப்பெண் இழப்பது Quants-இல்தான். Velu Sir-இன் திட்டம் பலவீனமான தலைப்புகளின் மதிப்பீட்டுடன் தொடங்கும்; பிறகு தினசரி வீட்டுப்பாடம், அன்றே சந்தேக விளக்கம், வாராந்திர sectional டெஸ்ட்கள்.',
"You are at Mains level and English is holding your score down. This programme gives you 1-to-1 English mentoring with Abith Sir's team, tracked sectionals and a weekly report card.":'நீங்கள் Mains நிலையில் உள்ளீர்கள்; English உங்கள் மதிப்பெண்ணைக் குறைக்கிறது. இந்தத் திட்டத்தில் Abith Sir குழுவுடன் 1-to-1 English மென்டரிங், கண்காணிக்கப்படும் sectional-கள், வாராந்திர மதிப்பெண் அட்டை கிடைக்கும்.',
'You clear Prelims and need Mains-level practice with feedback. The English programme is built for Mains aspirants, with 1-to-1 mentoring and a weekly report card.':'நீங்கள் Prelims தேர்ச்சி பெறுகிறீர்கள்; கருத்துடன் கூடிய Mains நிலைப் பயிற்சி தேவை. English திட்டம் Mains மாணவர்களுக்காக உருவாக்கப்பட்டது; 1-to-1 மென்டரிங், வாராந்திர மதிப்பெண் அட்டை உண்டு.',
'You need a daily plan and steady follow-up across all three sections before going deep into one. This programme gives you the plan, the classes and a mentor who checks on you every day.':'ஒரு பகுதியில் ஆழமாகச் செல்வதற்கு முன், மூன்று பகுதிகளிலும் தினசரி திட்டமும் தொடர் கண்காணிப்பும் தேவை. இந்தத் திட்டத்தில் திட்டம், வகுப்புகள், தினமும் கண்காணிக்கும் வழிகாட்டி கிடைக்கும்.',
// study plan
'My study plan':'என் படிப்புத் திட்டம்','Build a plan around your day':'உங்கள் நாளுக்கு ஏற்ற திட்டத்தை உருவாக்குங்கள்','Your day':'உங்கள் நாள்',
'Full time aspirant':'முழுநேர மாணவர்','Working aspirant':'வேலைக்குச் செல்பவர்','Homemaker':'வீட்டைக் கவனிப்பவர்','College student':'கல்லூரி மாணவர்',
'Hours you can study each day':'தினமும் படிக்க முடிந்த மணி நேரம்','Exam date':'தேர்வு தேதி','Stage you are preparing for':'எந்த நிலைக்குத் தயாராகிறீர்கள்','Starting from the basics':'அடிப்படையிலிருந்து தொடங்குகிறேன்',
'Your weakest section':'உங்கள் பலவீனமான பகுதி','Make my plan':'என் திட்டத்தை உருவாக்கு','Pick an exam date at least 3 days from today.':'இன்றிலிருந்து குறைந்தது 3 நாட்களுக்குப் பிறகான தேர்வு தேதியைத் தேர்ந்தெடுங்கள்.',
'Your phases':'உங்கள் கட்டங்கள்','Monday to Saturday':'திங்கள் முதல் சனி வரை','Sunday: mock day':'ஞாயிறு: mock நாள்','Print or save as PDF':'அச்சிடுங்கள் அல்லது PDF ஆகச் சேமியுங்கள்',"Do today's check-in":'இன்றைய check-in செய்யுங்கள்',
'This is a starting plan. If you are in a mentorship programme, your mentor adjusts it to your scores each week.':'இது ஒரு தொடக்கத் திட்டம். நீங்கள் மென்டர்ஷிப் திட்டத்தில் இருந்தால், ஒவ்வொரு வாரமும் உங்கள் மதிப்பெண்ணுக்கு ஏற்ப வழிகாட்டி இதை மாற்றுவார்.',
'Concepts':'கருத்துகள்','Topic-wise practice':'தலைப்பு வாரியான பயிற்சி','Full mocks and analysis':'முழு mock-கள், பகுப்பாய்வு','Revision':'மீள்பார்வை',
'Learn or relearn each topic from class videos and notes. One topic at a time.':'வகுப்பு வீடியோக்கள், குறிப்புகளிலிருந்து ஒவ்வொரு தலைப்பையும் கற்றுக்கொள்ளுங்கள். ஒரு நேரத்தில் ஒரு தலைப்பு.',
'Sectional tests and topic quizzes, timed. Note every mistake.':'நேரம் வைத்து sectional டெஸ்ட்கள், தலைப்பு quiz-கள். ஒவ்வொரு தவறையும் குறித்துக்கொள்ளுங்கள்.',
'One full mock on mock days, then a full review of every wrong and skipped question.':'mock நாட்களில் ஒரு முழு mock; பிறகு தவறான, விட்ட ஒவ்வொரு கேள்வியையும் முழுமையாக ஆய்வு செய்யுங்கள்.',
'Only your mistake notes, formulas, vocabulary and weak topics. No new topics.':'உங்கள் தவறுக் குறிப்புகள், சூத்திரங்கள், vocabulary, பலவீனமான தலைப்புகள் மட்டும். புதிய தலைப்புகள் வேண்டாம்.',
"Revise yesterday's mistakes":'நேற்றைய தவறுகளை மீள்பாருங்கள்','Daily quiz and check-in to your mentor':'தினசரி quiz, வழிகாட்டிக்கு check-in',
'One full mock, timed, in one sitting':'ஒரு முழு mock, நேரம் வைத்து, ஒரே அமர்வில்','Review every wrong and skipped question':'தவறான, விட்ட ஒவ்வொரு கேள்வியையும் ஆய்வு செய்யுங்கள்',
'Do your weakest section first, when you are fresh. Keep the afternoon for practice and the evening for revision.':'பலவீனமான பகுதியை முதலில், புத்துணர்ச்சியுடன் இருக்கும்போது படியுங்கள். மதியம் பயிற்சிக்கு, மாலை மீள்பார்வைக்கு.',
'Split the day: one block before work, one after. Use travel and lunch time for vocabulary and current affairs.':'நாளைப் பிரியுங்கள்: வேலைக்கு முன் ஒரு பகுதி, பின் ஒரு பகுதி. பயண நேரம், மதிய உணவு நேரத்தை vocabulary, current affairs-க்குப் பயன்படுத்துங்கள்.',
'Use the quiet hours, mid-morning and early afternoon, for the two biggest blocks. Keep the short blocks for the evening.':'அமைதியான நேரங்களை, அதாவது காலை நடுப்பகுதி, மதிய தொடக்கத்தை, இரண்டு பெரிய பகுதிகளுக்குப் பயன்படுத்துங்கள். சிறிய பகுதிகளை மாலைக்கு வையுங்கள்.',
'One block before college and one after. Keep weekends for mocks and the full review.':'கல்லூரிக்கு முன் ஒரு பகுதி, பின் ஒரு பகுதி. வார இறுதியை mock-களுக்கும் முழு ஆய்வுக்கும் வையுங்கள்.',
// My progress
'My progress':'என் முன்னேற்றம்','See your report card':'உங்கள் மதிப்பெண் அட்டையைப் பாருங்கள்','Enter the roll number we sent you.':'நாங்கள் அனுப்பிய roll number-ஐ உள்ளிடுங்கள்.',
'Roll number':'Roll number','PIN':'PIN','Show my progress':'என் முன்னேற்றத்தைக் காட்டு','No roll number yet? Ask us on':'இன்னும் roll number இல்லையா? எங்களிடம் கேளுங்கள்:','No PIN yet? Ask your mentor on':'இன்னும் PIN இல்லையா? உங்கள் வழிகாட்டியிடம் கேளுங்கள்:',
'Too many wrong tries. Wait 15 minutes and try again.':'பல முறை தவறாக உள்ளிட்டுள்ளீர்கள். 15 நிமிடம் காத்திருந்து மீண்டும் முயலுங்கள்.','This roll number is not found. Check the message we sent you.':'இந்த roll number இல்லை. நாங்கள் அனுப்பிய மெசேஜைப் பாருங்கள்.','Roll number or PIN is wrong. Check with your mentor.':'Roll number அல்லது PIN தவறு. உங்கள் வழிகாட்டியிடம் கேளுங்கள்.',
'Could not connect. Check your internet and try again.':'இணைக்க முடியவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் முயலுங்கள்.',
'Weekly report card':'வாராந்திர மதிப்பெண் அட்டை','days to your exam':'நாட்கள் தேர்வுக்கு','Log out':'வெளியேறு','Next up':'அடுத்து',
'Your first report card appears after your first weekly test.':'உங்கள் முதல் வாராந்திர டெஸ்ட்டுக்குப் பிறகு முதல் மதிப்பெண் அட்டை தெரியும்.','Keep checking in every day. Your streak is already counted below.':'தினமும் check-in செய்யுங்கள். உங்கள் தொடர் நாட்கள் கீழே கணக்கிடப்படுகின்றன.',
'Your mentor will post your next test here.':'உங்கள் அடுத்த டெஸ்ட்டை வழிகாட்டி இங்கே பதிவிடுவார்.','Revise before it:':'அதற்கு முன் மீள்பாருங்கள்:','Revise first:':'முதலில் மீள்பாருங்கள்:',
'Latest score':'சமீபத்திய மதிப்பெண்','Rank in batch':'பேட்சில் தரவரிசை','Attendance':'வருகை','Check-in streak':'தொடர் check-in நாட்கள்','Cut-off clearance':'Cut-off தாண்டியவை','Course completion':'கோர்ஸ் நிறைவு',
'Same as last week':'கடந்த வாரம் போலவே','day':'நாள்','days':'நாட்கள்','None. You are on track.':'இல்லை. நீங்கள் சரியான பாதையில் உள்ளீர்கள்.','No note this week.':'இந்த வாரம் குறிப்பு இல்லை.',
'This week against last week':'இந்த வாரம், கடந்த வாரத்துடன் ஒப்பீடு','Last 7 days':'கடந்த 7 நாட்கள்','7 days before':'அதற்கு முந்தைய 7 நாட்கள்','Change':'மாற்றம்','no change':'மாற்றம் இல்லை',
'Counted from your daily check-ins and dated tests.':'உங்கள் தினசரி check-in, தேதியிட்ட டெஸ்ட்களிலிருந்து கணக்கிடப்பட்டது.',
'Active days':'செயல்பட்ட நாட்கள்','Classes attended':'கலந்துகொண்ட வகுப்புகள்','Quizzes done':'முடித்த quiz-கள்','Tests taken':'எழுதிய டெஸ்ட்கள்','Test accuracy':'டெஸ்ட் துல்லியம்','Hours studied':'படித்த மணி நேரம்',
'Sections':'பகுதிகள்','Latest test':'சமீபத்திய டெஸ்ட்','Last 3 tests':'கடைசி 3 டெஸ்ட்கள்','Average':'சராசரி','All tests':'அனைத்து டெஸ்ட்கள்','Section scores, test by test':'பகுதி மதிப்பெண்கள், டெஸ்ட் வாரியாக','Dashed red line: your cut-off.':'சிவப்புக் கோடு: உங்கள் cut-off.','You, the batch average and the topper':'நீங்கள், பேட்ச் சராசரி, முதலிடம்','Score % in each batch test.':'ஒவ்வொரு பேட்ச் டெஸ்ட்டிலும் மதிப்பெண் %.','Your rank, test by test':'உங்கள் தரவரிசை, டெஸ்ட் வாரியாக','Rank 1 is at the top.':'முதலிடம் மேலே உள்ளது.','Your ranks':'உங்கள் தரவரிசைகள்','Ranked on':'எதன் அடிப்படையில்','In your batch':'உங்கள் பேட்ச்சில்','Overall':'மொத்தத்தில்','Percentile':'சதமானம்','Overall counts every batch of your programme.':'மொத்தம் என்பது உங்கள் திட்டத்தின் எல்லா பேட்ச்களையும் சேர்த்தது.','Scorecards':'மதிப்பெண் அட்டைகள்','Weekly scorecard':'வாராந்திர மதிப்பெண் அட்டை','Monthly scorecard':'மாதாந்திர மதிப்பெண் அட்டை','Scorecard':'மதிப்பெண் அட்டை','Open a scorecard and save it as a PDF. For one test, use the Scorecard button beside it in All your tests.':'மதிப்பெண் அட்டையைத் திறந்து PDF ஆகச் சேமிக்கலாம். ஒரு டெஸ்ட்டுக்கு, கீழே அந்த டெஸ்ட்டின் அருகிலுள்ள பொத்தானைப் பயன்படுத்துங்கள்.','Your resources':'உங்களுக்கான பாடப் பொருட்கள்','Resource completed':'முடித்துவிட்டேன்','Open':'திற','Batch average':'பேட்ச் சராசரி','Batch topper':'பேட்ச் முதலிடம்','You':'நீங்கள்','Rank in batch':'பேட்ச் தரவரிசை','Overall rank':'மொத்தத் தரவரிசை','Overall score':'மொத்த மதிப்பெண்','· last 3 batch tests':'· கடைசி 3 பேட்ச் டெஸ்ட்கள்','Consistency':'தொடர்ச்சி','Set by your mentor.':'உங்கள் வழிகாட்டி அமைத்தது.','Not rated yet':'இன்னும் மதிப்பிடப்படவில்லை','Your first batch test sets your category.':'முதல் பேட்ச் டெஸ்ட்டுக்குப் பிறகு உங்கள் நிலை தெரியும்.','Do your first check-in today to start your streak.':'இன்றே முதல் check-in செய்து தொடரைத் தொடங்குங்கள்.','Every section is at 75% or above.':'எல்லாப் பகுதிகளும் 75% அல்லது அதற்கு மேல்.','on your last 3 batch tests':'கடைசி 3 பேட்ச் டெஸ்ட்களின் அடிப்படையில்','Past due':'கெடு கடந்தது','No due date':'கெடு தேதி இல்லை','All your resources are completed.':'உங்கள் அனைத்துப் பொருட்களும் முடிந்தன.','Where you stand':'உங்கள் நிலை','Average test score':'சராசரி டெஸ்ட் மதிப்பெண்','Your lowest':'உங்களின் குறைந்த பகுதி','Sections, all tests to date':'பகுதிகள், இதுவரையான அனைத்து டெஸ்ட்கள்','Section':'பகுதி','Accuracy':'துல்லியம்','Tests':'டெஸ்ட்கள்','Read':'நிலை','Revise first':'முதலில் மீள்பாருங்கள்','Strong':'வலுவானது','Building':'வளர்கிறது','Needs work':'கவனம் தேவை',
'Your scores, test by test':'உங்கள் மதிப்பெண்கள், டெஸ்ட் வாரியாக','Dashed line: your cut-off target.':'கோடிட்ட கோடு: உங்கள் cut-off இலக்கு.','Your chart appears after your first test.':'முதல் டெஸ்ட்டுக்குப் பிறகு உங்கள் வரைபடம் தெரியும்.',
'Underperforming':'எதிர்பார்ப்புக்குக் கீழ்','On track':'சரியான பாதையில்','Overperforming':'எதிர்பார்ப்புக்கு மேல்','Your remedial track':'உங்கள் சிறப்புப் பயிற்சிப் பாதை','Note from your mentor':'உங்கள் வழிகாட்டியின் குறிப்பு',
'Batch leaderboard':'பேட்ச் தரவரிசைப் பட்டியல்','Roll no':'Roll no','Shown by roll number only. Names are never displayed.':'Roll number மட்டுமே காட்டப்படும். பெயர்கள் ஒருபோதும் காட்டப்படாது.','(you)':'(நீங்கள்)',
'Ask a doubt':'சந்தேகம் கேளுங்கள்','Subject':'பாடம்','Your doubt':'உங்கள் சந்தேகம்','Photo of the question (optional)':'கேள்வியின் புகைப்படம் (விருப்பம்)','Send to my mentor':'என் வழிகாட்டிக்கு அனுப்பு','Your doubts':'உங்கள் சந்தேகங்கள்',
'Answered':'பதில் கிடைத்தது','Waiting for your mentor':'வழிகாட்டியின் பதிலுக்காகக் காத்திருக்கிறது','(photo only)':'(புகைப்படம் மட்டும்)','No doubts yet. Ask one and your mentor answers it here.':'இன்னும் சந்தேகங்கள் இல்லை. ஒன்று கேளுங்கள்; வழிகாட்டி இங்கே பதில் தருவார்.',
'Type your doubt or add a photo.':'சந்தேகத்தைத் தட்டச்சு செய்யுங்கள் அல்லது புகைப்படம் சேருங்கள்.','That photo could not be read. Try another photo.':'அந்தப் புகைப்படத்தைப் படிக்க முடியவில்லை. வேறு புகைப்படம் முயலுங்கள்.',
'You already have 5 doubts waiting. Wait for your mentor to answer one.':'ஏற்கனவே 5 சந்தேகங்கள் காத்திருக்கின்றன. வழிகாட்டி ஒன்றுக்குப் பதில் தரும் வரை காத்திருங்கள்.','Please log out and log in again.':'வெளியேறி மீண்டும் உள்நுழையுங்கள்.',
'Could not send. Try again.':'அனுப்ப முடியவில்லை. மீண்டும் முயலுங்கள்.','Sent. Your mentor will answer it here.':'அனுப்பப்பட்டது. வழிகாட்டி இங்கே பதில் தருவார்.','Could not connect. Try again.':'இணைக்க முடியவில்லை. மீண்டும் முயலுங்கள்.',
'Enter a mock score':'mock மதிப்பெண்ணைப் பதிவு செய்யுங்கள்','Any mock counts: ours or from any other platform. It goes into your score, chart and section analysis. Your rank and category count batch tests only.':'எந்த mock ஆனாலும் பதியலாம்: எங்களுடையது அல்லது வேறு தளத்துடையது. அது உங்கள் மதிப்பெண், வரைபடம், பகுதி பகுப்பாய்வில் சேரும். தரவரிசையும் நிலையும் பேட்ச் டெஸ்ட்களை மட்டுமே கணக்கில் கொள்ளும்.','Mocks you entered':'நீங்கள் பதிவு செய்த mock-கள்','Section marks (optional)':'பகுதி மதிப்பெண்கள் (விருப்பம்)','Your marks':'உங்கள் மதிப்பெண்','Enter a mock':'mock பதிவு செய்யுங்கள்','Your report card starts with your first test. Enter any mock below to begin.':'உங்கள் முதல் டெஸ்ட்டுடன் மதிப்பெண் அட்டை தொடங்கும். தொடங்க, கீழே எந்த mock-ஐயும் பதிவு செய்யுங்கள்.','Date':'தேதி','Log an outside mock':'வெளி mock-ஐப் பதிவு செய்யுங்கள்','Where did you take it?':'எங்கே எழுதினீர்கள்?','Mock name':'Mock பெயர்','Your score':'உங்கள் மதிப்பெண்','Out of':'மொத்தம்','Date taken':'எழுதிய தேதி','Save this mock':'இந்த mock-ஐச் சேமி',
'Your outside mocks':'உங்கள் வெளி mock-கள்','Mock':'Mock','Cut-off':'Cut-off','Cleared':'தாண்டியது','Below':'குறைவு','No outside mocks yet. Log each one so your mentor sees the full picture.':'இன்னும் வெளி mock-கள் இல்லை. ஒவ்வொன்றையும் பதிவு செய்யுங்கள்; வழிகாட்டிக்கு முழு நிலை தெரியும்.',
'Check the score and the maximum marks.':'மதிப்பெண்ணையும் மொத்த மதிப்பெண்ணையும் சரிபாருங்கள்.','Could not save. Try again.':'சேமிக்க முடியவில்லை. மீண்டும் முயலுங்கள்.','Saved.':'சேமிக்கப்பட்டது.',
"This month's feedback":'இந்த மாதக் கருத்து','How would you rate the programme this month?':'இந்த மாதம் திட்டத்துக்கு எவ்வளவு மதிப்பெண் தருவீர்கள்?','5 – Excellent':'5 – மிகச் சிறப்பு','4 – Good':'4 – நன்று','3 – Okay':'3 – பரவாயில்லை','2 – Poor':'2 – குறைவு','1 – Very poor':'1 – மிகக் குறைவு',
'Are your doubts getting cleared?':'உங்கள் சந்தேகங்களுக்கு விளக்கம் கிடைக்கிறதா?','Are you able to finish the homework?':'வீட்டுப்பாடத்தை முடிக்க முடிகிறதா?','Anything we should change? (optional)':'நாங்கள் எதையாவது மாற்ற வேண்டுமா? (விருப்பம்)','Send feedback':'கருத்தை அனுப்பு',
'Thank you. Your feedback for this month is in.':'நன்றி. இந்த மாதத்துக்கான உங்கள் கருத்து கிடைத்தது.','You have already sent feedback this month.':'இந்த மாதம் ஏற்கனவே கருத்து அனுப்பியுள்ளீர்கள்.',
'Refer a friend':'நண்பரைப் பரிந்துரையுங்கள்','Share your link. When a friend enquires or joins through it, your roll number is recorded with us.':'உங்கள் லிங்கைப் பகிருங்கள். அதன் வழியாக ஒரு நண்பர் விசாரித்தாலோ சேர்ந்தாலோ, உங்கள் roll number எங்களிடம் பதிவாகும்.',
'Copy link':'லிங்கை நகலெடு','Copied':'நகலெடுக்கப்பட்டது','Share on WhatsApp':'வாட்ஸ்அப்பில் பகிருங்கள்','No one has used your link yet.':'இன்னும் யாரும் உங்கள் லிங்கைப் பயன்படுத்தவில்லை.',
'All your tests':'உங்கள் அனைத்து டெஸ்ட்கள்','No tests yet.':'இன்னும் டெஸ்ட்கள் இல்லை.','Log a mock':'mock பதிவு செய்யுங்கள்','Message my mentor':'என் வழிகாட்டிக்கு மெசேஜ்',
// free test
'Free diagnostic test':'இலவச டெஸ்ட்','Find your weak area in 20 minutes':'20 நிமிடத்தில் உங்கள் பலவீனமான பகுதியைக் கண்டுபிடியுங்கள்',
'30 exam-level questions: 10 English, 10 Quants and 10 Reasoning. No negative marking. You get your score, your weak area, the answers with explanations, and the mentorship that fits you.':'தேர்வு நிலையில் 30 கேள்விகள்: 10 English, 10 Quants, 10 Reasoning. Negative marking இல்லை. உங்கள் மதிப்பெண், பலவீனமான பகுதி, விளக்கத்துடன் விடைகள், உங்களுக்குப் பொருந்தும் மென்டர்ஷிப் ஆகியவை கிடைக்கும். கேள்விகள் தேர்வில் வருவது போல ஆங்கிலத்தில் இருக்கும்.',
'Exam you are preparing for':'நீங்கள் தயாராகும் தேர்வு','Where are you now?':'இப்போது எந்த நிலையில் உள்ளீர்கள்?','Just starting':'இப்போதுதான் தொடங்குகிறேன்','Preparing for Prelims':'Prelims-க்குத் தயாராகிறேன்','Preparing for Mains':'Mains-க்குத் தயாராகிறேன்',
'Start the test (20:00)':'டெஸ்ட்டைத் தொடங்கு (20:00)','We use your number only to send your result and admissions details. We never share it.':'உங்கள் எண்ணை முடிவையும் சேர்க்கை விவரங்களையும் அனுப்ப மட்டுமே பயன்படுத்துவோம். யாருடனும் பகிர மாட்டோம்.',
'Time left':'மீதமுள்ள நேரம்','Submit my answers':'என் விடைகளைச் சமர்ப்பி',
'Strong start. Your next step is Mains-level speed.':'நல்ல தொடக்கம். அடுத்த படி Mains நிலை வேகம்.','Good base. Fix the weak area and your score moves fast.':'நல்ல அடித்தளம். பலவீனமான பகுதியைச் சரிசெய்தால் மதிப்பெண் வேகமாக உயரும்.','You have a clear starting point now. With a plan, every section can improve.':'இப்போது உங்களுக்குத் தெளிவான தொடக்கப்புள்ளி உள்ளது. ஒரு திட்டத்துடன் ஒவ்வொரு பகுதியும் மேம்படும்.',
'Your weak area:':'உங்கள் பலவீனமான பகுதி:','None':'எதுவும் இல்லை','All three sections':'மூன்று பகுதிகளும்','None stands out. All three sections are level':'தனியாக எதுவும் இல்லை. மூன்று பகுதிகளும் ஒரே நிலையில் உள்ளன',
'Answers and explanations':'விடைகளும் விளக்கங்களும்',
'You are on the waitlist. We will message you on WhatsApp the day admissions open. Waitlist students get the joining link first.':'நீங்கள் காத்திருப்புப் பட்டியலில் சேர்ந்துவிட்டீர்கள். சேர்க்கை தொடங்கும் நாளில் வாட்ஸ்அப்பில் தகவல் அனுப்புவோம். பட்டியலில் உள்ளவர்களுக்கே சேரும் லிங்க் முதலில் கிடைக்கும்.',
'It builds English, Aptitude and Reasoning from the base, with a schedule made for you and a mentor who checks in daily.':'English, Aptitude, Reasoning ஆகியவற்றை அடிப்படையிலிருந்து கட்டமைக்கும்; உங்களுக்கான அட்டவணையும், தினமும் கண்காணிக்கும் வழிகாட்டியும் உண்டு.',
"Quants is where you lose the most marks. Velu Sir's programme starts with a weak-topic assessment, then daily homework and weekly sectionals.":'நீங்கள் அதிக மதிப்பெண் இழப்பது Quants-இல்தான். Velu Sir-இன் திட்டம் பலவீனமான தலைப்புகளின் மதிப்பீட்டுடன் தொடங்கும்; பிறகு தினசரி வீட்டுப்பாடம், வாராந்திர sectional-கள்.',
'English is your weakest section and you are preparing for Mains. This programme takes English from average to high-scoring with 1-to-1 mentoring.':'English உங்கள் பலவீனமான பகுதி; நீங்கள் Mains-க்குத் தயாராகிறீர்கள். இந்தத் திட்டம் 1-to-1 மென்டரிங் மூலம் English-ஐ சராசரியிலிருந்து உயர் மதிப்பெண்ணுக்குக் கொண்டு செல்லும்.',
'English is one of your two weakest sections. This programme takes English from average to high-scoring with 1-to-1 mentoring.':'உங்கள் மிகப் பலவீனமான இரண்டு பகுதிகளில் English ஒன்று. இந்தத் திட்டம் 1-to-1 வழிகாட்டுதலுடன் English-ஐ சராசரியிலிருந்து அதிக மதிப்பெண் நிலைக்குக் கொண்டு செல்கிறது.',
'After Reasoning, English is where you lose the most marks. This programme takes English from average to high-scoring with 1-to-1 mentoring.':'Reasoning-க்கு அடுத்து, நீங்கள் அதிக மதிப்பெண் இழப்பது English-இல்தான். இந்தத் திட்டம் 1-to-1 வழிகாட்டுதலுடன் English-ஐ சராசரியிலிருந்து அதிக மதிப்பெண் நிலைக்குக் கொண்டு செல்கிறது.',
"After Reasoning, Quants is where you lose the most marks. Velu Sir's programme starts with a weak-topic assessment, then daily homework and weekly sectionals.":'Reasoning-க்கு அடுத்து, நீங்கள் அதிக மதிப்பெண் இழப்பது Quants-இல்தான். Velu Sir-இன் திட்டம் பலவீனமான தலைப்புகளின் மதிப்பீட்டில் தொடங்கி, தினசரி homework மற்றும் வாராந்திர sectional டெஸ்ட்களுடன் தொடர்கிறது.',
'Your three sections are level, so the next gain is at Mains level. This programme gives you 1-to-1 English mentoring, tracked sectionals and a weekly report card.':'உங்கள் மூன்று பகுதிகளும் ஒரே நிலையில் உள்ளன; அடுத்த முன்னேற்றம் Mains நிலையில்தான். இந்தத் திட்டத்தில் 1-to-1 English மென்டரிங், கண்காணிக்கப்படும் sectional-கள், வாராந்திர மதிப்பெண் அட்டை கிடைக்கும்.',
"Your three sections are level, so the next gain is speed. Velu Sir's programme adds daily homework, weekly sectionals and Mains-level Quants practice.":'உங்கள் மூன்று பகுதிகளும் ஒரே நிலையில் உள்ளன; அடுத்த முன்னேற்றம் வேகத்தில்தான். Velu Sir-இன் திட்டத்தில் தினசரி வீட்டுப்பாடம், வாராந்திர sectional-கள், Mains நிலை Quants பயிற்சி உண்டு.',
// refund policy
'Refund policy':'பணம் திரும்பப் பெறும் கொள்கை','Refund and cancellation policy':'பணம் திரும்பப் பெறுதல் மற்றும் ரத்து கொள்கை',
'Mentorship fees are paid on abithsirenglish.com, so its refund policy applies to every mentorship programme.':'மென்டர்ஷிப் கட்டணம் abithsirenglish.com-இல் செலுத்தப்படுகிறது; எனவே அதன் கொள்கையே ஒவ்வொரு மென்டர்ஷிப் திட்டத்துக்கும் பொருந்தும். கீழே உள்ளது தமிழ் மொழிபெயர்ப்பு; ஆங்கிலப் பதிப்பே இறுதியானது.',
'You are entitled to a refund in the case of the purchased course not being assigned to you within the expiration date from your date of purchase or if you have paid twice for the same course.':'வாங்கிய கோர்ஸ், வாங்கிய தேதியிலிருந்து காலாவதி தேதிக்குள் உங்களுக்கு ஒதுக்கப்படாவிட்டாலோ, ஒரே கோர்ஸுக்கு இரண்டு முறை பணம் செலுத்தியிருந்தாலோ, பணத்தைத் திரும்பப் பெற உங்களுக்கு உரிமை உண்டு.',
'Under any other circumstance, we will not consider any requests for refund as this is a digital course purchase.':'இது டிஜிட்டல் கோர்ஸ் என்பதால், வேறு எந்தச் சூழலிலும் பணம் திரும்பக் கோரும் கோரிக்கைகள் ஏற்கப்படாது.',
'Need help with a payment?':'பணம் செலுத்தியதில் உதவி வேண்டுமா?','Message us with your name, phone number and payment reference, or':'உங்கள் பெயர், போன் எண், பணம் செலுத்திய எண்ணுடன் எங்களுக்கு மெசேஜ் செய்யுங்கள், அல்லது',
'send your payment reference for verification':'சரிபார்ப்புக்காகப் பணம் செலுத்திய எண்ணை அனுப்புங்கள்','See this policy on abithsirenglish.com':'இந்தக் கொள்கையை abithsirenglish.com-இல் பாருங்கள்','WhatsApp':'வாட்ஸ்அப்'
};
var PH={'10-digit mobile number':'10 இலக்க மொபைல் எண்','e.g. IBPS PO, SBI Clerk, RRB PO':'எ.கா. IBPS PO, SBI Clerk, RRB PO','Type the question, or what you did not understand':'கேள்வியை, அல்லது புரியாததைத் தட்டச்சு செய்யுங்கள்'};
var ADM={'open':'நடைபெறுகிறது','closed':'முடிந்தது','starting soon':'விரைவில் தொடங்குகிறது','coming soon':'விரைவில்'};
var t1=function(s){return T[s]||s};
var RX=[
[/^Finish by (.+)$/,function(m){return m[1]+'-க்குள் முடிக்கவும்'}],
[/^Completed on (.+)$/,function(m){return m[1]+' அன்று முடித்தீர்கள்'}],
[/^(\d+) incomplete resources?(?: · (\d+) past the due date)?\. Finish and mark each one\.$/,function(m){return m[1]+' பொருட்கள் முடிக்கப்படவில்லை'+(m[2]?' · '+m[2]+' கெடு கடந்தவை':'')+'. ஒவ்வொன்றையும் முடித்துக் குறியிடுங்கள்.'}],
[/^Overall: (\d+) of (\d+) · on your last 3 batch tests$/,function(m){return 'மொத்தத்தில்: '+m[2]+'-இல் '+m[1]+' · கடைசி 3 பேட்ச் டெஸ்ட்களின் அடிப்படையில்'}],
[/^Your last (\d+) tests, against the ([\d.]+)% cut-off$/,function(m){return 'உங்கள் கடைசி '+m[1]+' டெஸ்ட்கள், '+m[2]+'% cut-off-உடன் ஒப்பிட்டு'}],
[/^Your last (\d+) batch tests average ([\d.-]+)%, against the ([\d.]+)% cut-off\.$/,function(m){return 'உங்கள் கடைசி '+m[1]+' பேட்ச் டெஸ்ட்களின் சராசரி '+m[2]+'%; cut-off '+m[3]+'%.'}],
[/^Your last batch test was ([\d.-]+)%, against the ([\d.]+)% cut-off\.$/,function(m){return 'உங்கள் கடைசி பேட்ச் டெஸ்ட் '+m[1]+'%; cut-off '+m[2]+'%.'}],
[/^Reach ([\d.]+)% on average to be (overperforming|on track)\. You need ([\d.]+) more points?\.$/,function(m){return (m[2]==='on track'?'சரியான பாதைக்கு':'எதிர்பார்ப்புக்கு மேல் செல்ல')+' சராசரி '+m[1]+'% தேவை. இன்னும் '+m[3]+' புள்ளிகள் வேண்டும்.'}],
[/^You are ([\d.]+) points? above the cut-off\. Hold it\.$/,function(m){return 'cut-off-ஐ விட '+m[1]+' புள்ளிகள் மேலே இருக்கிறீர்கள். இதைத் தக்கவையுங்கள்.'}],
[/^Ahead of (\d+)%$/,function(m){return m[1]+'% பேரை விட முன்னிலை'}],
[/^· (\d+) check-in days in 14$/,function(m){return '· 14 நாட்களில் '+m[1]+' check-in நாட்கள்'}],
[/^(\d+) of (\d+)$/,function(m){return m[2]+'-இல் '+m[1]}],
[/^(\d+)\. (.+)$/,function(m){return T[m[2]]?m[1]+'. '+T[m[2]]:null}],
[/^(.+) for (\d+) months · Your batch type:$/,function(m){return m[1]+', '+m[2]+' மாதங்கள் · உங்கள் பேட்ச் வகை:'}],
[/^Your batch type:$/,function(){return 'உங்கள் பேட்ச் வகை:'}],
[/^· Admissions: (.+)$/,function(m){return '· சேர்க்கை: '+(ADM[m[1]]||m[1])}],
[/^You are number (\d+) on the waitlist\. We will message you on WhatsApp the day admissions open\.$/,function(m){return 'காத்திருப்புப் பட்டியலில் உங்கள் இடம்: '+m[1]+'. சேர்க்கை தொடங்கும் நாளில் வாட்ஸ்அப்பில் தகவல் அனுப்புவோம்.'}],
[/^(\d+) of 30 answered$/,function(m){return '30-இல் '+m[1]+' பதிலளிக்கப்பட்டது'}],
[/^(\d+) unanswered\. Tap again to submit anyway$/,function(m){return m[1]+' கேள்விகளுக்குப் பதில் இல்லை. சமர்ப்பிக்க மீண்டும் தட்டுங்கள்'}],
[/^(.+), you scored (\d+) out of 30$/,function(m){return m[1]+', உங்கள் மதிப்பெண் 30-இல் '+m[2]}],
[/^(English|Quants|Reasoning) and (English|Quants|Reasoning)$/,function(m){return m[1]+', '+m[2]}],
[/^(\d+) days to your exam$/,function(m){return 'தேர்வுக்கு இன்னும் '+m[1]+' நாட்கள்'}],
[/^(.+) · ([\d.]+) hours a day · (.+) · exam on (.+)$/,function(m){return t1(m[1])+' · தினமும் '+m[2]+' மணி நேரம் · '+t1(m[3])+' · தேர்வு: '+m[4]}],
[/^(.+) to (.+) · (\d+) days?$/,function(m){return m[1]+' முதல் '+m[2]+' வரை · '+m[3]+' நாட்கள்'}],
[/^(English|Quants|Reasoning|General Awareness) \(your weakest, so it gets the most time\)$/,function(m){return m[1]+' (உங்கள் பலவீனமான பகுதி; அதனால் அதிக நேரம்)'}],
[/^Weakest section: (.+)$/,function(m){return 'பலவீனமான பகுதி: '+m[1]}],
[/^Mentor: (.+)$/,function(m){return 'வழிகாட்டி: '+m[1]}],
[/^Target: (.+)$/,function(m){return 'இலக்கு: '+m[1]}],
[/^Mains written: (.+)$/,function(m){return 'எழுதிய Mains: '+m[1]}],
[/^Up (\d+) places?$/,function(m){return m[1]+' இடம் முன்னேற்றம்'}],
[/^Down (\d+) places?$/,function(m){return m[1]+' இடம் பின்னடைவு'}],
[/^Quizzes done: (.+)$/,function(m){return 'முடித்த quiz-கள்: '+m[1]}],
[/^of (\d+) tests?$/,function(m){return '/ '+m[1]+' டெஸ்ட்'}],
[/^of (\d+)$/,function(m){return '/ '+m[1]}],
[/^(\d+)% of your last (\d+) cleared ([\d.]+)%$/,function(m){return 'கடந்த '+m[2]+' டெஸ்ட்களில் '+m[1]+'% '+m[3]+'%-ஐத் தாண்டின'}],
[/^Best run (\d+) days? · (\d+) active days? in all$/,function(m){return 'அதிகபட்ச தொடர்: '+m[1]+' நாட்கள் · மொத்தம் '+m[2]+' செயல்பட்ட நாட்கள்'}],
[/^(.+) · (\d+) students in your batch took it$/,function(m){return m[1]+' · உங்கள் பேட்சில் '+m[2]+' மாணவர்கள் எழுதினர்'}],
[/^(\d+) friends? ha(?:s|ve) come through your link(?: · (\d+) joined)?\.$/,function(m){return 'உங்கள் லிங்க் வழியாக '+m[1]+' நண்பர்கள் வந்துள்ளனர்'+(m[2]?' · '+m[2]+' பேர் சேர்ந்தனர்':'')+'.'}],
[/^, your weakest section at ([\d.]+)% across (\d+) tests?\.$/,function(m){return ', உங்கள் பலவீனமான பகுதி: '+m[2]+' டெஸ்ட்களில் '+m[1]+'%.'}]
];
var lang='en';try{if(localStorage.getItem('lang')==='ta')lang='ta'}catch(e){}
var orig=new WeakMap(),done=new WeakMap(),phOrig=new WeakMap(),busy=false,btn;
function tr(s){if(T[s])return T[s];for(var i=0;i<RX.length;i++){var m=RX[i][0].exec(s);if(m){var r=RX[i][1](m);if(r)return r}}return null}
function node(n){
 var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|TITLE)$/.test(p.nodeName)||p===btn||(p.closest&&p.closest('[data-keep]')))return;
 var v=n.nodeValue;
 if(lang==='ta'){
  if(done.get(n)===v)return;
  var s=v.trim();if(!s)return;var t=tr(s);if(!t)return;
  if(p.nodeName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',s);
  if(p.nodeName==='OPTION')p.dataset.en=s;
  var out=v.replace(s,function(){return t});orig.set(n,v);done.set(n,out);n.nodeValue=out;
 }else if(done.get(n)===v&&orig.has(n)){n.nodeValue=orig.get(n);done.delete(n)}
}
function walk(root){
 if(root.nodeType===3){node(root);return}
 if(root.nodeType!==1)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,list=[];while((n=w.nextNode()))list.push(n);list.forEach(node);
 var els=root.querySelectorAll?root.querySelectorAll('[placeholder]'):[];
 Array.prototype.forEach.call(els,function(el){var ph=el.getAttribute('placeholder');
  if(lang==='ta'){if(PH[ph]){phOrig.set(el,ph);el.setAttribute('placeholder',PH[ph])}}else if(phOrig.has(el)){el.setAttribute('placeholder',phOrig.get(el));phOrig.delete(el)}});
}
function paint(){busy=true;document.documentElement.lang=lang==='ta'?'ta':'en';walk(document.body);if(btn)btn.textContent=lang==='ta'?'English':'தமிழ்';busy=false}
function start(){
 var back=document.querySelector('header.top .back');
 if(back){var sp=document.createElement('span');sp.style.cssText='display:flex;gap:10px;align-items:center;flex:none';back.style.whiteSpace='nowrap';var ttl=back.parentNode.querySelector('a');if(ttl&&ttl!==back){ttl.style.minWidth='0';ttl.style.overflowWrap='anywhere'}var st=document.createElement('style');st.textContent='@media(max-width:480px){header.top .in{padding:8px 12px;gap:4px 8px;flex-wrap:wrap}header.top img{height:28px}header.top a{font-size:14.5px;gap:8px}header.top .back{font-size:13px}#langBtn{padding:4px 10px!important;font-size:13px!important}}';document.head.appendChild(st);back.parentNode.insertBefore(sp,back);
  btn=document.createElement('button');btn.type='button';btn.id='langBtn';btn.setAttribute('aria-label','Switch language');
  btn.style.cssText='background:none;border:1px solid #ffffff66;color:#fff;border-radius:20px;padding:5px 14px;min-height:40px;font:600 14px Inter,sans-serif;cursor:pointer;white-space:nowrap';
  sp.appendChild(btn);sp.appendChild(back);
  btn.addEventListener('click',function(){lang=lang==='ta'?'en':'ta';try{localStorage.setItem('lang',lang)}catch(e){}paint()});}
 paint();
 new MutationObserver(function(ms){if(busy||lang!=='ta')return;busy=true;
  ms.forEach(function(m){if(m.type==='characterData')node(m.target);else Array.prototype.forEach.call(m.addedNodes,walk)});busy=false;
 }).observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
