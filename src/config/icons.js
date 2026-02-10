/**
 * icons.js - 图标库配置
 * 
 * 集中管理所有 SVG 图标路径和 Emoji 图标，用于象形图表
 * SVG 图标基于 24x24 viewBox
 * Emoji 图标使用 Unicode 表情符号
 */

// ============================================
// Emoji 图标定义
// ============================================
export const EMOJI_ICONS = {
    // ========== 女性专业人员 ==========
    woman_doctor: '👩‍⚕️',         // 女医生/女护士
    woman_scientist: '👩‍🔬',      // 女科学家
    woman_student: '👩‍🎓',        // 女学生
    woman_teacher: '👩‍🏫',        // 女教师
    woman_technologist: '👩‍💻',   // 女程序员
    woman_office: '👩‍💼',         // 女白领
    woman_factory: '👩‍🏭',        // 女工人
    woman_cook: '👩‍🍳',           // 女厨师
    woman_farmer: '👩‍🌾',         // 女农民
    woman_mechanic: '👩‍🔧',       // 女技工
    woman_artist: '👩‍🎨',         // 女艺术家
    woman_firefighter: '👩‍🚒',    // 女消防员
    woman_pilot: '👩‍✈️',          // 女飞行员
    woman_astronaut: '👩‍🚀',      // 女宇航员
    woman_judge: '👩‍⚖️',          // 女法官
    woman_singer: '👩‍🎤',         // 女歌手
    princess: '👸',               // 公主
    bride: '👰',                  // 新娘
    bride_woman: '👰‍♀️',          // 新娘（女）
    fairy: '🧚‍♀️',                // 仙女
    superhero_woman: '🦸‍♀️',      // 女超级英雄
    supervillain_woman: '🦹‍♀️',   // 女超级反派
    mage_woman: '🧙‍♀️',           // 女魔法师
    elf_woman: '🧝‍♀️',            // 女精灵
    vampire_woman: '🧛‍♀️',        // 女吸血鬼
    zombie_woman: '🧟‍♀️',         // 女僵尸
    genie_woman: '🧞‍♀️',          // 女灯神
    merperson_woman: '🧜‍♀️',      // 美人鱼
    angel: '👼',                  // 天使
    pregnant_woman: '🤰',         // 孕妇
    breastfeeding: '🤱',          // 哺乳
    woman_dancing: '💃',          // 跳舞女性
    woman_running: '🏃‍♀️',        // 跑步女性
    woman_walking: '🚶‍♀️',        // 走路女性
    woman_standing: '🧍‍♀️',       // 站立女性
    woman_kneeling: '🧎‍♀️',       // 跪着女性
    woman_wheelchair: '👩‍🦽',     // 轮椅女性
    woman_wheelchair_motor: '👩‍🦼', // 电动轮椅女性
    woman_cane: '👩‍🦯',           // 盲杖女性
    woman_bald: '👩‍🦲',           // 光头女性
    woman_curly: '👩‍🦱',          // 卷发女性
    woman_white: '👩‍🦳',          // 白发女性
    woman_red: '👩‍🦰',            // 红发女性
    woman_blond: '👱‍♀️',          // 金发女性
    girl: '👧',                   // 女孩
    woman: '👩',                  // 女性
    old_woman: '👵',              // 老奶奶
    woman_frowning: '🙍‍♀️',       // 皱眉女性
    woman_pouting: '🙎‍♀️',        // 撅嘴女性
    woman_gesturing_no: '🙅‍♀️',   // 摇头女性
    woman_gesturing_ok: '🙆‍♀️',   // 点头女性
    woman_tipping_hand: '💁‍♀️',   // 服务员女性
    woman_raising_hand: '🙋‍♀️',   // 举手女性
    woman_bowing: '🙇‍♀️',         // 鞠躬女性
    woman_facepalming: '🤦‍♀️',    // 捂脸女性
    woman_shrugging: '🤷‍♀️',      // 耸肩女性
    woman_getting_massage: '💆‍♀️', // 按摩女性
    woman_getting_haircut: '💇‍♀️', // 理发女性
    woman_in_lotus: '🧘‍♀️',       // 冥想女性
    woman_in_bath: '🛀',          // 泡澡女性
    woman_in_bed: '🛌',           // 躺床女性
    woman_sauna: '🧖‍♀️',          // 桑拿女性
    woman_climbing: '🧗‍♀️',       // 攀岩女性
    woman_cartwheeling: '🤸‍♀️',   // 侧手翻女性
    woman_playing_ball: '⛹️‍♀️',   // 打球女性
    woman_lifting_weights: '🏋️‍♀️', // 举重女性
    woman_biking: '🚴‍♀️',         // 骑车女性
    woman_mountain_biking: '🚵‍♀️', // 山地车女性
    woman_golfing: '🏌️‍♀️',        // 高尔夫女性
    woman_surfing: '🏄‍♀️',        // 冲浪女性
    woman_swimming: '🏊‍♀️',       // 游泳女性
    woman_water_polo: '🤽‍♀️',     // 水球女性
    woman_rowing: '🚣‍♀️',         // 划船女性
    woman_juggling: '🤹‍♀️',       // 杂耍女性
    woman_police: '👮‍♀️',         // 女警察
    woman_guard: '💂‍♀️',          // 女卫兵
    woman_detective: '🕵️‍♀️',      // 女侦探
    woman_construction: '👷‍♀️',   // 女建筑工人

    // ========== 男性专业人员 ==========
    man_doctor: '👨‍⚕️',           // 男医生
    man_scientist: '👨‍🔬',        // 男科学家
    man_student: '👨‍🎓',          // 男学生
    man_teacher: '👨‍🏫',          // 男教师
    man_technologist: '👨‍💻',     // 男程序员
    man_office: '👨‍💼',           // 男白领
    man_factory: '👨‍🏭',          // 男工人
    man_cook: '👨‍🍳',             // 男厨师
    man_farmer: '👨‍🌾',           // 男农民
    man_mechanic: '👨‍🔧',         // 男技工
    man_artist: '👨‍🎨',           // 男艺术家
    man_firefighter: '👨‍🚒',      // 男消防员
    man_pilot: '👨‍✈️',            // 男飞行员
    man_astronaut: '👨‍🚀',        // 男宇航员
    man_judge: '👨‍⚖️',            // 男法官
    man_singer: '👨‍🎤',           // 男歌手
    prince: '🤴',                 // 王子
    king: '🤴',                   // 国王
    groom: '🤵',                  // 新郎
    groom_man: '🤵‍♂️',            // 新郎（男）
    superhero_man: '🦸‍♂️',        // 男超级英雄
    supervillain_man: '🦹‍♂️',     // 男超级反派
    mage_man: '🧙‍♂️',             // 男魔法师
    elf_man: '🧝‍♂️',              // 男精灵
    vampire_man: '🧛‍♂️',          // 男吸血鬼
    zombie_man: '🧟‍♂️',           // 男僵尸
    genie_man: '🧞‍♂️',            // 男灯神
    merperson_man: '🧜‍♂️',        // 男人鱼
    man_dancing: '🕺',            // 跳舞男性
    man_running: '🏃‍♂️',          // 跑步男性
    man_walking: '🚶‍♂️',          // 走路男性
    man_standing: '🧍‍♂️',         // 站立男性
    man_kneeling: '🧎‍♂️',         // 跪着男性
    man_wheelchair: '👨‍🦽',       // 轮椅男性
    man_wheelchair_motor: '👨‍🦼', // 电动轮椅男性
    man_cane: '👨‍🦯',             // 盲杖男性
    man_bald: '👨‍🦲',             // 光头男性
    man_curly: '👨‍🦱',            // 卷发男性
    man_white: '👨‍🦳',            // 白发男性
    man_red: '👨‍🦰',              // 红发男性
    man_blond: '👱‍♂️',            // 金发男性
    boy: '👦',                    // 男孩
    man: '👨',                    // 男性
    old_man: '👴',                // 老爷爷
    man_beard: '🧔',              // 大胡子男性
    man_beard_full: '🧔‍♂️',       // 满脸胡子男性
    man_frowning: '🙍‍♂️',         // 皱眉男性
    man_pouting: '🙎‍♂️',          // 撅嘴男性
    man_gesturing_no: '🙅‍♂️',     // 摇头男性
    man_gesturing_ok: '🙆‍♂️',     // 点头男性
    man_tipping_hand: '💁‍♂️',     // 服务员男性
    man_raising_hand: '🙋‍♂️',     // 举手男性
    man_bowing: '🙇‍♂️',           // 鞠躬男性
    man_facepalming: '🤦‍♂️',      // 捂脸男性
    man_shrugging: '🤷‍♂️',        // 耸肩男性
    man_getting_massage: '💆‍♂️',  // 按摩男性
    man_getting_haircut: '💇‍♂️',  // 理发男性
    man_in_lotus: '🧘‍♂️',         // 冥想男性
    man_sauna: '🧖‍♂️',            // 桑拿男性
    man_climbing: '🧗‍♂️',         // 攀岩男性
    man_cartwheeling: '🤸‍♂️',     // 侧手翻男性
    man_playing_ball: '⛹️‍♂️',     // 打球男性
    man_lifting_weights: '🏋️‍♂️',  // 举重男性
    man_biking: '🚴‍♂️',           // 骑车男性
    man_mountain_biking: '🚵‍♂️',  // 山地车男性
    man_golfing: '🏌️‍♂️',          // 高尔夫男性
    man_surfing: '🏄‍♂️',          // 冲浪男性
    man_swimming: '🏊‍♂️',         // 游泳男性
    man_water_polo: '🤽‍♂️',       // 水球男性
    man_rowing: '🚣‍♂️',           // 划船男性
    man_juggling: '🤹‍♂️',         // 杂耍男性
    man_police: '👮‍♂️',           // 男警察
    man_guard: '💂‍♂️',            // 男卫兵
    man_detective: '🕵️‍♂️',        // 男侦探
    man_construction: '👷‍♂️',     // 男建筑工人
    santa: '🎅',                  // 圣诞老人
    mrs_claus: '🤶',              // 圣诞奶奶

    // ========== 性别中立人物 ==========
    person_health: '🧑‍⚕️',        // 医护人员
    person_student: '🧑‍🎓',       // 学生
    person_teacher: '🧑‍🏫',       // 教师
    person_judge: '🧑‍⚖️',         // 法官
    person_farmer: '🧑‍🌾',        // 农民
    person_cook: '🧑‍🍳',          // 厨师
    person_mechanic: '🧑‍🔧',      // 技工
    person_factory: '🧑‍🏭',       // 工人
    person_office: '🧑‍💼',        // 白领
    person_scientist: '🧑‍🔬',     // 科学家
    person_technologist: '🧑‍💻',  // 程序员
    person_singer: '🧑‍🎤',        // 歌手
    person_artist: '🧑‍🎨',        // 艺术家
    person_pilot: '🧑‍✈️',         // 飞行员
    person_astronaut: '🧑‍🚀',     // 宇航员
    person_firefighter: '🧑‍🚒',   // 消防员
    person_police: '👮',          // 警察
    person_guard: '💂',           // 卫兵
    person_detective: '🕵️',       // 侦探
    person_construction: '👷',    // 建筑工人
    ninja: '🥷',                  // 忍者
    mx_claus: '🧑‍🎄',             // 圣诞人员

    // ========== 不同肤色人物 ==========
    // 浅肤色
    woman_light: '👩🏻',           // 浅肤色女性
    man_light: '👨🏻',             // 浅肤色男性
    person_light: '🧑🏻',          // 浅肤色人物
    baby_light: '👶🏻',            // 浅肤色婴儿
    child_light: '🧒🏻',           // 浅肤色儿童
    boy_light: '👦🏻',             // 浅肤色男孩
    girl_light: '👧🏻',            // 浅肤色女孩
    old_man_light: '👴🏻',         // 浅肤色老爷爷
    old_woman_light: '👵🏻',       // 浅肤色老奶奶
    // 中浅肤色
    woman_medium_light: '👩🏼',    // 中浅肤色女性
    man_medium_light: '👨🏼',      // 中浅肤色男性
    person_medium_light: '🧑🏼',   // 中浅肤色人物
    // 中等肤色
    woman_medium: '👩🏽',          // 中等肤色女性
    man_medium: '👨🏽',            // 中等肤色男性
    person_medium: '🧑🏽',         // 中等肤色人物
    // 中深肤色
    woman_medium_dark: '👩🏾',     // 中深肤色女性
    man_medium_dark: '👨🏾',       // 中深肤色男性
    person_medium_dark: '🧑🏾',    // 中深肤色人物
    // 深肤色
    woman_dark: '👩🏿',            // 深肤色女性
    man_dark: '👨🏿',              // 深肤色男性
    person_dark: '🧑🏿',           // 深肤色人物

    // ========== 家庭组合 ==========
    family: '👨‍👩‍👧‍👦',              // 家庭（父母+儿女）
    family_man_woman_girl: '👨‍👩‍👧',  // 家庭（父母+女儿）
    family_man_woman_boy: '👨‍👩‍👦',   // 家庭（父母+儿子）
    family_man_woman_boys: '👨‍👩‍👦‍👦', // 家庭（父母+两个儿子）
    family_man_woman_girls: '👨‍👩‍👧‍👧', // 家庭（父母+两个女儿）
    family_man_man_boy: '👨‍👨‍👦',     // 家庭（两个爸爸+儿子）
    family_man_man_girl: '👨‍👨‍👧',    // 家庭（两个爸爸+女儿）
    family_man_man_boys: '👨‍👨‍👦‍👦',   // 家庭（两个爸爸+两儿子）
    family_man_man_girls: '👨‍👨‍👧‍👧',  // 家庭（两个爸爸+两女儿）
    family_woman_woman_boy: '👩‍👩‍👦',  // 家庭（两个妈妈+儿子）
    family_woman_woman_girl: '👩‍👩‍👧', // 家庭（两个妈妈+女儿）
    family_woman_woman_boys: '👩‍👩‍👦‍👦', // 家庭（两个妈妈+两儿子）
    family_woman_woman_girls: '👩‍👩‍👧‍👧', // 家庭（两个妈妈+两女儿）
    family_man_boy: '👨‍👦',        // 家庭（爸爸+儿子）
    family_man_girl: '👨‍👧',       // 家庭（爸爸+女儿）
    family_man_boys: '👨‍👦‍👦',      // 家庭（爸爸+两儿子）
    family_man_girls: '👨‍👧‍👧',     // 家庭（爸爸+两女儿）
    family_woman_boy: '👩‍👦',      // 家庭（妈妈+儿子）
    family_woman_girl: '👩‍👧',     // 家庭（妈妈+女儿）
    family_woman_boys: '👩‍👦‍👦',    // 家庭（妈妈+两儿子）
    family_woman_girls: '👩‍👧‍👧',   // 家庭（妈妈+两女儿）

    // ========== 情侣与亲密关系 ==========
    couple: '👫',                 // 情侣（男女）
    couple_men: '👬',             // 情侣（两男）
    couple_women: '👭',           // 情侣（两女）
    couple_heart: '💑',           // 恋人
    couple_heart_man_woman: '👩‍❤️‍👨', // 恋人（男女）
    couple_heart_woman_woman: '👩‍❤️‍👩', // 恋人（两女）
    couple_heart_man_man: '👨‍❤️‍👨', // 恋人（两男）
    couple_kiss: '💏',            // 接吻
    couple_kiss_man_woman: '👩‍❤️‍💋‍👨', // 接吻（男女）
    couple_kiss_woman_woman: '👩‍❤️‍💋‍👩', // 接吻（两女）
    couple_kiss_man_man: '👨‍❤️‍💋‍👨', // 接吻（两男）

    // ========== 通用人物与手势 ==========
    baby: '👶',                   // 婴儿
    child: '🧒',                  // 儿童
    adult: '🧑',                  // 成人
    person: '👤',                 // 人形
    bust: '👤',                   // 人形剪影
    busts: '👥',                  // 多人剪影
    users: '👥',                  // 用户组
    speaking_head: '🗣️',         // 说话人物
    silhouette: '👤',             // 剪影

    // ========== 手势与身体语言 ==========
    handshake: '🤝',              // 握手
    clap: '👏',                   // 鼓掌
    thumbs_up: '👍',              // 点赞
    thumbs_down: '👎',            // 踩
    raised_fist: '✊',            // 举拳
    fist_left: '🤛',              // 左拳
    fist_right: '🤜',             // 右拳
    crossed_fingers: '🤞',        // 交叉手指
    victory: '✌️',               // 胜利手势
    love_you: '🤟',               // 爱你手势
    metal: '🤘',                  // 摇滚手势
    call_me: '🤙',                // 打电话手势
    point_left: '👈',             // 向左指
    point_right: '👉',            // 向右指
    point_up: '👆',               // 向上指
    point_up_2: '☝️',             // 向上指2
    point_down: '👇',             // 向下指
    ok_hand: '👌',                // OK手势
    pinch: '🤌',                  // 捏手势
    pinching: '🤏',               // 捏小手势
    raised_hand: '✋',            // 举手
    raised_back: '🤚',            // 手背
    palm_up: '🫴',                // 手掌向上
    palm_down: '🫳',              // 手掌向下
    palm_left: '🫱',              // 手掌向左
    palm_right: '🫲',             // 手掌向右
    vulcan: '🖖',                 // 瓦肯手势
    wave: '👋',                   // 挥手
    raised_hands: '🙌',           // 举双手
    open_hands: '👐',             // 张开双手
    palms_together: '🤲',         // 双手合十
    pray: '🙏',                   // 祈祷/感谢
    writing_hand: '✍️',          // 写字
    nail_polish: '💅',            // 涂指甲
    selfie: '🤳',                 // 自拍
    muscle: '💪',                 // 肌肉
    mechanical_arm: '🦾',         // 机械臂
    mechanical_leg: '🦿',         // 机械腿
    foot: '🦶',                   // 脚
    leg: '🦵',                    // 腿
    ear: '👂',                    // 耳朵
    ear_hearing: '🦻',            // 助听器耳朵
    nose: '👃',                   // 鼻子
    brain: '🧠',                  // 大脑
    anatomical_heart: '🫀',       // 解剖心脏
    lungs: '🫁',                  // 肺
    tooth: '🦷',                  // 牙齿
    bone: '🦴',                   // 骨头
    eyes: '👀',                   // 双眼
    eye: '👁️',                   // 单眼
    tongue: '👅',                 // 舌头
    lips: '👄',                   // 嘴唇
    biting_lip: '🫦',             // 咬嘴唇

    // ========== 更多职业与角色 ==========
    troll: '🧌',                  // 巨魔
    person_with_crown: '🫅',      // 戴皇冠的人
    person_in_tuxedo: '🤵',       // 穿礼服的人
    woman_in_tuxedo: '🤵‍♀️',      // 穿礼服的女性
    man_in_tuxedo: '🤵‍♂️',        // 穿礼服的男性
    person_with_veil: '👰',       // 戴面纱的人
    woman_with_veil: '👰‍♀️',      // 戴面纱的女性
    man_with_veil: '👰‍♂️',        // 戴面纱的男性

    // ========== 医疗相关 ==========
    doctor: '👨‍⚕️',               // 通用医生
    nurse: '👩‍⚕️',                // 护士
    nurse_high: '👩‍🔬',           // 高级护士
    nurse_junior: '👩‍🎓',         // 初级护士
    doctor_top: '🧑‍🔬',           // 正高/顶级专家
    doctor_prof: '👩‍⚕️',          // 副高/教授级
    doctor_mid: '🩺',             // 中级
    doctor_junior: '🎓',          // 初级
    hospital: '🏥',               // 医院
    bed: '🛏️',                   // 床位
    medicine: '💊',               // 药品
    syringe: '💉',                // 注射器
    pill: '💊',                   // 药丸
    heart: '❤️',                 // 心脏
    heart_beat: '💓',             // 心跳
    heart_broken: '💔',           // 心碎
    stethoscope: '🩺',            // 听诊器
    bandage: '🩹',                // 创可贴
    blood: '🩸',                  // 血液
    dna: '🧬',                    // DNA
    microbe: '🦠',                // 微生物/病毒
    petri_dish: '🧫',             // 培养皿
    test_tube: '🧪',              // 试管
    microscope: '🔬',             // 显微镜
    xray: '🦴',                   // X光/骨骼
    tooth: '🦷',                  // 牙齿
    brain: '🧠',                  // 大脑
    lungs: '🫁',                  // 肺
    bone: '🦴',                   // 骨头
    eye: '👁️',                   // 眼睛
    ear: '👂',                    // 耳朵
    nose: '👃',                   // 鼻子
    foot: '🦶',                   // 脚
    leg: '🦵',                    // 腿
    wheelchair: '♿',             // 轮椅
    ambulance: '🚑',              // 救护车

    // ========== 建筑与机构 ==========
    building: '🏢',               // 办公楼
    houses: '🏘️',                // 房屋群
    house: '🏠',                  // 房屋
    factory: '🏭',                // 工厂
    school: '🏫',                 // 学校
    bank: '🏦',                   // 银行
    hotel: '🏨',                  // 酒店
    stadium: '🏟️',               // 体育场
    store: '🏪',                  // 便利店
    church: '⛪',                 // 教堂
    mosque: '🕌',                 // 清真寺
    castle: '🏰',                 // 城堡
    fountain: '⛲',               // 喷泉
    tent: '⛺',                   // 帐篷

    // ========== 数据与统计 ==========
    chart: '📊',                  // 柱状图
    chart_up: '📈',               // 上升趋势
    chart_down: '📉',             // 下降趋势
    clipboard: '📋',              // 剪贴板
    document: '📄',               // 文档
    folder: '📁',                 // 文件夹
    calendar: '📅',               // 日历
    calculator: '🧮',             // 计算器
    abacus: '🧮',                 // 算盘
    magnifier: '🔍',              // 放大镜

    // ========== 成就与等级 ==========
    trophy: '🏆',                 // 奖杯
    medal_gold: '🥇',             // 金牌
    medal_silver: '🥈',           // 银牌
    medal_bronze: '🥉',           // 铜牌
    medal: '🎖️',                 // 勋章
    ribbon: '🎀',                 // 丝带
    crown: '👑',                  // 皇冠
    star: '⭐',                   // 星星
    star_glowing: '🌟',           // 发光星星
    sparkles: '✨',               // 闪光
    fire: '🔥',                   // 火焰
    lightning: '⚡',              // 闪电
    rainbow: '🌈',                // 彩虹
    gem: '💎',                    // 宝石
    crystal_ball: '🔮',           // 水晶球

    // ========== 表情与状态 ==========
    smile: '😊',                  // 微笑
    laugh: '😂',                  // 大笑
    love: '😍',                   // 爱心眼
    cool: '😎',                   // 酷
    think: '🤔',                  // 思考
    sleep: '😴',                  // 睡觉
    sick: '🤒',                   // 生病
    mask: '😷',                   // 口罩
    dizzy: '😵',                  // 头晕
    angry: '😠',                  // 生气
    sad: '😢',                    // 悲伤
    fear: '😨',                   // 害怕
    surprised: '😲',              // 惊讶
    party: '🥳',                  // 派对
    nerd: '🤓',                   // 书呆子
    robot: '🤖',                  // 机器人
    alien: '👽',                  // 外星人
    ghost: '👻',                  // 幽灵
    skull: '💀',                  // 骷髅
    poop: '💩',                   // 便便
    clown: '🤡',                  // 小丑
    ogre: '👹',                   // 怪物
    goblin: '👺',                 // 妖怪

    // ========== 自然与天气 ==========
    sun: '☀️',                   // 太阳
    moon: '🌙',                   // 月亮
    cloud: '☁️',                 // 云
    rain: '🌧️',                  // 雨
    snow: '❄️',                  // 雪
    wind: '💨',                   // 风
    tornado: '🌪️',               // 龙卷风
    fog: '🌫️',                   // 雾
    thunder: '⛈️',               // 雷电
    umbrella: '☂️',              // 雨伞
    snowman: '⛄',                // 雪人
    comet: '☄️',                 // 彗星

    // ========== 植物 ==========
    tree: '🌳',                   // 树
    palm: '🌴',                   // 棕榈树
    cactus: '🌵',                 // 仙人掌
    flower: '🌸',                 // 花
    rose: '🌹',                   // 玫瑰
    tulip: '🌷',                  // 郁金香
    sunflower: '🌻',              // 向日葵
    leaf: '🍃',                   // 叶子
    maple: '🍁',                  // 枫叶
    clover: '🍀',                 // 四叶草
    herb: '🌿',                   // 草药
    seedling: '🌱',               // 幼苗

    // ========== 动物 ==========
    dog: '🐕',                    // 狗
    cat: '🐈',                    // 猫
    rabbit: '🐰',                 // 兔子
    bear: '🐻',                   // 熊
    panda: '🐼',                  // 熊猫
    koala: '🐨',                  // 考拉
    tiger: '🐯',                  // 老虎
    lion: '🦁',                   // 狮子
    cow: '🐄',                    // 牛
    pig: '🐷',                    // 猪
    mouse: '🐭',                  // 老鼠
    hamster: '🐹',                // 仓鼠
    chicken: '🐔',                // 鸡
    bird: '🐦',                   // 鸟
    eagle: '🦅',                  // 鹰
    owl: '🦉',                    // 猫头鹰
    butterfly: '🦋',              // 蝴蝶
    bee: '🐝',                    // 蜜蜂
    bug: '🐛',                    // 毛毛虫
    ant: '🐜',                    // 蚂蚁
    fish: '🐟',                   // 鱼
    dolphin: '🐬',                // 海豚
    whale: '🐳',                  // 鲸鱼
    octopus: '🐙',                // 章鱼
    crab: '🦀',                   // 螃蟹
    shrimp: '🦐',                 // 虾
    turtle: '🐢',                 // 乌龟
    snake: '🐍',                  // 蛇
    dragon: '🐉',                 // 龙
    unicorn: '🦄',                // 独角兽

    // ========== 交通与物流 ==========
    car: '🚗',                    // 汽车
    taxi: '🚕',                   // 出租车
    bus: '🚌',                    // 公交车
    truck: '🚚',                  // 卡车
    train: '🚂',                  // 火车
    metro: '🚇',                  // 地铁
    plane: '✈️',                 // 飞机
    helicopter: '🚁',             // 直升机
    rocket: '🚀',                 // 火箭
    ship: '🚢',                   // 轮船
    boat: '⛵',                   // 帆船
    bicycle: '🚲',                // 自行车
    motorcycle: '🏍️',            // 摩托车
    package: '📦',                // 包裹
    mailbox: '📬',                // 邮箱

    // ========== 食物与饮料 ==========
    apple: '🍎',                  // 苹果
    orange: '🍊',                 // 橙子
    banana: '🍌',                 // 香蕉
    grape: '🍇',                  // 葡萄
    watermelon: '🍉',             // 西瓜
    strawberry: '🍓',             // 草莓
    peach: '🍑',                  // 桃子
    cherry: '🍒',                 // 樱桃
    bread: '🍞',                  // 面包
    rice: '🍚',                   // 米饭
    noodles: '🍜',                // 面条
    pizza: '🍕',                  // 披萨
    burger: '🍔',                 // 汉堡
    fries: '🍟',                  // 薯条
    hotdog: '🌭',                 // 热狗
    taco: '🌮',                   // 墨西哥卷
    sushi: '🍣',                  // 寿司
    cake: '🎂',                   // 蛋糕
    cookie: '🍪',                 // 饼干
    chocolate: '🍫',              // 巧克力
    candy: '🍬',                  // 糖果
    lollipop: '🍭',               // 棒棒糖
    icecream: '🍨',               // 冰淇淋
    coffee: '☕',                 // 咖啡
    tea: '🍵',                    // 茶
    beer: '🍺',                   // 啤酒
    wine: '🍷',                   // 红酒
    cocktail: '🍸',               // 鸡尾酒

    // ========== 物品与工具 ==========
    money: '💰',                  // 钱袋
    dollar: '💵',                 // 美元
    yen: '💴',                    // 日元
    euro: '💶',                   // 欧元
    credit_card: '💳',            // 信用卡
    clock: '⏰',                  // 时钟
    watch: '⌚',                  // 手表
    hourglass: '⏳',              // 沙漏
    phone: '📱',                  // 手机
    computer: '💻',               // 电脑
    keyboard: '⌨️',              // 键盘
    printer: '🖨️',               // 打印机
    camera: '📷',                 // 相机
    video: '📹',                  // 摄像机
    tv: '📺',                     // 电视
    radio: '📻',                  // 收音机
    light: '💡',                  // 灯泡
    flashlight: '🔦',             // 手电筒
    candle: '🕯️',                // 蜡烛
    battery: '🔋',                // 电池
    plug: '🔌',                   // 插头
    magnet: '🧲',                 // 磁铁
    hammer: '🔨',                 // 锤子
    wrench: '🔧',                 // 扳手
    screwdriver: '🪛',            // 螺丝刀
    nut_bolt: '🔩',               // 螺母螺栓
    gear: '⚙️',                  // 齿轮
    chains: '⛓️',                // 链条
    scissors: '✂️',              // 剪刀
    knife: '🔪',                  // 刀
    dagger: '🗡️',                // 匕首
    sword: '⚔️',                 // 剑
    shield: '🛡️',                // 盾
    bow: '🏹',                    // 弓箭
    gun: '🔫',                    // 水枪
    bomb: '💣',                   // 炸弹
    lock: '🔒',                   // 锁
    key: '🔑',                    // 钥匙
    door: '🚪',                   // 门
    chair: '🪑',                  // 椅子
    toilet: '🚽',                 // 马桶
    shower: '🚿',                 // 淋浴
    bathtub: '🛁',                // 浴缸
    soap: '🧼',                   // 肥皂
    toothbrush: '🪥',             // 牙刷
    razor: '🪒',                  // 剃须刀
    lotion: '🧴',                 // 乳液

    // ========== 符号与标记 ==========
    check: '✅',                  // 完成
    cross: '❌',                  // 错误
    warning: '⚠️',               // 警告
    stop: '🛑',                   // 停止
    prohibited: '🚫',             // 禁止
    question: '❓',               // 问号
    exclamation: '❗',            // 感叹号
    info: 'ℹ️',                  // 信息
    recycle: '♻️',               // 回收
    radioactive: '☢️',           // 放射性
    biohazard: '☣️',             // 生物危害
    peace: '☮️',                 // 和平
    yin_yang: '☯️',              // 阴阳
    infinity: '♾️',              // 无限
    location: '📍',               // 位置
    compass: '🧭',                // 指南针
    flag: '🚩',                   // 红旗
    checkered_flag: '🏁',         // 方格旗

    // ========== 活动与运动 ==========
    soccer: '⚽',                 // 足球
    basketball: '🏀',             // 篮球
    football: '🏈',               // 橄榄球
    baseball: '⚾',               // 棒球
    tennis: '🎾',                 // 网球
    volleyball: '🏐',             // 排球
    rugby: '🏉',                  // 橄榄球
    badminton: '🏸',              // 羽毛球
    ping_pong: '🏓',              // 乒乓球
    hockey: '🏒',                 // 冰球
    golf: '⛳',                   // 高尔夫
    bowling: '🎳',                // 保龄球
    boxing: '🥊',                 // 拳击
    martial_arts: '🥋',           // 武术
    swimming: '🏊',               // 游泳
    surfing: '🏄',                // 冲浪
    skiing: '⛷️',                // 滑雪
    snowboard: '🏂',              // 滑雪板
    fishing: '🎣',                // 钓鱼
    camping: '🏕️',               // 露营
    mountain: '⛰️',              // 山

    // ========== 娱乐与艺术 ==========
    music: '🎵',                  // 音乐
    microphone: '🎤',             // 麦克风
    headphones: '🎧',             // 耳机
    guitar: '🎸',                 // 吉他
    piano: '🎹',                  // 钢琴
    drum: '🥁',                   // 鼓
    violin: '🎻',                 // 小提琴
    trumpet: '🎺',                // 小号
    saxophone: '🎷',              // 萨克斯
    movie: '🎬',                  // 电影
    ticket: '🎫',                 // 门票
    popcorn: '🍿',                // 爆米花
    game: '🎮',                   // 游戏手柄
    dice: '🎲',                   // 骰子
    puzzle: '🧩',                 // 拼图
    teddy: '🧸',                  // 泰迪熊
    kite: '🪁',                   // 风筝
    balloon: '🎈',                // 气球
    gift: '🎁',                   // 礼物
    confetti: '🎊',               // 彩带
    fireworks: '🎆',              // 烟花
    sparkler: '🎇',               // 烟火

    // ========== 默认 ==========
    default: '📌',                // 默认图钉
    trendUp: '📈',                // 上升趋势  
    trendDown: '📉'               // 下降趋势
};

