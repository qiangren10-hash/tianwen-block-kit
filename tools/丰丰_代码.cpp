#include "asr.h"
extern "C"{ void * __dso_handle = 0 ;}
#include "setup.h"
#include "myLib/asr_event.h"
#include "myLib/asr_ws2812.h"

uint32_t snid;
void ASR_CODE();
void led_spray_task();
void voice_task();
void spray_force_off();
void spray_clear_pending();
void spray_request(uint16_t dur_ms, uint16_t delay_ms);

// ===== 语音配置区：speak / playid / ID 全部集中在程序最开头 =====
//{speak:小萌-可爱女童,vol:6,speed:5,platform:haohaodada}
//{playid:10001,voice:我是丰丰，稻花香里说丰年！一分耕耘，一份甜！}
//{playid:10002,voice:丰丰休息啦，说你好丰丰就能叫醒我。}
//{playid:10500,voice:欢迎来到盘锦！稻花香里说丰年，我是丰丰！}
//{playid:10501,voice:向着太阳，出发！带你去看看辽河三角洲的蟹稻田！}
//{playid:10502,voice:秋天到啦！辽河水哗啦啦唱歌，丰丰背着红螃蟹在稻田里捉迷藏。小螃蟹挥着钳子松土捉虫，水稻笑弯了腰，结出金灿灿的大米粒。丰丰捧起稻穗欢呼：一分耕耘，一份甜，丰收啦！}
//{playid:10503,voice:小螃蟹帮水稻松土吃虫，水稻给小螃蟹遮阴，它们是好朋友！}
//{playid:10504,voice:一分耕耘，一份甜！五谷丰登，沃土生金！}
//{playid:10505,voice:下次再来找我玩呀，丰丰等你！}
//{playid:10506,voice:锄禾日当午，汗滴禾下土。谁知盘中餐，粒粒皆辛苦。}
//{ID:0,keyword:"唤醒词",ASR:"你好丰丰",ASRTO:"我在呢！一分耕耘，一份甜！"}
//{ID:8,keyword:"唤醒词",ASR:"丰丰丰丰",ASRTO:"我在呢！一分耕耘，一份甜！"}
//{ID:1,keyword:"命令词",ASR:"迎宾",ASRTO:""}
//{ID:2,keyword:"命令词",ASR:"出发",ASRTO:""}
//{ID:3,keyword:"命令词",ASR:"讲故事",ASRTO:""}
//{ID:4,keyword:"命令词",ASR:"蟹稻共生",ASRTO:""}
//{ID:5,keyword:"命令词",ASR:"丰收",ASRTO:""}
//{ID:6,keyword:"命令词",ASR:"再见",ASRTO:""}
//{ID:7,keyword:"命令词",ASR:"背首古诗",ASRTO:""}

/* ================= 引脚与灯带参数 ================= */
#define PIN_LED      2        // WS2812B 数据脚 PA2
#define PIN_SPRAY    3        // 喷雾继电器/MOS 控制脚 PA3，高电平触发
#define LED_NUM      64       // 64 颗灯珠
#define LED_BRIGHT   64       // 全局亮度 64/256 ≈ 25%，满足 20%~30% 限制

/* 64 颗分 4 区：1-16 稻穗 / 17-32 稻浪 / 33-48 蟹稻田 / 49-64 水波 */
#define ZONE_LEN     16

/* 色值：稻浪金 #F5B841、河蟹青 #3A7CA5、朝霞橙 #F28C3B、水波蓝 #2B6CE0 */
#define GOLD_R 245
#define GOLD_G 184
#define GOLD_B  65
#define CYAN_R  58
#define CYAN_G 124
#define CYAN_B 165
#define ORAN_R 242
#define ORAN_G 140
#define ORAN_B  59
#define BLUE_R  43
#define BLUE_G 108
#define BLUE_B 224

/* 四个分区各自固定一种颜色（全程不变，只按亮度/流动做变化） */
static const uint8_t ZONE_COLOR[4][3] = {
  { GOLD_R, GOLD_G, GOLD_B },   // 1-16  稻穗区 = 稻浪金
  { ORAN_R, ORAN_G, ORAN_B },   // 17-32 稻浪区 = 朝霞橙
  { CYAN_R, CYAN_G, CYAN_B },   // 33-48 蟹稻田 = 河蟹青
  { BLUE_R, BLUE_G, BLUE_B }    // 49-64 水波区 = 水波蓝
};

