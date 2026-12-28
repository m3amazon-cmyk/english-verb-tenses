// All lesson content. Edit the text here; app.js builds the page from it.
// tl = timeline drawing: d dots, b bars, x crosses, l labels. 0 = far past, 180 = now, 360 = far future.
// Practice questions: [sentence, [choices, correct one first], reason, Arabic reason]
const LESSONS = [
{id:"present-simple",t:"present",asp:"Simple",en:"Present simple",ar:"المضارع البسيط",c:["090","141"],
 f:"verb  /  verb + s",
 sum:"Habits, facts and timetables. It is true in general, not only now.",
 sumAr:"للعادات والحقائق والجداول الثابتة. الفعل صحيح بشكل عام، وليس الآن فقط.",
 tl:{d:[40,85,130,180,230,275,320],l:[[180,"again and again"]]},
 uses:[
 ["Habits and routines","العادات والروتين","I drink coffee every morning.","أشرب القهوة كل صباح."],
 ["Facts that are always true","الحقائق الثابتة","Water boils at 100°C.","يغلي الماء عند 100 درجة مئوية."],
 ["Timetables and schedules","المواعيد والجداول","The class starts at 9:00.","يبدأ الدرس الساعة التاسعة."],
 ["Feelings, opinions and states","المشاعر والآراء والحالات","She likes her job.","هي تحب عملها."]],
 sig:[["always","دائمًا"],["usually","عادةً"],["often","غالبًا"],["sometimes","أحيانًا"],["rarely","نادرًا"],["never","أبدًا"],["every day","كل يوم"],["on Mondays","أيام الاثنين"]],
 dif:"Arabic uses one present form for both a habit and an action now. English uses two different tenses. Arabic also has no word for am, is or are in a sentence like هو طبيب, so students often write \"He doctor\".",
 difAr:"في العربية نستخدم «يشرب» للعادة وللحظة الحالية معًا، أما الإنجليزية فتفرّق بينهما. وجملة «هو طبيب» لا فعل فيها بالعربية، لكن الإنجليزية تحتاج إلى is: He is a doctor.",
 rules:[["With he, she and it, add -s to the verb.","مع he / she / it نضيف s إلى الفعل."],["After don't, doesn't, do and does, use the base verb with no -s.","بعد don't / doesn't / do / does يأتي الفعل في المصدر بدون s."],["The verb be is special: am, is, are. It does not use do or does.","فعل الكينونة be له أشكال خاصة: am / is / are، ولا نستخدم معه do أو does."]],
 mis:[["He work in a bank.","He works in a bank.","he, she, it + -s","نضيف s مع he / she / it"],["She doesn't likes tea.","She doesn't like tea.","The -s is already in doesn't.","حرف s موجود في doesn't فلا نكرره"],["My brother a doctor.","My brother is a doctor.","English needs a verb in every sentence.","كل جملة إنجليزية تحتاج إلى فعل"],["I am agree.","I agree.","Agree is already a verb.","كلمة agree فعل، فلا نضيف am"]],
 tip:"Ask one question: every day, or now? If students say every day, it is the present simple.",
 tipAr:"اسأل الطلاب: كل يوم أم الآن؟ إذا كانت الإجابة «كل يوم» فالزمن مضارع بسيط.",
 q:[["My father ___ in a hospital.",["works","work","working"],"My father = he, so add -s.","My father تعني he، لذلك نضيف s."],
 ["They ___ meat.",["don't eat","doesn't eat","aren't eat"],"They takes don't + base verb.","مع they نستخدم don't والفعل في المصدر."],
 ["___ Noura live in Salmiya?",["Does","Do","Is"],"Noura = she, and live is the main verb, so use Does.","Noura تعني she، والفعل الرئيسي live، لذلك نستخدم Does."],
 ["He ___ late for class.",["is always","always is","always"],"The adverb goes after be.","ظرف التكرار يأتي بعد فعل be."],
 ["The bus ___ at 7:00 every day.",["leaves","leave","is leave"],"The bus = it, and this is a timetable.","The bus تعني it، وهذا موعد ثابت."]]},

{id:"present-continuous",t:"present",asp:"Continuous",en:"Present continuous",alt:"also called present progressive",ar:"المضارع المستمر",c:["090","141"],
 f:"am / is / are  +  verb-ing",
 sum:"An action in progress now, or around now.",
 sumAr:"لفعل يحدث الآن أو في هذه الفترة.",
 tl:{b:[[135,225]],l:[[180,"in progress now"]]},
 uses:[
 ["Happening at this moment","يحدث في هذه اللحظة","Be quiet. The baby is sleeping.","اهدأ. الطفل نائم."],
 ["Happening around now, not only this second","يحدث في هذه الفترة","I am reading a good book this week.","أقرأ كتابًا جيدًا هذا الأسبوع."],
 ["Temporary situations","المواقف المؤقتة","He is living with his uncle for a month.","يسكن مع عمه لمدة شهر."],
 ["Plans that are already arranged","خطط مستقبلية تم ترتيبها","We are meeting Ali tomorrow at 5:00.","سنقابل عليًّا غدًا الساعة الخامسة."]],
 sig:[["now","الآن"],["right now","الآن حالًا"],["at the moment","في هذه اللحظة"],["today","اليوم"],["this week","هذا الأسبوع"],["these days","هذه الأيام"],["Look!","انظر!"],["Listen!","استمع!"]],
 dif:"Arabic needs one word: يكتب. English needs two parts: is + writing. If one part is missing, the sentence is wrong.",
 difAr:"العربية تستخدم كلمة واحدة: «يكتب». أما الإنجليزية فتحتاج إلى جزأين: is + writing. إذا نقص جزء فالجملة خاطئة.",
 rules:[["You need both parts: be and -ing.","نحتاج إلى الجزأين معًا: be و ing."],["For the negative, put not after am, is or are.","في النفي نضع not بعد am / is / are."],["Some verbs are not normally used with -ing: know, want, need, like, love, believe, understand.","بعض الأفعال لا تأخذ ing عادةً، مثل know و want و need و like و understand."]],
 mis:[["She cooking now.","She is cooking now.","The verb be is missing.","فعل be ناقص"],["They are play football.","They are playing football.","The -ing is missing.","نهاية ing ناقصة"],["I am needing help.","I need help.","Need is a state, not an action.","need فعل حالة وليس حركة"],["He is writeing.","He is writing.","Drop the final e.","نحذف حرف e الأخير"]],
 tip:"Mime an action, such as drinking or writing, and ask: What am I doing? Students must use both parts in the answer.",
 tipAr:"مثّل حركة أمام الطلاب واسأل: What am I doing? ويجب أن يستخدم الطالب الجزأين في الإجابة.",
 q:[["Look! It ___.",["is raining","rains","raining"],"Look! shows it is happening now.","كلمة Look تدل على أن الفعل يحدث الآن."],
 ["I ___ TV at the moment.",["am not watching","don't watching","not watch"],"am + not + -ing","النفي: am ثم not ثم الفعل مع ing."],
 ["___ your friends studying now?",["Are","Do","Is"],"Your friends = they, so use Are.","your friends تعني they، لذلك نستخدم Are."],
 ["I ___ this question. Can you help me?",["don't understand","am not understanding","not understanding"],"Understand is a state verb.","understand فعل حالة فلا يأخذ ing هنا."],
 ["We ___ dinner with Huda tomorrow night. It is all arranged.",["are having","have","having"],"An arranged plan can use the present continuous.","الخطة المرتبة يمكن أن تأتي في المضارع المستمر."]]},

{id:"past-simple",t:"past",asp:"Simple",en:"Past simple",ar:"الماضي البسيط",c:["090","141"],
 f:"verb + ed  /  irregular V2",
 sum:"An action that finished at a time in the past.",
 sumAr:"لفعل حدث وانتهى في وقت محدد في الماضي.",
 tl:{x:[80],l:[[80,"finished"]]},
 uses:[
 ["Finished actions","أفعال انتهت","I visited my uncle yesterday.","زرت عمي أمس."],
 ["Actions one after another","أحداث متتالية","He got up, dressed and left.","استيقظ ولبس ثم خرج."],
 ["Past habits and past states","عادات وحالات في الماضي","We lived in Jahra when I was young.","عشنا في الجهراء عندما كنت صغيرًا."]],
 sig:[["yesterday","أمس"],["last week","الأسبوع الماضي"],["two days ago","قبل يومين"],["in 2019","في عام 2019"],["when I was young","عندما كنت صغيرًا"],["this morning","هذا الصباح"]],
 dif:"In Arabic, لم is followed by a present form: لم يذهب, not لم ذهب. English is similar: after didn't, the verb goes back to the base form.",
 difAr:"نقول «لم يذهب» ولا نقول «لم ذهب». الإنجليزية تشبه ذلك: بعد didn't يعود الفعل إلى المصدر: didn't go وليس didn't went.",
 rules:[["Regular verbs add -ed. Irregular verbs change, so learn them by heart.","الأفعال المنتظمة تأخذ ed، والشاذة تتغير ويجب حفظها."],["The form is the same for every subject: I went, she went, they went.","شكل الفعل واحد مع كل الضمائر."],["The verb be is was or were. Do not use did with it.","ماضي be هو was أو were، ولا نستخدم معه did."]],
 mis:[["He didn't went.","He didn't go.","The past is already in didn't.","الماضي موجود في didn't"],["I buyed a car.","I bought a car.","Buy is irregular.","buy فعل شاذ"],["They was late.","They were late.","they + were","مع they نستخدم were"],["I was go to Dubai.","I went to Dubai.","Do not put was before a base verb.","لا نضع was قبل الفعل المجرد"]],
 tip:"Write yesterday on the board. Students tell you three true things they did, then three they didn't do.",
 tipAr:"اكتب yesterday على السبورة، واطلب من كل طالب ثلاث جمل عما فعله وثلاث جمل عما لم يفعله.",
 q:[["She ___ a new phone last week.",["bought","buyed","buys"],"Last week is finished, and buy is irregular.","last week وقت انتهى، و buy فعل شاذ."],
 ["We ___ the film.",["didn't see","didn't saw","weren't see"],"didn't + base verb","بعد didn't يأتي المصدر."],
 ["___ you study last night?",["Did","Do","Were"],"Last night is past, and study is the main verb.","last night ماضٍ، والفعل الرئيسي study."],
 ["The students ___ tired yesterday.",["were","was","did"],"The students = they, so use were.","The students تعني they، لذلك نستخدم were."],
 ["The car ___ near the house and two men got out.",["stopped","stoped","was stop"],"Stop doubles the p before -ed.","نضاعف حرف p قبل ed."]]},

{id:"past-continuous",t:"past",asp:"Continuous",en:"Past continuous",alt:"also called past progressive",ar:"الماضي المستمر",c:["141"],
 f:"was / were  +  verb-ing",
 sum:"An action that was in progress at a moment in the past.",
 sumAr:"لفعل كان مستمرًا في لحظة معينة في الماضي.",
 tl:{b:[[40,130]],x:[85],l:[[85,"in progress at 8:00"]]},
 uses:[
 ["In progress at a past time","مستمر في وقت محدد في الماضي","At 8:00 last night, I was studying.","في الثامنة مساء أمس كنت أدرس."],
 ["A long action interrupted by a short one","فعل طويل قاطعه فعل قصير","I was sleeping when the phone rang.","كنت نائمًا عندما رنّ الهاتف."],
 ["Two long actions at the same time","فعلان مستمران في الوقت نفسه","While I was cooking, he was cleaning.","بينما كنت أطبخ كان هو ينظف."],
 ["Background in a story","وصف الخلفية في قصة","It was raining and people were running.","كان المطر يهطل والناس يركضون."]],
 sig:[["while","بينما"],["when + past simple","عندما"],["at 8:00 last night","الثامنة مساء أمس"],["at this time yesterday","في مثل هذا الوقت أمس"],["all evening","طوال المساء"]],
 dif:"This tense is close to كان + present verb: كان يدرس = he was studying. Be careful: كان يدرس can also mean he used to study, and that is not this tense.",
 difAr:"هذا الزمن قريب من «كان + الفعل المضارع»: كان يدرس = was studying. لكن انتبه: إذا كانت «كان يدرس» تعني عادة قديمة، نستخدم used to study.",
 rules:[["I, he, she, it + was. You, we, they + were.","was مع I / he / she / it، و were مع you / we / they."],["Long action = past continuous. Short action = past simple.","الفعل الطويل: ماضٍ مستمر. الفعل القصير: ماضٍ بسيط."],["State verbs normally stay in the past simple: I knew, not I was knowing.","أفعال الحالة تبقى عادةً في الماضي البسيط: knew."]],
 mis:[["While I cooking, he called.","While I was cooking, he called.","The verb was is missing.","الفعل was ناقص"],["They was talking.","They were talking.","they + were","مع they نستخدم were"],["I was falling when I was running.","I fell when I was running.","The fall is the short action.","السقوط هو الفعل القصير"]],
 tip:"Draw a long line for the long action. Put an X on it for the short action. Students say which verb is the line and which is the X.",
 tipAr:"ارسم خطًا طويلًا للفعل المستمر وعلامة X للفعل القصير، ثم اسأل: أي فعل هو الخط وأي فعل هو X؟",
 q:[["I ___ when the lights went out.",["was reading","am reading","were reading"],"I + was, and reading is the long action.","القراءة هي الفعل الطويل، ومع I نستخدم was."],
 ["While we were walking, we ___ a snake.",["saw","were seeing","see"],"Seeing the snake is the short action.","رؤية الثعبان هي الفعل القصير."],
 ["At 9:00 last night, the children ___.",["weren't sleeping","wasn't sleeping","didn't sleeping"],"The children = they, so use weren't.","The children تعني they، لذلك نستخدم weren't."],
 ["What ___ you doing at 6:00 yesterday?",["were","was","did"],"you + were + -ing","مع you نستخدم were."],
 ["He ___ his leg while he was playing football.",["broke","was breaking","breaks"],"Breaking a leg is the short action.","كسر الساق حدث قصير."]]},

{id:"present-perfect",t:"present",asp:"Perfect",en:"Present perfect",ar:"المضارع التام",c:["141"],
 f:"have / has  +  V3",
 sum:"The past connected to now. Either it still continues, or the time is not given and the result matters.",
 sumAr:"ماضٍ له علاقة بالحاضر: إما ما زال مستمرًا، أو حدث دون ذكر الوقت والنتيجة مهمة الآن.",
 tl:{b:[[70,180]],l:[[70,"started"],[215,"still true"]]},
 uses:[
 ["Started in the past and still true","بدأ في الماضي وما زال مستمرًا","She has lived here since 2015.","تعيش هنا منذ عام 2015."],
 ["Life experience, with no time given","تجربة في الحياة دون ذكر الوقت","I have visited London twice.","زرت لندن مرتين."],
 ["A past action with a result now","فعل ماضٍ نتيجته ظاهرة الآن","I have lost my key.","أضعت مفتاحي (وهو ليس معي الآن)."],
 ["Recent news","أخبار حديثة","They have just arrived.","وصلوا للتو."]],
 sig:[["for two years","منذ سنتين (مدة)"],["since 2015","منذ 2015 (بداية)"],["just","للتو"],["already","بالفعل"],["yet","بعد (مع النفي والسؤال)"],["ever","من قبل (في السؤال)"],["never","أبدًا"],["so far","حتى الآن"]],
 dif:"Arabic often uses the present for an action that continues: أعيش هنا منذ 2015. Students translate it word for word and write \"I live here since 2015\". Also, منذ has two translations: for + a length of time, since + a starting point.",
 difAr:"نقول بالعربية «أعيش هنا منذ 2015» بالمضارع، فيكتب الطالب I live here since وهذا خطأ. وكلمة «منذ» لها ترجمتان: for مع المدة (منذ سنتين)، و since مع نقطة البداية (منذ 2015).",
 rules:[["he, she, it + has. All other subjects + have.","has مع he / she / it، و have مع الباقي."],["Use V3, not V2: has gone, not has went.","نستخدم التصريف الثالث V3 وليس V2."],["Do not use it with a finished time, such as yesterday or in 2010.","لا نستخدمه مع وقت انتهى مثل yesterday أو in 2010."]],
 mis:[["I live here since 2010.","I have lived here since 2010.","It started in the past and continues.","بدأ في الماضي وما زال مستمرًا"],["She has went home.","She has gone home.","Use V3.","نستخدم V3"],["I have seen him yesterday.","I saw him yesterday.","Yesterday is a finished time.","yesterday وقت انتهى"],["since three years","for three years","for + length of time","for مع المدة"]],
 tip:"Ask: is there a finished time in the sentence? Yes = past simple. No = present perfect. Note: American speakers also say I already ate.",
 tipAr:"اسأل: هل في الجملة وقت انتهى؟ نعم = ماضٍ بسيط. لا = مضارع تام.",
 q:[["We ___ each other for ten years.",["have known","know","are knowing"],"It started ten years ago and is still true.","بدأ قبل عشر سنوات وما زال مستمرًا."],
 ["He ___ his homework yet.",["hasn't finished","hasn't finish","haven't finished"],"he + hasn't + V3","مع he نستخدم hasn't ثم V3."],
 ["I have worked here ___ Monday.",["since","for","from"],"Monday is the starting point.","Monday نقطة البداية، لذلك since."],
 ["Maryam ___ to Dubai last month.",["went","has gone","has went"],"Last month is finished, so use the past simple.","last month وقت انتهى، لذلك ماضٍ بسيط."],
 ["Have you ever ___ sushi?",["eaten","ate","eat"],"have + V3: eat, ate, eaten","بعد have يأتي V3 وهو eaten."]]},

{id:"future-simple",t:"future",asp:"Simple",en:"Future simple",alt:"will, and other ways to talk about the future",ar:"المستقبل البسيط",c:["141"],
 f:"will  +  base verb",
 sum:"Future facts, predictions, promises and decisions made now.",
 sumAr:"للحقائق المستقبلية والتوقعات والوعود والقرارات اللحظية.",
 tl:{x:[280],l:[[280,"tomorrow"]]},
 uses:[
 ["Future facts","حقائق مستقبلية","The shop will open at 9:00 tomorrow.","سيفتح المحل الساعة التاسعة غدًا."],
 ["Predictions","توقعات","I think it will rain.","أعتقد أنها ستمطر."],
 ["Decisions made at this moment","قرار في لحظة الكلام","The phone is ringing. I'll answer it.","الهاتف يرن. سأجيب."],
 ["Promises and offers","وعود وعروض","I will help you after class.","سأساعدك بعد الدرس."],
 ["For a plan you already have, use be going to","للخطة الموجودة مسبقًا نستخدم be going to","We are going to travel in June.","سنسافر في يونيو (نحن نخطط لذلك)."]],
 sig:[["tomorrow","غدًا"],["next week","الأسبوع القادم"],["soon","قريبًا"],["in two days","بعد يومين"],["I think","أعتقد"],["probably","على الأرجح"]],
 dif:"will is like سـ or سوف, and won't is like لن. After will, the verb never changes.",
 difAr:"will تشبه «سـ» أو «سوف»، و won't تشبه «لن». بعد will لا يتغير الفعل أبدًا.",
 rules:[["Use will with every subject. There is no wills.","نستخدم will مع كل الضمائر، ولا نقول wills."],["After will, use the base verb: no to, no -s, no -ing.","بعد will يأتي المصدر بدون to أو s أو ing."],["be going to = am, is or are + going to + base verb: She is going to travel. She isn't going to travel. Is she going to travel?","تركيب be going to هو am / is / are ثم going to ثم المصدر."],["After when, if, before and after, use the present: when he comes, not when he will come.","بعد when / if / before / after نستخدم المضارع حتى لو كان المعنى مستقبلًا."]],
 mis:[["He will goes.","He will go.","Base verb after will.","بعد will يأتي المصدر"],["I will to call you.","I will call you.","No to after will.","لا نضع to بعد will"],["When he will come, we will eat.","When he comes, we will eat.","Use the present after when.","بعد when نستخدم المضارع"]],
 tip:"Teach the three choices together: I'll help you (decided now), I'm going to travel (my plan), I'm meeting him at 5:00 (arranged).",
 tipAr:"درّس الثلاثة معًا: I'll قرار الآن، I'm going to خطة، I'm meeting موعد مرتب.",
 q:[["It ___ hot tomorrow.",["will be","will is","wills be"],"will + base verb be","بعد will يأتي المصدر be."],
 ["They ___ us next summer.",["won't visit","won't to visit","don't will visit"],"won't + base verb","won't ثم المصدر."],
 ["I will call you when I ___ home.",["get","will get","got"],"After when, use the present.","بعد when نستخدم المضارع."],
 ["Look at those black clouds! It ___.",["is going to rain","rains","rained"],"We can see the evidence now, so use be going to.","يوجد دليل أمامنا الآن، لذلك be going to."],
 ["___ the bank open on Sunday?",["Will","Wills","Are"],"Will goes before the subject in a question.","في السؤال نضع Will قبل الفاعل."]]},

{id:"past-perfect",t:"past",asp:"Perfect",en:"Past perfect",ar:"الماضي التام",c:[],
 f:"had  +  V3",
 sum:"The earlier of two past actions.",
 sumAr:"للحدث الأسبق بين حدثين في الماضي.",
 tl:{x:[50,125],l:[[50,"first"],[125,"second"]]},
 uses:[
 ["One past action before another","حدث في الماضي سبق حدثًا آخر","The train had left when we arrived.","كان القطار قد غادر عندما وصلنا."],
 ["The reason for a past result","سبب نتيجة في الماضي","He was tired because he hadn't slept.","كان متعبًا لأنه لم يكن قد نام."],
 ["Experience up to a past moment","تجربة حتى لحظة في الماضي","Before 2020, I had never taught online.","قبل 2020 لم أكن قد درّست عبر الإنترنت."]],
 sig:[["before","قبل"],["after","بعد"],["by the time","بحلول الوقت الذي"],["already","بالفعل"],["when","عندما"],["until then","حتى ذلك الوقت"]],
 dif:"This tense is close to كان قد: كان القطار قد غادر = the train had left.",
 difAr:"هذا الزمن قريب جدًا من «كان قد»: كان القطار قد غادر = The train had left.",
 rules:[["had is the same for every subject.","had واحدة مع جميع الضمائر."],["The first action takes had + V3. The second takes the past simple.","الحدث الأول: had + V3. الحدث الثاني: ماضٍ بسيط."],["With before or after, the order is already clear, so the past simple is often enough.","مع before و after الترتيب واضح، لذلك يكفي الماضي البسيط غالبًا."]],
 mis:[["The film had started when we had arrived.","The film had started when we arrived.","Only the first action needs had.","الحدث الأول فقط يحتاج إلى had"],["She had wrote it.","She had written it.","Use V3.","نستخدم V3"],["I had seen him yesterday.","I saw him yesterday.","One past action = past simple.","حدث واحد فقط = ماضٍ بسيط"]],
 tip:"Write two events on two cards. Students put them in order, then add had to the first card.",
 tipAr:"اكتب حدثين على بطاقتين، ودع الطلاب يرتبونهما ثم يضيفون had إلى الحدث الأول.",
 q:[["When we got to the airport, the plane ___ already ___.",["had / left","has / left","had / leave"],"The plane left first, before we got there.","الطائرة غادرت أولًا."],
 ["He failed because he ___.",["hadn't studied","hasn't studied","hadn't study"],"Not studying came first.","عدم الدراسة حدث أولًا."],
 ["By the time I called, she ___ to bed.",["had gone","had went","has gone"],"had + V3: go, went, gone","had ثم V3 وهو gone."],
 ["I ___ him last Friday.",["met","had met","have met"],"There is only one past action, with a finished time.","يوجد حدث واحد فقط مع وقت محدد."],
 ["___ you ever flown before that trip?",["Had","Have","Did"],"The question is about a time before a past trip.","السؤال عن وقت قبل رحلة في الماضي."]]},

{id:"present-perfect-continuous",t:"present",asp:"Perfect continuous",en:"Present perfect continuous",ar:"المضارع التام المستمر",c:[],
 f:"have / has  +  been  +  verb-ing",
 sum:"An action that started in the past and has continued until now. The length of time matters.",
 sumAr:"لفعل بدأ في الماضي واستمر حتى الآن، مع التركيز على المدة.",
 tl:{b:[[70,205]],l:[[70,"started"],[225,"still going"]]},
 uses:[
 ["How long something has continued","مدة استمرار الفعل","I have been waiting for an hour.","أنتظر منذ ساعة."],
 ["A recent action with a result you can see","فعل حديث نتيجته ظاهرة","You're wet. Have you been swimming?","أنت مبلل. هل كنت تسبح؟"],
 ["Repeated actions until now","فعل متكرر حتى الآن","She has been calling me all day.","تتصل بي طوال اليوم."]],
 sig:[["for an hour","منذ ساعة"],["since this morning","منذ الصباح"],["all day","طوال اليوم"],["How long...?","منذ متى؟"],["recently","مؤخرًا"],["lately","في الفترة الأخيرة"]],
 dif:"Arabic uses the simple present: أنتظر منذ ساعة. English needs three parts: have + been + waiting.",
 difAr:"نقول بالعربية «أنتظر منذ ساعة» بالمضارع فقط. أما الإنجليزية فتحتاج إلى ثلاثة أجزاء: have + been + waiting.",
 rules:[["You need all three parts: have or has, been, verb-ing.","نحتاج إلى الأجزاء الثلاثة كلها."],["Use it for how long. Use the present perfect for how many.","نستخدمه مع المدة (كم الوقت)، ونستخدم المضارع التام مع العدد (كم مرة)."],["Do not use it with state verbs: I have known him, not I have been knowing him.","لا نستخدمه مع أفعال الحالة مثل know."]],
 mis:[["I am waiting since an hour.","I have been waiting for an hour.","It started in the past, and an hour is a length.","بدأ في الماضي، والساعة مدة"],["She has been work here.","She has been working here.","The -ing is missing.","نهاية ing ناقصة"],["I have been writing three emails.","I have written three emails.","A finished number = present perfect.","عدد مكتمل = مضارع تام"]],
 tip:"Compare: I have been reading (how long?) and I have read 50 pages (how many?).",
 tipAr:"قارن بين I have been reading (كم المدة؟) و I have read 50 pages (كم العدد؟).",
 q:[["He ___ for three hours.",["has been studying","is studying","has been study"],"for three hours tells how long until now.","for three hours تبين المدة حتى الآن."],
 ["How long ___ you been learning English?",["have","are","did"],"have + been + -ing","have ثم been ثم ing."],
 ["I ___ her since 2010.",["have known","have been knowing","am knowing"],"Know is a state verb.","know فعل حالة فلا يأخذ ing."],
 ["She ___ five letters today.",["has written","has been writing","is written"],"Five is a finished number.","العدد خمسة مكتمل، لذلك مضارع تام."],
 ["The ground is wet. It ___.",["has been raining","has been rain","is been raining"],"We see the result of a recent action.","نرى نتيجة فعل حديث."]]},

{id:"past-perfect-continuous",t:"past",asp:"Perfect continuous",en:"Past perfect continuous",ar:"الماضي التام المستمر",c:[],
 f:"had  +  been  +  verb-ing",
 sum:"An action that had continued for some time before another past moment.",
 sumAr:"لفعل استمر مدة قبل لحظة أخرى في الماضي.",
 tl:{b:[[30,115]],x:[120],l:[[55,"for an hour"],[135,"then"]]},
 uses:[
 ["How long before a past moment","المدة قبل لحظة في الماضي","We had been waiting for an hour when the bus came.","كنا ننتظر منذ ساعة عندما جاء الباص."],
 ["The cause of a past result","سبب نتيجة في الماضي","His eyes were red because he had been crying.","كانت عيناه حمراوين لأنه كان يبكي."]],
 sig:[["for two hours when...","منذ ساعتين عندما..."],["since","منذ"],["before","قبل"],["How long had...?","كم من الوقت كان...؟"]],
 dif:"Arabic says كنا ننتظر منذ ساعة عندما. English adds had been to show that the action started before the second one.",
 difAr:"نقول «كنا ننتظر منذ ساعة عندما جاء الباص». الإنجليزية تستخدم had been waiting لتبين أن الانتظار بدأ قبل وصول الباص.",
 rules:[["had been + -ing is the same for every subject.","had been + ing واحدة مع جميع الضمائر."],["Use it when there is a length of time before another past action.","نستخدمه عند ذكر مدة قبل حدث آخر في الماضي."],["With no length of time, the past continuous is usually better.","إذا لم تذكر المدة فالماضي المستمر أفضل غالبًا."]],
 mis:[["I was waiting for an hour when he came.","I had been waiting for an hour when he came.","Show the time before he came.","نبين المدة التي سبقت وصوله"],["She had been study all night.","She had been studying all night.","The -ing is missing.","نهاية ing ناقصة"],["He had been knowing Ali for years.","He had known Ali for years.","Know is a state verb.","know فعل حالة"]],
 tip:"Start from the present: I have been waiting. Then move the whole story to yesterday: have becomes had.",
 tipAr:"ابدأ بالحاضر: I have been waiting، ثم انقل القصة إلى الأمس فتصبح have = had.",
 q:[["They ___ for two hours when the rain started.",["had been playing","have been playing","had been play"],"A length of time before a past action.","مدة قبل حدث في الماضي."],
 ["She was tired because she ___ all day.",["had been working","has been working","is working"],"Was tired is past, so use had.","was tired ماضٍ، لذلك نستخدم had."],
 ["How long ___ you been waiting when I called?",["had","have","were"],"when I called is in the past.","when I called في الماضي، لذلك had."],
 ["He ___ her for years before they worked together.",["had known","had been knowing","has known"],"Know is a state verb.","know فعل حالة فلا يأخذ ing."]]},

{id:"future-continuous",t:"future",asp:"Continuous",en:"Future continuous",ar:"المستقبل المستمر",c:[],
 f:"will  +  be  +  verb-ing",
 sum:"An action that will be in progress at a future moment.",
 sumAr:"لفعل سيكون مستمرًا في لحظة معينة في المستقبل.",
 tl:{b:[[230,330]],x:[280],l:[[280,"in progress at 8:00"]]},
 uses:[
 ["In progress at a future time","مستمر في وقت محدد في المستقبل","At 8:00 tomorrow, I will be driving to work.","في الثامنة غدًا سأكون في الطريق إلى العمل أقود السيارة."],
 ["Something that will happen as a normal plan","شيء سيحدث ضمن الخطة المعتادة","I'll be seeing Ali tomorrow, so I can ask him.","سأرى عليًّا غدًا، لذلك يمكنني أن أسأله."],
 ["A polite question about plans","سؤال مهذب عن الخطط","Will you be using the car tonight?","هل ستستخدم السيارة الليلة؟"]],
 sig:[["at 8:00 tomorrow","الثامنة غدًا"],["this time next week","في مثل هذا الوقت الأسبوع القادم"],["all day tomorrow","طوال يوم غد"],["when you arrive","عندما تصل"]],
 dif:"The nearest Arabic is سأكون + a word that shows an action in progress. English always needs will be + -ing.",
 difAr:"أقرب معنى بالعربية هو «سأكون + حال»، مثل «سأكون نائمًا». أما الإنجليزية فتحتاج دائمًا إلى will be + ing.",
 rules:[["will be never changes: I will be, he will be, they will be.","will be لا تتغير مع أي ضمير."],["Use be, not am, is or are, after will.","بعد will نستخدم be وليس am / is / are."],["Do not use it with state verbs: you will know.","لا نستخدمه مع أفعال الحالة."]],
 mis:[["I will driving at 8:00.","I will be driving at 8:00.","The word be is missing.","كلمة be ناقصة"],["She will is sleeping.","She will be sleeping.","Use be after will.","بعد will نستخدم be"],["When you will arrive, I will be sleeping.","When you arrive, I will be sleeping.","Use the present after when.","بعد when نستخدم المضارع"]],
 tip:"Students write tomorrow's schedule. Partners ask: What will you be doing at 6:00?",
 tipAr:"يكتب كل طالب جدوله ليوم غد، ثم يسأل زميله: What will you be doing at 6:00?",
 q:[["This time next week, we ___ on the beach.",["will be sitting","will sitting","are sit"],"will + be + -ing","will ثم be ثم ing."],
 ["Don't call at 10:00. I ___.",["will be sleeping","will be sleep","will sleeping"],"The action will be in progress at 10:00.","الفعل سيكون مستمرًا في العاشرة."],
 ["___ you be working tomorrow evening?",["Will","Are","Do"],"Will goes before the subject.","نضع Will قبل الفاعل."],
 ["When you ___, I will be waiting outside.",["arrive","will arrive","arrived"],"Use the present after when.","بعد when نستخدم المضارع."]]},

{id:"future-perfect",t:"future",asp:"Perfect",en:"Future perfect",ar:"المستقبل التام",c:[],
 f:"will  +  have  +  V3",
 sum:"An action that will be finished before a future time.",
 sumAr:"لفعل سيكتمل قبل وقت معين في المستقبل.",
 tl:{x:[245],b:[],l:[[245,"finished"],[315,"by 8:00"]],m:[315]},
 uses:[
 ["Finished before a future deadline","ينتهي قبل موعد في المستقبل","I will have finished the report by Thursday.","سأكون قد أنهيت التقرير بحلول يوم الخميس."],
 ["A length of time completed at a future point","مدة تكتمل عند نقطة في المستقبل","By June, we will have lived here for ten years.","بحلول يونيو سنكون قد عشنا هنا عشر سنوات."]],
 sig:[["by Thursday","بحلول الخميس"],["by 2030","بحلول 2030"],["by the time you arrive","بحلول وقت وصولك"],["before next week","قبل الأسبوع القادم"]],
 dif:"This tense is close to سيكون قد: سأكون قد أنهيت = I will have finished.",
 difAr:"هذا الزمن قريب من «سيكون قد»: سأكون قد أنهيت = I will have finished.",
 rules:[["Always have, never has, after will.","بعد will نستخدم have دائمًا ولا نستخدم has."],["by = at or before that time. until = up to that time.","by تعني «بحلول»، و until تعني «حتى»."],["After by the time, use the present simple.","بعد by the time نستخدم المضارع البسيط."]],
 mis:[["She will has finished.","She will have finished.","Use have after will.","بعد will نستخدم have"],["I will have finish.","I will have finished.","Use V3.","نستخدم V3"],["I will have finished until Friday.","I will have finished by Friday.","A deadline uses by.","الموعد النهائي مع by"]],
 tip:"Ask: What will you have done by the end of this semester? Students write three sentences.",
 tipAr:"اسأل: What will you have done by the end of this semester? ويكتب كل طالب ثلاث جمل.",
 q:[["By 10:00, they ___ dinner.",["will have finished","will has finished","will have finish"],"will + have + V3","will ثم have ثم V3."],
 ["I will have read the book ___ Sunday.",["by","until","since"],"Sunday is the deadline.","Sunday هو الموعد النهائي، لذلك by."],
 ["By the time you arrive, we ___.",["will have left","will have leave","have left"],"We leave before you arrive in the future.","سنغادر قبل وصولك في المستقبل."],
 ["She ___ the exam by then. It is too long.",["won't have finished","won't has finished","doesn't have finished"],"won't + have + V3","won't ثم have ثم V3."]]},

{id:"future-perfect-continuous",t:"future",asp:"Perfect continuous",en:"Future perfect continuous",ar:"المستقبل التام المستمر",c:[],
 f:"will  +  have  +  been  +  verb-ing",
 sum:"How long an action will have continued at a future moment. This tense is rare.",
 sumAr:"لبيان مدة استمرار فعل عند لحظة في المستقبل. هذا الزمن نادر الاستخدام.",
 tl:{b:[[130,315]],m:[315],l:[[130,"started"],[315,"by then"]]},
 uses:[
 ["The length of an action at a future point","مدة الفعل عند نقطة في المستقبل","By May, I will have been teaching for five years.","بحلول مايو سأكون قد أمضيت خمس سنوات في التدريس."],
 ["The cause of a future result","سبب نتيجة في المستقبل","He'll be tired because he will have been driving all day.","سيكون متعبًا لأنه سيكون قد قاد السيارة طوال اليوم."]],
 sig:[["by May ... for five years","بحلول مايو ... لمدة خمس سنوات"],["by the time ... for","بحلول الوقت الذي ... لمدة"],["by then","بحلول ذلك الوقت"]],
 dif:"Arabic uses a verb such as أمضى (spent time): سأكون قد أمضيت ساعة وأنا أكتب.",
 difAr:"نستخدم بالعربية فعلًا مثل «أمضى»: سأكون قد أمضيت ساعة وأنا أكتب = I will have been writing for an hour.",
 rules:[["You need two times: by (when) and for (how long).","نحتاج إلى وقتين: by (متى) و for (كم المدة)."],["The four parts never change: will have been + -ing.","الأجزاء الأربعة لا تتغير: will have been + ing."],["Students only need to recognize it. They rarely need to use it.","يكفي أن يتعرف عليه الطالب، فنادرًا ما يحتاج إلى استخدامه."]],
 mis:[["By May, I will be teaching for five years.","By May, I will have been teaching for five years.","by + for needs will have been.","وجود by مع for يحتاج إلى will have been"],["She will has been working.","She will have been working.","Use have after will.","بعد will نستخدم have"]],
 tip:"Teach it last, with the students' own lives: By next June, how long will you have been studying English?",
 tipAr:"درّسه في النهاية بمثال من حياة الطلاب: By next June, how long will you have been studying English?",
 q:[["By 6:00, we ___ for ten hours.",["will have been driving","will be driving","will have been drive"],"by + for = will have been + -ing","by مع for تعني will have been + ing."],
 ["By next year, she ___ here for a decade.",["will have been working","will has been working","is working"],"Use have after will.","بعد will نستخدم have."],
 ["By June, I will have been studying ___ four years.",["for","since","by"],"Four years is a length of time.","four years مدة، لذلك for."]]}
];