// ============================================
// SVG 图标路径定义
// ============================================
export const ICON_PATHS = {
    // 医疗/医生 - 十字图标
    doctor: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm.5 1.5h-1v1h-1v1h1v1h1v-1h1v-1h-1v-1z',

    // 正高职称 - 顶级教授 (图表5) - 特征：眼镜、听诊器、领带
    doctor_top: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm-1 8h2v1h-2v-1zm4.55 4.54c-.9.72-2.31 1.46-4.55 1.46-2.25 0-3.66-.74-4.55-1.46L6 16.5c1.42 1.05 3.32 1.5 6 1.5s4.58-.45 6-1.5l-.45 1.04zM7.5 13c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',

    // 副高职称 - 教授级 (图表6) - 特征：听诊器明显
    doctor_prof: 'M12 4a4 4 0 0 1 4 4c0 1.86-1.28 3.41-3 3.86V14h-2v-2.14A3.996 3.996 0 0 1 8 8a4 4 0 0 1 4-4m0-2a6 6 0 0 0-6 6c0 3.31 2.69 6 6 6s6-2.69 6-6a6 6 0 0 0-6-6m-.5 14h1c4.54 0 8.76 2.06 11.5 5.25V22h-24v-.75c2.74-3.19 6.96-5.25 11.5-5.25z',

    // 中级职称 - 普通医生 (图表7) - 特征：标准白大褂，手持病历
    doctor_mid: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z M12 12c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-1.5c0-2.33-4.67-3.5-7-3.5z',

    // 初级职称 - 学生/实习 (图表8) - 特征：年轻、帽子或书本
    doctor_junior: 'M12 3L1 9l11 6 9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z',

    // 人形图标
    person: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',

    // 床位图标
    bed: 'M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm11-6h-8v7H4V5H2v14h2v-3h16v3h2v-9c0-2.21-1.79-4-4-4z',

    // 医院图标
    hospital: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z',

    // 药品/药丸图标
    medicine: 'M4.22 11.29l5.78-5.78c1.95-1.95 5.12-1.95 7.07 0s1.95 5.12 0 7.07l-5.78 5.78c-1.95 1.95-5.12 1.95-7.07 0s-1.95-5.12 0-7.07zm3.18 1.18L11.17 8.7l1.41 1.41-3.77 3.77-1.41-1.41z',

    // 注射器图标
    syringe: 'M11 2L9 4l2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2v2h2V4l-2-2z',

    // 心脏/健康图标
    heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',

    // 听诊器图标
    stethoscope: 'M19.5 6.7c-.28 0-.5.22-.5.5s.22.5.5.5.5-.22.5-.5-.22-.5-.5-.5m-15 0c.28 0 .5.22.5.5s-.22.5-.5.5-.5-.22-.5-.5.22-.5.5-.5m15-1.2c.94 0 1.7.76 1.7 1.7s-.76 1.7-1.7 1.7-1.7-.76-1.7-1.7.76-1.7 1.7-1.7m-15 0c-.94 0-1.7.76-1.7 1.7s.76 1.7 1.7 1.7 1.7-.76 1.7-1.7-.76-1.7-1.7-1.7m8 15h-1v-3c0-2.76-2.24-5-5-5V9h1v3c0 2.21 1.79 4 4 4v4h1v-4c2.21 0 4-1.79 4-4V9h1v3c0 2.76-2.24 5-5 5v3z',

    // 图表/数据图标
    chart: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z',

    // 文档图标
    document: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z',

    // 用户组图标
    users: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',

    // 金钱/费用图标
    money: 'M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z',

    // 时间/时钟图标
    clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',

    // 位置/地点图标
    location: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',

    // 建筑/机构图标
    building: 'M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z',

    // 科室/部门图标
    department: 'M12 2l-5.5 9h11L12 2zm0 3.84L13.93 9h-3.87L12 5.84zM17.5 13c-2.49 0-4.5 2.01-4.5 4.5s2.01 4.5 4.5 4.5 4.5-2.01 4.5-4.5-2.01-4.5-4.5-4.5zm0 7c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM3 21.5h8v-8H3v8zm2-6h4v4H5v-4z',

    // 默认方块图标
    default: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z',

    // 星星图标
    star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',

    // 检查/完成图标
    check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',

    // 警告图标
    warning: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',

    // 趋势上升图标
    trendUp: 'M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z',

    // 趋势下降图标
    trendDown: 'M16 18l2.29-2.29-4.88-4.88-4 4L2 7.41 3.41 6l6 6 4-4 6.3 6.29L22 12v6z',

    // 奖杯图标
    trophy: 'M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z'
};