/* 喷雾安全参数 */
#define SPRAY_MAX_MS 2000     // 单次最长 2 秒
#define SPRAY_GAP_MS 3000     // 两次间隔至少 3 秒
#define SPRAY_HARD_MAX_MS 2300 // 硬超时看门狗：开启超过此值无条件关断

/* 喷雾触发极性：1=高电平触发（模块 IN 接高才喷雾），0=低电平触发
 * 若用万用表量到 P2 已是低电平但喷雾仍在工作，说明模块是低电平触发，
 * 把下面这一行改成 0 即可。 */
#define SPRAY_ACTIVE_HIGH 1

/* 灯效枚举 */
#define EFF_IDLE     0        // 待机微光
#define EFF_WELCOME  1        // 上电暖金呼吸一次
#define EFF_FLASH    2        // 唤醒：1-32 号暖金微闪
#define EFF_FLOW     3        // 迎宾：金橙流动
#define EFF_CHASE    4        // 出发：青蓝追光 + 暖金点缀
#define EFF_GRAD     5        // 讲故事：青到金渐变
#define EFF_ALT      6        // 蟹稻共生：青金交替
#define EFF_BREATH   7        // 丰收：金橙高亮呼吸
#define EFF_FADE     8        // 再见：渐暗回微光
#define EFF_POEM     9        // 背首古诗：逐段点亮书卷

WS2812 strip(PIN_LED);

volatile uint8_t  g_effect    = EFF_WELCOME;   // 当前灯效
volatile uint32_t g_effect_ms = 0;             // 灯效起始时间
volatile int32_t  pending_id  = -1;            // 暂存识别到的 ID
volatile uint8_t  pending_flag = 0;            // 是否有新指令待处理

/* 喷雾队列（非阻塞，最多排 3 次） */
typedef struct { uint16_t dur_ms; uint32_t start_at; } spray_req_t;
spray_req_t spray_q[3];
volatile uint8_t  spray_q_cnt   = 0;
volatile uint32_t spray_off_at  = 0;    // 本次喷雾应关断的时刻
volatile uint32_t spray_on_at   = 0;    // 本次喷雾开启的时刻（看门狗用）
volatile uint32_t spray_last_end = 0;   // 上次喷雾结束时刻
volatile uint8_t  spray_on      = 0;    // 当前是否正在喷雾
volatile uint8_t  spray_allow   = 0;    // 0=禁止喷雾（持续压关闭），1=允许
volatile uint8_t  spray_fault   = 0;    // 看门狗/异常置位，便于排查

/* ================= 基础工具 ================= */
// 切换灯效
void led_set_effect(uint8_t eff){
  g_effect = eff;
  g_effect_ms = millis();
}

/* ---- 波形与伪随机工具（让灯效层次更丰富） ---- */
// 限幅 0~255
static uint8_t clamp8(int16_t v){
  if(v < 0)   return 0;
  if(v > 255) return 255;
  return (uint8_t)v;
}
// 三角波：x 每 512 递增输出 0→255→0
static uint8_t tri8(uint32_t x){
  x &= 511;
  return (x < 256) ? (uint8_t)x : (uint8_t)(511 - x);
}
// 平滑波（三角波取平方），呼吸与渐变更柔和
static uint8_t smooth8(uint32_t x){
  uint8_t a = tri8(x);
  return (uint8_t)((uint16_t)a * a / 255);
}
// 伪随机哈希，用于星光闪烁
static uint8_t hash8(uint32_t v){
  v ^= v >> 13; v *= 0x9E3779B1u;
  v ^= v >> 16; v *= 0x85EBCA6Bu;
  v ^= v >> 13;
  return (uint8_t)v;
}
// 星光闪烁：每 130ms 换一批，只有少部分灯珠亮起，亮度随机
static uint8_t sparkle8(uint8_t i, uint32_t t){
  uint8_t h = hash8((uint32_t)i * 131u + (uint32_t)(t / 130));
  return (h > 224) ? (uint8_t)(40 + (h - 224) * 6) : 0;
}

/* ================= 喷雾安全控制 ================= */
// 底层唯一写口：所有喷雾电平输出都必须走这里，避免极性写反
static inline void spray_pin_write(uint8_t on){
#if SPRAY_ACTIVE_HIGH
  digitalWrite(PIN_SPRAY, on ? 1 : 0);
#else
  digitalWrite(PIN_SPRAY, on ? 0 : 1);
#endif
}