// Pairs that students mix up: [lesson a, lesson b, question to ask, Arabic, [example a, Arabic], [example b, Arabic]]
const PAIRS = [
["present-simple","present-continuous","Every day, or now?","كل يوم أم الآن؟",["He drinks tea every day.","يشرب الشاي كل يوم."],["He is drinking tea now.","يشرب الشاي الآن."]],
["past-simple","present-perfect","Is there a finished time?","هل يوجد وقت انتهى؟",["I lived there for two years.","عشت هناك سنتين (وانتهى)."],["I have lived here for two years.","أعيش هنا منذ سنتين (وما زلت)."]],
["past-simple","past-continuous","Which action is short, and which is long?","أي فعل قصير وأي فعل طويل؟",["The phone rang.","رنّ الهاتف (قصير)."],["I was sleeping.","كنت نائمًا (طويل)."]],
["past-simple","past-perfect","Which action came first?","أي حدث وقع أولًا؟",["We arrived.","وصلنا (ثانيًا)."],["The train had left.","كان القطار قد غادر (أولًا)."]],
["present-perfect","present-perfect-continuous","How many, or how long?","كم العدد أم كم المدة؟",["I have written three emails.","كتبت ثلاث رسائل."],["I have been writing for an hour.","أكتب منذ ساعة."]],
["future-simple","future-perfect","Done at that time, or before it?","في ذلك الوقت أم قبله؟",["I will finish on Friday.","سأنتهي يوم الجمعة."],["I will have finished by Friday.","سأكون قد انتهيت بحلول الجمعة."]]
];