// ============================================
// 图标分类（用于自动匹配）
// ============================================
export const ICON_CATEGORIES = {
    // 人员相关
    personnel: {
        keywords: ['医生', '职称', '人员', '护士', '人数'],
        icon: 'doctor'
    },

    // 床位/住院相关
    hospital: {
        keywords: ['床位', '患者', '收治', '住院', '入院'],
        icon: 'bed'
    },

    // 医疗机构
    institution: {
        keywords: ['医院', '机构', '中心', '卫生'],
        icon: 'hospital'
    },

    // 药品相关
    medication: {
        keywords: ['药品', '药物', '用药', '处方'],
        icon: 'medicine'
    },

    // 费用相关
    cost: {
        keywords: ['费用', '金额', '成本', '支出', '收入'],
        icon: 'money'
    },

    // 时间相关
    time: {
        keywords: ['时长', '天数', '时间', '小时'],
        icon: 'clock'
    },

    // 地区相关
    region: {
        keywords: ['地区', '区域', '城市', '地市'],
        icon: 'location'
    },

    // 科室相关
    department: {
        keywords: ['科室', '部门', '专科'],
        icon: 'department'
    },

    // 趋势相关
    trend: {
        keywords: ['增长', '上升', '提升'],
        icon: 'trendUp'
    },

    // 质量相关
    quality: {
        keywords: ['质量', '评分', '满意度', '合格'],
        icon: 'star'
    }
};