// 请求一次喷雾：dur_ms 持续时长（自动限制 ≤2 秒），delay_ms 延迟启动
void spray_request(uint16_t dur_ms, uint16_t delay_ms){
  if(dur_ms > SPRAY_MAX_MS) dur_ms = SPRAY_MAX_MS;
  taskENTER_CRITICAL();
  if(spray_q_cnt < 3){
    spray_q[spray_q_cnt].dur_ms   = dur_ms;
    spray_q[spray_q_cnt].start_at = millis() + delay_ms;
    spray_q_cnt++;
  }
  taskEXIT_CRITICAL();
}

// 清空未执行的喷雾请求
void spray_clear_pending(){
  taskENTER_CRITICAL();
  spray_q_cnt = 0;
  taskEXIT_CRITICAL();
}

// 立即关断喷雾（唯一关断动作，多处冗余调用是安全的）
void spray_off_now(){
  spray_pin_write(0);
  spray_on    = 0;
  spray_off_at = 0;
  spray_on_at  = 0;
}

// 强制关断喷雾（待机、超时、再见、异常均调用）
void spray_force_off(){
  spray_allow = 0;            // 先禁止，防止关断后立刻被队列重新拉起
  spray_off_now();
  spray_last_end = millis();
  spray_clear_pending();
}

// 允许喷雾（唤醒/命令时打开许可）
void spray_enable(){
  spray_allow = 1;
}

/* ================= 灯效渲染（四区固定配色 + 多层动态叠加） ================= */
// 按分区取固定色，f 为亮度系数 0~255
static void zone_set(uint8_t i, uint8_t f){
  uint8_t z = (uint8_t)(i / ZONE_LEN);
  if(z > 3) z = 3;
  strip.pixel_set_color(i,
                        (uint8_t)((uint16_t)ZONE_COLOR[z][0] * f / 255),
                        (uint8_t)((uint16_t)ZONE_COLOR[z][1] * f / 255),
                        (uint8_t)((uint16_t)ZONE_COLOR[z][2] * f / 255));
}

// 分区取色后额外叠加亮度（用于星光、光点叠加）
static void zone_add(uint8_t i, uint8_t f, uint8_t add){
  uint8_t z = (uint8_t)(i / ZONE_LEN);
  if(z > 3) z = 3;
  uint16_t r = (uint16_t)((uint16_t)ZONE_COLOR[z][0] * f / 255) + add;
  uint16_t g = (uint16_t)((uint16_t)ZONE_COLOR[z][1] * f / 255) + add;
  uint16_t b = (uint16_t)((uint16_t)ZONE_COLOR[z][2] * f / 255) + add;
  strip.pixel_set_color(i, (uint8_t)(r > 255 ? 255 : r),
                           (uint8_t)(g > 255 ? 255 : g),
                           (uint8_t)(b > 255 ? 255 : b));
}

