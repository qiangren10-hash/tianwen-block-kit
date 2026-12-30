#include "asr.h"
extern "C"{ void * __dso_handle = 0 ;}
#include "setup.h"

uint32_t snid;
void ASR_CODE();

//{speak:小蝶-清新女声,vol:10,speed:10,platform:haohaodada}
//{playid:10001,voice:欢迎使用智能管家，用智能管家唤醒我。}
//{playid:10002,voice:我退下了，用智能管家唤醒我}

/*描述该功能...
*/
void ASR_CODE(){
  switch (snid) {
   case 1:
    digitalWrite(4,0);
    break;
   case 2:
    digitalWrite(4,1);
    break;
  }

}

void setup()
{
  //{ID:0,keyword:"唤醒词",ASR:"智能管家",ASRTO:"我在"}
  //{ID:1,keyword:"命令词",ASR:"打开灯光",ASRTO:"灯已打开"}
  //{ID:2,keyword:"命令词",ASR:"关闭灯光",ASRTO:"灯已关闭"}
  pinMode(4,output);
  setPinFun(4,FIRST_FUNCTION);
}