// ============================================
// 工具函数
// ============================================

/**
 * 根据标题自动匹配最合适的图标
 * @param {string} title - 图表标题
 * @param {boolean} useEmoji - 是否使用 emoji 图标（默认 true）
 * @returns {Object} { type: 'emoji'|'svg', value: string }
 */
export function getIconByTitle(title, useEmoji = true) {
    // 优先匹配职称级别
    if (title.includes('正高')) {
        return useEmoji
            ? { type: 'emoji', value: EMOJI_ICONS.doctor_top }
            : { type: 'svg', value: ICON_PATHS.doctor_top };
    }
    if (title.includes('副高')) {
        return useEmoji
            ? { type: 'emoji', value: EMOJI_ICONS.doctor_prof }
            : { type: 'svg', value: ICON_PATHS.doctor_prof };
    }
    if (title.includes('中级')) {
        return useEmoji
            ? { type: 'emoji', value: EMOJI_ICONS.doctor_mid }
            : { type: 'svg', value: ICON_PATHS.doctor_mid };
    }
    if (title.includes('初级')) {
        return useEmoji
            ? { type: 'emoji', value: EMOJI_ICONS.doctor_junior }
            : { type: 'svg', value: ICON_PATHS.doctor_junior };
    }

    // 然后匹配通用分类
    for (const category of Object.values(ICON_CATEGORIES)) {
        for (const keyword of category.keywords) {
            if (title.includes(keyword)) {
                const iconName = category.icon;
                return useEmoji
                    ? { type: 'emoji', value: EMOJI_ICONS[iconName] || EMOJI_ICONS.default }
                    : { type: 'svg', value: ICON_PATHS[iconName] || ICON_PATHS.default };
            }
        }
    }

    return useEmoji
        ? { type: 'emoji', value: EMOJI_ICONS.default }
        : { type: 'svg', value: ICON_PATHS.default };
}