static void led_render(){
  uint32_t t = millis() - g_effect_ms;
  uint8_t i, f, sp;
  uint8_t eff = g_effect;

  switch(eff){
    case EFF_WELCOME: {                       // 上电：四区依次点亮 → 整体呼吸一次
      if(t >= 2400){
        led_set_effect(EFF_IDLE);
        t = 0;
      }
      uint8_t breath = smooth8(t * 511 / 2400);          // 整体呼吸包络
      for(i = 0; i < LED_NUM; i++){
        uint8_t z = (uint8_t)(i / ZONE_LEN);
        uint32_t zt = (t > (uint32_t)z * 260) ? (t - (uint32_t)z * 260) : 0;
        uint8_t grow = (zt >= 600) ? 255 : (uint8_t)(zt * 255 / 600);  // 分区依次亮起
        f = (uint8_t)(60 + (uint16_t)grow * 105 / 255);                // 60~165
        f = (uint8_t)(50 + (uint16_t)f * (60 + (uint16_t)breath * 195 / 255) / 255);
        zone_add(i, f, sparkle8(i, t));
      }
      break;
    }
    case EFF_IDLE:                            // 待机：低亮度缓慢波浪 + 稀疏星光
      for(i = 0; i < LED_NUM; i++){
        uint8_t w = tri8((uint32_t)i * 224 + t / 26);       // 沿带缓慢起伏
        f = (uint8_t)(50 + (uint16_t)w * 26 / 255);         // 50~76
        zone_add(i, f, sparkle8(i, t) / 3);
      }
      break;

    case EFF_FLASH: {                         // 唤醒：涟漪从 1 号向外扩散
      if(t >= 1100){ led_set_effect(EFF_IDLE); t = 0; }
      uint8_t radius = (uint8_t)(t * 96 / 1100);            // 0~95
      for(i = 0; i < LED_NUM; i++){
        int16_t d = (int16_t)i - (int16_t)radius;
        uint8_t f = 70;
        if(d >= -6 && d <= 6){                              // 涟漪环
          uint8_t k = (uint8_t)(255 - (uint8_t)(d < 0 ? -d : d) * 34);
          f = (uint8_t)(70 + (uint16_t)k * 185 / 255);
        }
        if(i < 2 * ZONE_LEN && ((t / 130) % 2 == 0)) f = 255;  // 1-32 号微闪
        zone_add(i, f, sparkle8(i, t) / 2);
      }
      break;
    }
    case EFF_FLOW: {                          // 迎宾：三层不同速度的波叠加流动
      uint32_t w1 = t / 9;                    // 快波
      uint32_t w2 = t / 26;                   // 中波
      for(i = 0; i < LED_NUM; i++){
        uint8_t a = tri8((uint32_t)i * 34 + w1);            // 快波沿带推进
        uint8_t b = tri8((uint32_t)i * 12 + w2);            // 慢波拉伸
        uint8_t k = (uint8_t)(((uint16_t)a * 2 + b) / 3);   // 2:1 混合
        f = (uint8_t)(85 + (uint16_t)k * 170 / 255);        // 85~255
        zone_add(i, f, sparkle8(i, t));
      }
      break;
    }
    case EFF_CHASE: {                         // 出发：三个追光头 + 彗尾 + 尾迹火花
      for(i = 0; i < LED_NUM; i++){
        uint8_t f = 45;                                     // 底色微光
        for(uint8_t h = 0; h < 3; h++){                     // 三个头均匀分布
          uint8_t head = (uint8_t)(((t / 55) + h * LED_NUM / 3) % LED_NUM);
          uint8_t d = (uint8_t)((i + LED_NUM - head) % LED_NUM);
          if(d == 0){
            if(255 > f) f = 255;                            // 亮头
          }else if(d < 9){
            uint8_t k = (uint8_t)(255 - (uint16_t)d * 26);  // 彗尾渐隐
            uint8_t v = (uint8_t)(60 + (uint16_t)k * 160 / 255);
            if(v > f) f = v;
          }
        }
        zone_add(i, f, sparkle8(i, t) / 2);
      }
      break;
    }
    case EFF_GRAD: {                          // 讲故事：滚动渐变 + 分区错相 + 星光
      for(i = 0; i < LED_NUM; i++){
        uint8_t z = (uint8_t)(i / ZONE_LEN);
        uint8_t a = tri8((uint32_t)i * 30 + t / 7);                  // 沿带滚动波
        uint8_t b = smooth8((uint32_t)t * 2 + (uint32_t)z * 170);    // 分区错相呼吸
        uint8_t k = (uint8_t)(((uint16_t)a + b) / 2);
        f = (uint8_t)(75 + (uint16_t)k * 180 / 255);                 // 75~255
        zone_add(i, f, sparkle8((uint8_t)(i * 3), t));
      }
      break;
    }
    case EFF_ALT: {                           // 蟹稻共生：区交替 + 区内逐颗扫描
      uint8_t phase = (uint8_t)((t / 320) & 1);
      uint8_t scan  = (uint8_t)((t / 30) % ZONE_LEN);              // 区内扫描位置
      for(i = 0; i < LED_NUM; i++){
        uint8_t z  = (uint8_t)(i / ZONE_LEN);
        uint8_t zi = (uint8_t)(i % ZONE_LEN);
        uint8_t f  = (((z + phase) & 1) == 0) ? 210 : 55;          // 区亮暗交替
        if(zi == scan){
          f = 255;                                                 // 扫描亮头
        }else{
          uint8_t d = (uint8_t)((zi + ZONE_LEN - scan) % ZONE_LEN);
          if(d < 4) f = (uint8_t)(f + (uint16_t)(4 - d) * 10 > 255 ? 255 : f + (uint16_t)(4 - d) * 10);
        }
        zone_add(i, f, sparkle8(i, t) / 3);
      }
      break;
    }
    case EFF_BREATH: {                        // 丰收：整体呼吸 + 双向奔跑光点 + 密集星光
      uint8_t env = smooth8(t * 2);                                // 呼吸包络
      uint8_t p1 = (uint8_t)((t / 22) % LED_NUM);                  // 正向光点
      uint8_t p2 = (uint8_t)(LED_NUM - 1 - (t / 30) % LED_NUM);    // 反向光点
      for(i = 0; i < LED_NUM; i++){
        f = (uint8_t)(70 + (uint16_t)env * 150 / 255);
        uint8_t d1 = (uint8_t)((i + LED_NUM - p1) % LED_NUM);
        uint8_t d2 = (uint8_t)((i + LED_NUM - p2) % LED_NUM);
        if(d1 == 0 || d2 == 0) f = 255;
        else if(d1 < 4 || d2 < 4) {
          uint8_t v = (uint8_t)(f + 55);
          f = (v > 255) ? 255 : v;
        }
        zone_add(i, f, sparkle8(i, t));
      }
      break;
    }
    case EFF_FADE: {                          // 再见：整体渐暗 + 由尾到头逐颗熄灭
      if(t >= 1600){ led_set_effect(EFF_IDLE); t = 1600; }
      uint8_t env = (uint8_t)(255 - t * 185 / 1600);               // 255 → 70
      uint8_t cut = (uint8_t)(t * LED_NUM / 1600);                 // 熄灭边界
      for(i = 0; i < LED_NUM; i++){
        uint8_t f = (i < (LED_NUM - cut)) ? env : 40;              // 越界压到最低
        zone_set(i, f);
      }
      break;
    }
    case EFF_POEM: {                          // 背首古诗：四区像念诗句一样逐段点亮
      for(i = 0; i < LED_NUM; i++){
        uint8_t z = (uint8_t)(i / ZONE_LEN);
        uint32_t zt = (t > (uint32_t)z * 700) ? (t - (uint32_t)z * 700) : 0;
        uint8_t lit = (zt >= 450) ? 255 : (uint8_t)(zt * 255 / 450);        // 本段由暗到亮
        uint8_t shimmer = tri8((uint32_t)i * 20 + t / 18);                  // 段内细密起伏
        uint8_t f = (uint8_t)(45 + (uint16_t)lit * (175 + (uint16_t)shimmer * 35 / 255) / 255);
        if(zt < 450){                                                       // 点亮瞬间再提亮
          uint16_t v = (uint16_t)f + (uint16_t)(450 - zt) * 60 / 450;
          f = (uint8_t)(v > 255 ? 255 : v);
        }
        zone_add(i, f, sparkle8((uint8_t)(i * 5), t) / 2);
      }
      break;
    }
    default:
      for(i = 0; i < LED_NUM; i++) zone_set(i, 60);
      break;
  }
  strip.pixel_show();
}