const SPELL = [
["Add -s (he, she, it)","إضافة s",[["Most verbs","work, works"],["Ends in -s, -sh, -ch, -x, -o","watch, watches; go, goes"],["Consonant + y","study, studies"],["Vowel + y","play, plays"],["Irregular","have, has"]]],
["Add -ing","إضافة ing",[["Most verbs","read, reading"],["Ends in -e","write, writing"],["Short vowel + one consonant","run, running; stop, stopping"],["Ends in -ie","lie, lying"],["Ends in -y","study, studying"]]],
["Add -ed","إضافة ed",[["Most verbs","work, worked"],["Ends in -e","live, lived"],["Consonant + y","study, studied"],["Vowel + y","play, played"],["Short vowel + one consonant","stop, stopped"]]]
];

const STATES = [["Thinking","التفكير","know, believe, understand, remember, forget, mean"],["Feeling","المشاعر","like, love, hate, want, need, prefer"],["Owning","الملكية","have, own, belong, owe"],["Senses","الحواس","see, hear, smell, taste, seem"]];

// base, past, past participle, Arabic
const VERBS = `be|was / were|been|يكون
become|became|become|يصبح
begin|began|begun|يبدأ
break|broke|broken|يكسر
bring|brought|brought|يُحضر
build|built|built|يبني
buy|bought|bought|يشتري
catch|caught|caught|يمسك
choose|chose|chosen|يختار
come|came|come|يأتي
cut|cut|cut|يقطع
do|did|done|يفعل
drink|drank|drunk|يشرب
drive|drove|driven|يقود
eat|ate|eaten|يأكل
fall|fell|fallen|يسقط
feel|felt|felt|يشعر
find|found|found|يجد
fly|flew|flown|يطير
forget|forgot|forgotten|ينسى
get|got|gotten / got|يحصل على
give|gave|given|يعطي
go|went|gone|يذهب
grow|grew|grown|ينمو
have|had|had|يملك
hear|heard|heard|يسمع
hit|hit|hit|يضرب
hold|held|held|يمسك بـ
hurt|hurt|hurt|يؤذي
keep|kept|kept|يحتفظ بـ
know|knew|known|يعرف
leave|left|left|يغادر
lose|lost|lost|يفقد
make|made|made|يصنع
meet|met|met|يقابل
pay|paid|paid|يدفع
put|put|put|يضع
read|read|read|يقرأ
ring|rang|rung|يرنّ
run|ran|run|يركض
say|said|said|يقول
see|saw|seen|يرى
sell|sold|sold|يبيع
send|sent|sent|يرسل
shoot|shot|shot|يطلق النار
show|showed|shown|يُري
sing|sang|sung|يغني
sit|sat|sat|يجلس
sleep|slept|slept|ينام
speak|spoke|spoken|يتحدث
spend|spent|spent|يقضي، ينفق
stand|stood|stood|يقف
steal|stole|stolen|يسرق
take|took|taken|يأخذ
teach|taught|taught|يعلّم
tell|told|told|يخبر
think|thought|thought|يفكر
understand|understood|understood|يفهم
wear|wore|worn|يرتدي
win|won|won|يفوز
write|wrote|written|يكتب`.split("\n").map(r=>r.split("|"));