/**
 * 根据图标名称获取路径（SVG）
 * @param {string} iconName - 图标名称
 * @returns {string} SVG 路径
 */
export function getIconPath(iconName) {
    return ICON_PATHS[iconName] || ICON_PATHS.default;
}

/**
 * 根据图标名称获取 Emoji
 * @param {string} iconName - 图标名称
 * @returns {string} Emoji 字符
 */
export function getEmojiIcon(iconName) {
    return EMOJI_ICONS[iconName] || EMOJI_ICONS.default;
}

/**
 * 获取所有可用图标名称
 * @returns {string[]} 图标名称数组
 */
export function getAvailableIcons() {
    return Object.keys(ICON_PATHS);
}

/**
 * 添加自定义图标
 * @param {string} name - 图标名称
 * @param {string} path - SVG 路径
 */
export function registerIcon(name, path) {
    ICON_PATHS[name] = path;
}

/**
 * 添加自定义 Emoji 图标
 * @param {string} name - 图标名称
 * @param {string} emoji - Emoji 字符
 */
export function registerEmojiIcon(name, emoji) {
    EMOJI_ICONS[name] = emoji;
}

/**
 * 添加图标关键词匹配规则
 * @param {string} category - 分类名称
 * @param {string[]} keywords - 关键词数组
 * @param {string} icon - 图标名称
 */
export function registerIconCategory(category, keywords, icon) {
    ICON_CATEGORIES[category] = { keywords, icon };
}

export default {
    ICON_PATHS,
    EMOJI_ICONS,
    ICON_CATEGORIES,
    getIconByTitle,
    getIconPath,
    getEmojiIcon,
    getAvailableIcons,
    registerIcon,
    registerEmojiIcon,
    registerIconCategory
};