/* ================= 灯带 + 喷雾后台任务（40ms 刷新） ================= */
void led_spray_task(){
  while(1){
    uint32_t now = millis();

    // 1. 硬超时看门狗：无论状态如何，开启超过 2.3 秒一律强关并置故障标志
    if(spray_on && (uint32_t)(now - spray_on_at) >= SPRAY_HARD_MAX_MS){
      spray_pin_write(0);
      spray_on    = 0;
      spray_off_at = 0;
      spray_on_at  = 0;
      spray_last_end = now;
      spray_fault  = 1;          // 标记异常，便于排查
    }
    // 2. 正常到时关断
    else if(spray_on && (int32_t)(now - spray_off_at) >= 0){
      spray_pin_write(0);
      spray_on = 0;
      spray_on_at = 0;
      spray_last_end = now;
    }
    // 3. 未允许喷雾时，持续把引脚压在关闭电平（防止意外被拉起）
    else if(!spray_on && !spray_allow){
      spray_pin_write(0);
    }

    // 4. 只有满足全部条件才启动喷雾：允许 + 队列有请求 + 延迟到点 + 间隔够
    if(!spray_on && spray_allow && spray_q_cnt > 0){
      spray_req_t req;
      taskENTER_CRITICAL();
      req = spray_q[0];
      taskEXIT_CRITICAL();
      bool gap_ok = (spray_last_end == 0) ||
                    ((uint32_t)(now - spray_last_end) >= SPRAY_GAP_MS);
      if((int32_t)(now - req.start_at) >= 0 && gap_ok){
        taskENTER_CRITICAL();
        for(uint8_t k = 1; k < spray_q_cnt; k++) spray_q[k - 1] = spray_q[k];
        spray_q_cnt--;
        taskEXIT_CRITICAL();
        spray_pin_write(1);
        spray_on     = 1;
        spray_on_at  = now;
        spray_off_at = now + req.dur_ms;
      }
    }
    // 5. 灯效刷新（非阻塞，播报期间持续可见）
    led_render();

    delay(40);
  }
  vTaskDelete(NULL);
}

