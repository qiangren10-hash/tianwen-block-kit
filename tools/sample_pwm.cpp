#include "asr.h"
extern "C"{ void * __dso_handle = 0 ;}
#include "setup.h"

uint32_t snid;
void ASR_CODE();

//{speak:小蝶-清新女声,vol:10,speed:10,platform:haohaodada}
//{playid:10001,voice:欢迎使用好搭助手，用天问五幺唤醒我。}
//{playid:10002,voice:我退下了，用天问五幺唤醒我}

/*描述该功能...
*/
void ASR_CODE(){
  switch (snid) {
   case 1:
    pwm_set_duty(PWM2,250,1000);
    break;
   case 2:
    pwm_set_duty(PWM2,500,1000);
    break;
   case 3:
    pwm_set_duty(PWM2,750,1000);
    break;
   case 4:
    pwm_set_duty(PWM2,950,1000);
    break;
  }

}

void setup()
{
  //{ID:0,keyword:"唤醒词",ASR:"天问五幺",ASRTO:"我在"}
  //{ID:1,keyword:"命令词",ASR:"一档风速",ASRTO:"已执行"}
  //{ID:2,keyword:"命令词",ASR:"二档风速",ASRTO:"已执行"}
  //{ID:3,keyword:"命令词",ASR:"三档风速",ASRTO:"已执行"}
  //{ID:4,keyword:"命令词",ASR:"四档风速",ASRTO:"已执行"}
  pinMode(4,output);
  setPinFun(4,FIFTH_FUNCTION);
  PWM_enble(PWM2,1000,1000,500);
}

