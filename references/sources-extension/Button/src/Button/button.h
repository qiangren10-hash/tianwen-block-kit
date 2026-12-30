/**
  * 使用定时器来轮询Key_Scan()函数，定时节拍为2ms,
  * 状态转换时间为10ms,即每次进入switch case语句的时间差为10ms
  * 利用该10ms的间隙跳过按键抖动
  */
#ifndef __BUTTON_H
#define __BUTTON_H

#ifdef __cplusplus
extern "C" {
#endif

#include <CH32V003.h>

typedef enum
{
    KEY_CHECK = 0,
    KEY_COMFIRM = 1,
    KEY_RELEASE = 2
}KEY_STATE;

typedef enum 
{
    NULL_KEY = 0,
    SHORT_KEY =1,
    LONG_KEY
}KEY_TYPE;

//按键对应的IO管脚 KEY1  PA.2
#define KEY_IO_RCC        RCC_APB2Periph_GPIOA      
#define KEY_IO_PORT       GPIOA
#define KEY_IO_PIN        GPIO_Pin_2

//Key: 1:高电平，按键未按下， 0：低电平，按键按下
#define Key  GPIO_ReadInputDataBit(KEY_IO_PORT,KEY_IO_PIN)

//extern u8 g_KeyFlag;
//extern KEY_TYPE g_KeyActionFlag; 

//单个按键事件
//#define SingleKeyEvent

//单个按键实现长按和短按
#define SingleKey_LongShort_Event	1
void Key_Scan(void);

KEY_STATE KeyState =KEY_CHECK;      // 初始化按键状态为检测状态
uint8_t KeyFlag = 0;                // 按键有效标志，0： 按键值无效； 1：按键值有效

KEY_TYPE g_KeyActionFlag;		    //用于区别长按和短按
/*
 * 单个按键检测短按和长按事件
 * 短按：时间 10ms < T < 1 s, 长按：时间 T >1 s
 * 功能：使用状态机方式，扫描单个按键；扫描周期为10ms,10ms刚好跳过抖动；
 * 状态机使用switch case语句实现状态之间的跳转
 * lock变量用于判断是否是第一次进行按键确认状态
 * ：长按键事件提前执行，短按键事件释放后才执行
 */
void Key_Scan(void)
{
    static uint8_t TimeCnt = 0;
    static uint8_t lock = 0;
    switch (KeyState)
    {
      //按键未按下状态，此时判断Key的值
      case   KEY_CHECK:    
          if(!Key)   
          {
              KeyState =  KEY_COMFIRM;  //如果按键Key值为0，说明按键开始按下，进入下一个状态 
          }
          TimeCnt = 0;                  //计数复位
          lock = 0;
          break;
          
      case   KEY_COMFIRM:
          if(!Key)                     //查看当前Key是否还是0，再次确认是否按下
          {
              if(!lock)   lock = 1;
              
              TimeCnt++;  
              
              /*按键时长判断*/
              if(TimeCnt > 100)            // 长按 1 s
              {
                  g_KeyActionFlag = LONG_KEY;
                  TimeCnt = 0;  
                  lock = 0;               //重新检查
                  KeyState =  KEY_RELEASE;    // 需要进入按键释放状态
              }                
                              
          }   
          else                       
          {
              if(1==lock)                // 不是第一次进入，  释放按键才执行
              {

                  g_KeyActionFlag = SHORT_KEY;          // 短按
                  KeyState =  KEY_RELEASE;    // 需要进入按键释放状态 
              }
              
              else                          // 当前Key值为1，确认为抖动，则返回上一个状态
              {
                  KeyState =  KEY_CHECK;    // 返回上一个状态
              }
      
          } 
          break;
          
        case  KEY_RELEASE:
            if(Key)                     //当前Key值为1，说明按键已经释放，返回开始状态
            { 
                KeyState =  KEY_CHECK;    
            }
            break;
            
        default: break;
    }    
}


#ifdef __cplusplus
}
#endif

#endif /* __BUTTON_H */