/* ================= 语音识别成功钩子 ================= */
void ASR_CODE(){
  // 唤醒后保持对话 30 秒，必须写在 ASR_CODE 中才有效
  set_state_enter_wakeup(30000);
  pending_id = (int32_t)snid;
  pending_flag = 1;
}

/* ================= 命令分发任务：先立灯效与喷雾，再播语音 ================= */
void voice_task(){
  while(1){
    if(pending_flag){
      pending_flag = 0;
      switch(pending_id){
        case 0:                                   // 唤醒词：涟漪微闪，不喷雾
        case 8:
          led_set_effect(EFF_FLASH);
          break;
        case 1:                                   // 迎宾：金橙流动 + 喷雾 1.5 秒
          led_set_effect(EFF_FLOW);
          spray_request(1500, 150);               // 先亮灯 150ms 再喷雾
          play_audio(10500);                      // 播报结束（命令结束）
          led_set_effect(EFF_IDLE);               // 回到待机灯效
          break;
        case 2:                                   // 出发：追光 + 喷雾 1 秒
          led_set_effect(EFF_CHASE);
          spray_request(1000, 150);
          play_audio(10501);
          led_set_effect(EFF_IDLE);
          break;
        case 3:                                   // 讲故事：滚动渐变 + 间歇轻喷
          led_set_effect(EFF_GRAD);
          spray_request(800, 150);                // 第一次轻喷
          spray_request(700, 3400);               // 间隔满 3 秒后再轻喷一次
          play_audio(10502);
          led_set_effect(EFF_IDLE);
          break;
        case 4:                                   // 蟹稻共生：区交替 + 喷雾 1 秒
          led_set_effect(EFF_ALT);
          spray_request(1000, 150);
          play_audio(10503);
          led_set_effect(EFF_IDLE);
          break;
        case 5:                                   // 丰收：呼吸 + 喷雾 1.8 秒
          led_set_effect(EFF_BREATH);
          spray_request(1800, 150);
          play_audio(10504);
          led_set_effect(EFF_IDLE);
          break;
        case 6:                                   // 再见：渐暗回微光，强制关喷雾
          spray_force_off();
          led_set_effect(EFF_FADE);               // 渐暗效果自身会过渡到待机
          play_audio(10505);
          led_set_effect(EFF_IDLE);
          break;
        case 7:                                   // 背首古诗：书卷逐段点亮，不喷雾
          led_set_effect(EFF_POEM);
          play_audio(10506);
          led_set_effect(EFF_IDLE);
          break;
        default:
          break;
      }
      pending_id = -1;
    }
    delay(10);
  }
  vTaskDelete(NULL);
}

/* ================= 待机/超时：关喷雾、回微光 ================= */
void sys_sleep_hook(){
  pending_flag = 0;
  pending_id = -1;
  spray_force_off();          // 超时、异常一律强制关喷雾
  led_set_effect(EFF_IDLE);
}

/* ================= 系统启动后的初始化 ================= */
void hardware_init(){
  vol_set(6);                                   // 音量与语音配置 vol:6 一致
  strip.setBrightness(LED_BRIGHT);              // 全局亮度限 25%
  strip.pixel_init(LED_NUM);
  strip.pixel_clear();
  strip.pixel_show();                           // 上电先全灭，避免异常长亮
  digitalWrite(PIN_SPRAY, 0);                   // 上电喷雾器关闭
  spray_on = 0;
  spray_last_end = 0;

  led_set_effect(EFF_WELCOME);                  // 上电暖金渐亮呼吸一次

  xTaskCreate(led_spray_task, "led_spray_task", 512, NULL, 5, NULL);
  xTaskCreate(voice_task, "voice_task", 512, NULL, 4, NULL);
  vTaskDelete(NULL);
}

/* ================= 硬件前初始化 ================= */
void setup(){
  // 语音识别与播报走 PSR 板载默认通道，麦克风/功放引脚不做任何改动
  // 灯带数据脚 PA2
  setPinFun(PIN_LED, FIRST_FUNCTION);
  pinMode(PIN_LED, output);
  digitalWrite(PIN_LED, 0);
  // 喷雾控制脚 PA3，高电平触发，上电默认低电平关闭
  setPinFun(PIN_SPRAY, FIRST_FUNCTION);
  pinMode(PIN_SPRAY, output);
  digitalWrite(PIN_SPRAY, 0);
}

