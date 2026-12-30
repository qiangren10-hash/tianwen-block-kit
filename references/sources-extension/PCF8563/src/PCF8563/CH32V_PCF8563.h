#ifndef  _PCF8563_H
#define  _PCF8563_H

/* the read and write values for pcf8563 rtcc */
/* these are adjusted for arduino */
#define PCF8563_ADDR_R              0xa3
#define PCF8563_ADDR_W              0xa2

/* register addresses in the rtc */
#define PCF8563_STAT1_ADDR     0x0
#define PCF8563_STAT2_ADDR     0x01
#define PCF8563_SEC_ADDR       0x02
#define PCF8563_MIN_ADDR       0x03
#define PCF8563_HR_ADDR        0x04
#define PCF8563_DAY_ADDR       0x05
#define PCF8563_WEEKDAY_ADDR   0x06
#define PCF8563_MONTH_ADDR     0x07
#define PCF8563_YEAR_ADDR      0x08
#define PCF8563_ALRM_MIN_ADDR  0x09
#define PCF8563_SQW_ADDR       0x0D
#define PCF8563_TIMER1_ADDR    0x0E
#define PCF8563_TIMER2_ADDR    0x0F

/* setting the alarm flag to 0 enables the alarm.
 * set it to 1 to disable the alarm for that value.
 */
#define PCF8563_ALARM          0x80
#define PCF8563_ALARM_AIE      0x02
#define PCF8563_ALARM_AF       0x08
/* optional val for no alarm setting */
#define PCF8563_NO_ALARM       99

#define PCF8563_TIMER_TIE      0x01  // Timer Interrupt Enable

#define PCF8563_TIMER_TF       0x04  // Timer Flag, read/write active state
                                     // When clearing, be sure to set RTCC_TIMER_AF
                                     // to 1 (see note above).
#define PCF8563_TIMER_TI_TP    0x10  // 0: INT is active when TF is active
                                     //    (subject to the status of TIE)
                                     // 1: INT pulses active
                                     //    (subject to the status of TIE);
                                     // Note: TF stays active until cleared
                                     // no matter what PCF8563_TIMER_TI_TP is.
#define PCF8563_TIMER_TD10     0x03  // Timer source clock, PCF8563_TMR_1MIN saves power
#define PCF8563_TIMER_TE       0x80  // Timer 1:enable/0:disable

/* 倒计数定时器时钟频率选择表 */
#define PCF8563_TMR_4096HZ      0x00
#define PCF8563_TMR_64Hz        0x01
#define PCF8563_TMR_1Hz         0x02
#define PCF8563_TMR_1MIN        0x03

#define PCF8563_CENTURY_MASK    0x80
#define PCF8563_VLSEC_MASK      0x80

/* date format flags */
#define PCF8563_DATE_WORLD      0x01
#define PCF8563_DATE_ASIA       0x02
#define PCF8563_DATE_US         0x04
#define PCF8563_DATE_CZ         0x05

/* time format flags */
#define PCF8563_TIME_HMS        0x01
#define PCF8563_TIME_HM         0x02
#define PCF8563_TIME_HMS_12     0x03
#define PCF8563_TIME_HM_12      0x04

/* 方波输出频率选择表 */
#define PCF8563_SQW_DISABLE     0x00
#define PCF8563_SQW_32KHZ       0x80
#define PCF8563_SQW_1024HZ      0x81
#define PCF8563_SQW_32HZ        0x82
#define PCF8563_SQW_1HZ         0x83

#include "CH32V_SOFTIIC.h"

class PCF8563 {
public:
    PCF8563(uint8_t sdapin,uint8_t sclpin);

    void zeroClock();  /* Zero date/time, alarm / timer, default clkout */
    void clearStatus(); /* set both status bytes to zero */
    uint8_t readStatus2();
    void clearVoltLow(void); /* Only clearing is possible */

    void getDateTime();     /* get date and time vals to local vars */
    void setDateTime(uint16_t year, uint8_t month, uint8_t day, uint8_t weekday, 
                            uint8_t hour,uint8_t minute, uint8_t sec);
    void getAlarm();  // same as getDateTime
    bool alarmEnabled();  // true if alarm interrupt is enabled
    bool alarmActive();   // true if alarm is active (going off)
    void enableAlarm(); /* activate alarm flag and interrupt */
    /* set alarm vals, 99=ignore */
    void setAlarm(uint8_t min, uint8_t hour, uint8_t day, uint8_t weekday);
    void clearAlarm(); /* clear alarm flag and interrupt */
    void resetAlarm();  /* clear alarm flag but leave interrupt unchanged */

    bool timerEnabled();  // true if timer and interrupt is enabled
    bool timerActive();   // true if timer is active (going off)
    void enableTimer(void); // activate timer flag and interrupt
    void setTimer(uint8_t value, uint8_t frequency, bool is_pulsed);  // set value & frequency
    void clearTimer(void); // clear timer flag, and interrupt, leave value unchanged
    void resetTimer(void); // same as clearTimer() but leave interrupt unchanged */

    void setSquareWave(uint8_t frequency);
    void clearSquareWave();

    int leapDaysBetween(uint8_t year_start, uint8_t year_end) const; //返回2个年份之间的闰日数
    bool isLeapYear(int year) const;  //如果是闰年返回True
    uint8_t daysInMonth(uint16_t year, uint8_t month) const;  //返回某年某月的天数
    uint8_t daysInYear(uint16_t year, uint8_t month, uint8_t day) const;  //返回从某一天算起的那年剩余天数
    uint8_t whatWeekday(int year, uint8_t month, uint8_t day) const; //返回某天是星期几（0-6）

    bool getVoltLow();
    uint8_t getSecond(); //获取秒
    uint8_t getMinute(); //获取分钟
    uint8_t getHour(); //获取小时
    uint8_t getDay();  //获取日期
    uint8_t getMonth(); //获取月
    uint16_t getYear(); //获取年
    bool getCentury(); //获取世纪，0代表20xx , 1代表19xx
    uint8_t getWeekday();  //获取周
    uint8_t getStatus1();
    uint8_t getStatus2();

    uint8_t getAlarmMinute();
    uint8_t getAlarmHour();
    uint8_t getAlarmDay();
    uint8_t getAlarmWeekday();

    uint8_t getTimerControl();
    uint8_t getTimerValue();

    void begin();   //初始化
    void setTime(uint8_t hour, uint8_t minute, uint8_t sec);  //设置时间
    void getTime();  //获取时间
    void setDate(uint16_t year, uint8_t month, uint8_t day, uint8_t weekday); //设置日期
    void getDate();  //获取日期

private:
    /* methods */
    uint8_t decToBcd(uint8_t value);
    uint8_t bcdToDec(uint8_t value);
    /* time variables */
    uint8_t hour;
    uint8_t hour12;
    bool am;
    uint8_t minute;
    bool volt_low; 
    uint8_t sec;
    uint8_t day;
    uint8_t weekday;
    uint8_t month;
    uint16_t year;
    /* alarm */
    uint8_t alarm_hour;
    uint8_t alarm_minute;
    uint8_t alarm_weekday;
    uint8_t alarm_day;
    /* CLKOUT */
    uint8_t squareWave;
    /* timer */
    uint8_t timer_control;
    uint8_t timer_value;
    /* support */
    uint8_t status1;
    uint8_t status2;
    bool century;

    char strOut[9];
    char strDate[11];

    uint8_t _sdapin;
    uint8_t _sclpin;
    KSoftIIC pcf8563_softiic;
};

PCF8563::PCF8563(uint8_t sdapin,uint8_t sclpin)
{
    _sdapin = sdapin;
    _sclpin = sclpin;
}


//========================================================================
// 描述: 返回开始年(包括)和结束年(不包括)之间的闰日(指2月29)数.
// 参数: year_start:开始年;year_end:结束年.
// 返回: none.
//========================================================================
inline int PCF8563::leapDaysBetween(uint8_t year_start,uint8_t year_end) const 
{
    // Credit: Victor Haydin via stackoverflow.com
    int span_start = year_start;
    int span_end = year_end - 1;  // less year_end
    // Subtract leap-years before span_start, from leap-years before span_end
    return ((span_end / 4) - (span_end / 100) + (span_end / 400)) -
           ((span_start / 4) - (span_start / 100) + (span_start / 400));
}

//========================================================================
// 描述: 判断是否是闰年.
// 参数: year:年.
// 返回: none.
//========================================================================
inline bool PCF8563::isLeapYear(int year) const
{
    if ((year % 4) != 0)
        return false;
    else if ((year % 100) != 0)
        return true;
    else if ((year % 400) != 0)
        return false;
    else
        return true;
}

//========================================================================
// 描述: 返回某年某月包含的天数.
// 参数: year:年;month:月(1-12).
// 返回: none.
//========================================================================
inline uint8_t PCF8563::daysInMonth(uint16_t year,uint8_t month) const
{
    const int days[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    uint8_t dim = days[month - 1];
    if (month == 2 && isLeapYear(year))
        dim += 1;
    return dim;
}

//========================================================================
// 描述: 返回该年还剩余的天数.
// 参数: year:年;month:月;day:日.
// 返回: none.
//========================================================================
inline uint8_t PCF8563::daysInYear( uint16_t year,uint8_t month,uint8_t day) const
{
    const int days[12] = {0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};
    uint8_t total = days[month - 1] + day;
    if ((month > 2) && isLeapYear(year))
        total += 1;
    return total;
}

//========================================================================
// 描述: 返回该日是星期几.
// 参数: year:年;month:月;day:日.
// 返回: none.
//========================================================================
inline uint8_t PCF8563::whatWeekday(int year, uint8_t month, uint8_t day) const
{
    // Credit: Tomohiko Sakamoto
    // http://en.wikipedia.org/wiki/Determination_of_the_day_of_the_week
    year -= (month < 3);
    static int trans[] = {0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4};
    return (year + year / 4 - year / 100 + year / 400 +
            trans[month - 1] + day) % 7;
}

//========================================================================
// 描述: dec转bcd码.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::decToBcd(uint8_t val)
{
    return ( (val/10*16) + (val%10) );
}

//========================================================================
// 描述: bcd转dec码.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::bcdToDec(uint8_t val)
{
    return ( (val/16*10) + (val%16) );
}

//========================================================================
// 描述: 寄存器值配置.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::zeroClock()
{
    pcf8563_softiic.start(PCF8563_ADDR_W);    // Issue I2C start signal
    pcf8563_softiic.write((uint8_t)0x0);        // start address

    pcf8563_softiic.write((uint8_t)0x0);     //control/status1
    pcf8563_softiic.write((uint8_t)0x0);     //control/status2
    pcf8563_softiic.write((uint8_t)0x00);    //set seconds to 0 & VL to 0
    pcf8563_softiic.write((uint8_t)0x00);    //set minutes to 0
    pcf8563_softiic.write((uint8_t)0x00);    //set hour to 0
    pcf8563_softiic.write((uint8_t)0x01);    //set day to 1
    pcf8563_softiic.write((uint8_t)0x00);    //set weekday to 0
    pcf8563_softiic.write((uint8_t)0x81);    //set month to 1, century to 1900
    pcf8563_softiic.write((uint8_t)0x00);    //set year to 0
    pcf8563_softiic.write((uint8_t)0x80);    //minute alarm value reset to 00
    pcf8563_softiic.write((uint8_t)0x80);    //hour alarm value reset to 00
    pcf8563_softiic.write((uint8_t)0x80);    //day alarm value reset to 00
    pcf8563_softiic.write((uint8_t)0x80);    //weekday alarm value reset to 00
    pcf8563_softiic.write((uint8_t)PCF8563_SQW_32KHZ); //set SQW to default, see: setSquareWave
    pcf8563_softiic.write((uint8_t)0x0);     //timer off
    pcf8563_softiic.stop();
}

//========================================================================
// 描述: 清除状态.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::clearStatus()
{
    pcf8563_softiic.start(PCF8563_ADDR_W);    // Issue I2C start signal
    pcf8563_softiic.write((uint8_t)0x0);
    pcf8563_softiic.write((uint8_t)0x0);                 //control/status1
    pcf8563_softiic.write((uint8_t)0x0);                 //control/status2
    pcf8563_softiic.stop();
}

//========================================================================
// 描述: 获取status2状态.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::readStatus2()
{
    getDateTime();
    return getStatus2();
}

//========================================================================
// 描述: 清除VL状态.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::clearVoltLow(void)
{
    getDateTime();
    // Only clearing is possible on device (I tried)
    setDateTime(getYear(), getMonth(), getDay(), getWeekday(), 
                  getHour(),getMinute(), getSecond());
}

//========================================================================
// 描述: 读取rtc数据.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::getDateTime(void)
{
    uint8_t readBuffer[16] = {0};
    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_STAT1_ADDR);
    pcf8563_softiic.restart(PCF8563_ADDR_R);
    for (uint8_t i=0; i < 15; i++){
        readBuffer[i] = pcf8563_softiic.read(0);
    }
    readBuffer[16] = pcf8563_softiic.read(1);
    pcf8563_softiic.stop();

    // status bytes
    status1 = readBuffer[0];
    status2 = readBuffer[1];

    // time bytes
    volt_low = readBuffer[2] & PCF8563_VLSEC_MASK;  //VL_Seconds
    sec = bcdToDec(readBuffer[2] & ~PCF8563_VLSEC_MASK);
    minute = bcdToDec(readBuffer[3] & 0x7f);
    hour = bcdToDec(readBuffer[4] & 0x3f);
    if(bcdToDec(readBuffer[4] & 0x3f) > 12)
    {
        hour12 = bcdToDec(readBuffer[4] & 0x3f) - 12;
        am = false;
    }
    else
    {
        hour12 = hour;
        am = true;
    }
    
    // date bytes
    day = bcdToDec(readBuffer[5] & 0x3f);
    weekday = bcdToDec(readBuffer[6] & 0x07);
    //get raw month data uint8_t and set month and century with it.
    month = readBuffer[7];
    if (month & PCF8563_CENTURY_MASK)
        century = true;
    else
        century = false;
    month = month & 0x1f;
    month = bcdToDec(month);
    if(century == false){
        year = bcdToDec(readBuffer[8]) + 2000;
    }else{
        year = bcdToDec(readBuffer[8]) + 1900;
    }
        
    // alarm bytes
    alarm_minute = readBuffer[9];
    if(0x80 & alarm_minute)
        alarm_minute = PCF8563_NO_ALARM;
    else
        alarm_minute = bcdToDec(alarm_minute & 0x7f);
    alarm_hour = readBuffer[10];
    if(0x80 & alarm_hour)
        alarm_hour = PCF8563_NO_ALARM;
    else
        alarm_hour = bcdToDec(alarm_hour & 0x3f);
    alarm_day = readBuffer[11];
    if(0x80 & alarm_day)
        alarm_day = PCF8563_NO_ALARM;
    else
        alarm_day = bcdToDec(alarm_day  & 0x3f);
    alarm_weekday = readBuffer[12];
    if(0x80 & alarm_weekday)
        alarm_weekday = PCF8563_NO_ALARM;
    else
        alarm_weekday = bcdToDec(alarm_weekday  & 0x07);

    // CLKOUT_control 0x03 = 0b00000011
    squareWave = readBuffer[13] & 0x03;

    // timer bytes
    timer_control = readBuffer[14] & 0x03;
    timer_value = readBuffer[15];  // current value != set value when running
}

//========================================================================
// 描述: 写rtc数据.
// 参数: 年(2000-2099)，月(1-12)，日(1-31)，星期(0-6)，时(0-23)，分(0-59)，秒(0-59).
// 返回: none.
//========================================================================
void PCF8563::setDateTime(uint16_t year, uint8_t month, uint8_t day, uint8_t weekday, 
                            uint8_t hour,uint8_t minute, uint8_t sec)
{
    /* year val is 00 to 99, xx
        with the highest bit of month = century
        0=20xx
        1=19xx
        */
    month = decToBcd(month);
    if(year >= 2000){
        month &= ~PCF8563_CENTURY_MASK;
        year = year - 2000;
    }else{
        month |= PCF8563_CENTURY_MASK;
        year = year - 1900;
    }
    
    /* As per data sheet, have to set everything all in one operation */
    pcf8563_softiic.start(PCF8563_ADDR_W);    // Issue I2C start signal
    pcf8563_softiic.write(PCF8563_SEC_ADDR);       // send addr low uint8_t, req'd
    pcf8563_softiic.write(decToBcd(sec) &~PCF8563_VLSEC_MASK); //set sec, clear VL bit
    pcf8563_softiic.write(decToBcd(minute));    //set minutes
    pcf8563_softiic.write(decToBcd(hour));        //set hour
    pcf8563_softiic.write(decToBcd(day));            //set day
    pcf8563_softiic.write(decToBcd(weekday));    //set weekday
    pcf8563_softiic.write(month);                 //set month, century to 1
    pcf8563_softiic.write(decToBcd(year));        //set year to 99
    pcf8563_softiic.stop();
    // Keep values in-sync with device
    getDateTime();
}

//========================================================================
// 描述: 获取alarm.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::getAlarm()
{
    getDateTime();
}

//========================================================================
// 描述: 返回1，如果AIE使能.
// 参数: none.
// 返回: none.
//========================================================================
bool PCF8563::alarmEnabled()
{
    return getStatus2() & PCF8563_ALARM_AIE;
}

//========================================================================
// 描述: 返回1，如果AF使能.
// 参数: none.
// 返回: none.
//========================================================================
bool PCF8563::alarmActive()
{
    return getStatus2() & PCF8563_ALARM_AF;
}

//========================================================================
// 描述: 使能报警中断.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::enableAlarm()
{
    getDateTime();  // operate on current values
    //set status2 AF val to zero
    status2 &= ~PCF8563_ALARM_AF;
    //set TF to 1 masks it from changing, as per data-sheet
    status2 |= PCF8563_TIMER_TF;
    //enable the interrupt
    status2 |= PCF8563_ALARM_AIE;

    //enable the interrupt
    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_STAT2_ADDR);
    pcf8563_softiic.write((uint8_t)status2);
    pcf8563_softiic.stop();
}

//========================================================================
// 描述: 设置闹钟报警值(将其设为99则被忽略).
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::setAlarm(uint8_t min, uint8_t hour, uint8_t day, uint8_t weekday)
{
    getDateTime();  // operate on current values
    if (min < 99) {
        min = constrain(min, 0, 59);
        min = decToBcd(min);
        min &= ~PCF8563_ALARM;
    } else {
        min = 0x0; min |= PCF8563_ALARM;
    }

    if (hour < 99) {
        hour = constrain(hour, 0, 23);
        hour = decToBcd(hour);
        hour &= ~PCF8563_ALARM;
    } else {
        hour = 0x0; hour |= PCF8563_ALARM;
    }

    if (day < 99) {
        day = constrain(day, 1, 31);
        day = decToBcd(day); day &= ~PCF8563_ALARM;
    } else {
        day = 0x0; day |= PCF8563_ALARM;
    }

    if (weekday < 99) {
        weekday = constrain(weekday, 0, 6);
        weekday = decToBcd(weekday);
        weekday &= ~PCF8563_ALARM;
    } else {
        weekday = 0x0; weekday |= PCF8563_ALARM;
    }

    alarm_hour = hour;
    alarm_minute = min;
    alarm_weekday = weekday;
    alarm_day = day;

    // First set alarm values, then enable
    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_ALRM_MIN_ADDR);
    pcf8563_softiic.write((uint8_t)alarm_minute);
    pcf8563_softiic.write((uint8_t)alarm_hour);
    pcf8563_softiic.write((uint8_t)alarm_day);
    pcf8563_softiic.write((uint8_t)alarm_weekday);
    pcf8563_softiic.stop();

    PCF8563::enableAlarm();
}

//========================================================================
// 描述: 清除闹钟.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::clearAlarm()
{
    //set status2 AF val to zero to reset alarm
    status2 &= ~PCF8563_ALARM_AF;
    //set TF to 1 masks it from changing, as per data-sheet
    status2 |= PCF8563_TIMER_TF;
    //turn off the interrupt
    status2 &= ~PCF8563_ALARM_AIE;

    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_STAT2_ADDR);
    pcf8563_softiic.write((uint8_t)status2);
    pcf8563_softiic.stop();
}

//========================================================================
// 描述: 复位闹钟.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::resetAlarm()
{
    //set status2 AF val to zero to reset alarm
    status2 &= ~PCF8563_ALARM_AF;
    //set TF to 1 masks it from changing, as per data-sheet
    status2 |= PCF8563_TIMER_TF;

    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_STAT2_ADDR);
    pcf8563_softiic.write((uint8_t)status2);
    pcf8563_softiic.stop();
}

//========================================================================
// 描述: 如果使能定时器中断和控制则返回1.
// 参数: none.
// 返回: none.
//========================================================================
bool PCF8563::timerEnabled()
{
    if (getStatus2() & PCF8563_TIMER_TIE)
        if (timer_control & PCF8563_TIMER_TE)
            return true;
    return false;
}


//========================================================================
// 描述: 如果定时器活动的则返回1.
// 参数: none.
// 返回: none.
//========================================================================
bool PCF8563::timerActive()
{
    return getStatus2() & PCF8563_TIMER_TF;
}

//========================================================================
// 描述: 使能定时器和中断.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::enableTimer(void)
{
    getDateTime();
    //set TE to 1
    timer_control |= PCF8563_TIMER_TE;
    //set status2 TF val to zero
    status2 &= ~PCF8563_TIMER_TF;
    //set AF to 1 masks it from changing, as per data-sheet
    status2 |= PCF8563_ALARM_AF;
    //enable the interrupt
    status2 |= PCF8563_TIMER_TIE;

    // Enable interrupt first, then enable timer
    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_STAT2_ADDR);
    pcf8563_softiic.write((uint8_t)status2);
    pcf8563_softiic.stop();

    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_TIMER1_ADDR);
    pcf8563_softiic.write((uint8_t)timer_control);  // Timer starts ticking now!
    pcf8563_softiic.stop();
}


//========================================================================
// 描述: 设置倒计时值和频率.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::setTimer(uint8_t value, uint8_t frequency, bool is_pulsed)
{
    getDateTime();
    if (is_pulsed)
        status2 |= is_pulsed << 4;
    else
        status2 &= ~(is_pulsed << 4);
    timer_value = value;
    // TE set to 1 in enableTimer(), leave 0 for now
    timer_control |= (frequency & PCF8563_TIMER_TD10); // use only last 2 bits

    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_TIMER1_ADDR);
    pcf8563_softiic.write((uint8_t)timer_control);
    pcf8563_softiic.write((uint8_t)timer_value);
    pcf8563_softiic.stop();

    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_STAT2_ADDR);
    pcf8563_softiic.write((uint8_t)status2);
    pcf8563_softiic.stop();

    enableTimer();
}

//========================================================================
// 描述: 清除倒计时标志位和中断.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::clearTimer(void)
{
    getDateTime();
    //set status2 TF val to zero
    status2 &= ~PCF8563_TIMER_TF;
    //set AF to 1 masks it from changing, as per data-sheet
    status2 |= PCF8563_ALARM_AF;
    //turn off the interrupt
    status2 &= ~PCF8563_TIMER_TIE;
    //turn off the timer
    timer_control = 0;

    // Stop timer first
    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_TIMER1_ADDR);
    pcf8563_softiic.write((uint8_t)timer_control);
    pcf8563_softiic.stop();

    // clear flag and interrupt
    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_STAT2_ADDR);
    pcf8563_softiic.write((uint8_t)status2);
    pcf8563_softiic.stop();
}

//========================================================================
// 描述: 清除定时器标志，但不改变中断.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::resetTimer(void)
{
    getDateTime();
    //set status2 TF val to zero to reset timer
    status2 &= ~PCF8563_TIMER_TF;
    //set AF to 1 masks it from changing, as per data-sheet
    status2 |= PCF8563_ALARM_AF;

    pcf8563_softiic.start(PCF8563_ADDR_W);
    pcf8563_softiic.write((uint8_t)PCF8563_STAT2_ADDR);
    pcf8563_softiic.write((uint8_t)status2);
    pcf8563_softiic.stop();
}

//========================================================================
// 描述: 设置方波引脚输出.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::setSquareWave(uint8_t frequency)
{
    pcf8563_softiic.start(PCF8563_ADDR_W); 
    pcf8563_softiic.write((uint8_t)PCF8563_SQW_ADDR);
    pcf8563_softiic.write((uint8_t)frequency);
    pcf8563_softiic.stop();
}

//========================================================================
// 描述: 清除方波引脚输出.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::clearSquareWave()
{
    PCF8563::setSquareWave(PCF8563_SQW_DISABLE);
}

//========================================================================
// 描述: 初始化.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::begin()
{
    pcf8563_softiic.begin(_sdapin, _sclpin);

    pcf8563_softiic.start(PCF8563_ADDR_W);  
    pcf8563_softiic.write((uint8_t)0x0); 

    pcf8563_softiic.write((uint8_t)0x0);     //control/status1
    pcf8563_softiic.write((uint8_t)0x0);     //control/status2
    pcf8563_softiic.write((uint8_t)0x81);     //set seconds & VL
    pcf8563_softiic.write((uint8_t)0x01);    //set minutes
    pcf8563_softiic.write((uint8_t)0x01);    //set hour
    pcf8563_softiic.write((uint8_t)0x01);    //set day
    pcf8563_softiic.write((uint8_t)0x01);    //set weekday
    pcf8563_softiic.write((uint8_t)0x01);     //set month, century to 1
    pcf8563_softiic.write((uint8_t)0x01);    //set year to 99
    pcf8563_softiic.write((uint8_t)0x80);    //minute alarm value reset to 00
    pcf8563_softiic.write((uint8_t)0x80);    //hour alarm value reset to 00
    pcf8563_softiic.write((uint8_t)0x80);    //day alarm value reset to 00
    pcf8563_softiic.write((uint8_t)0x80);    //weekday alarm value reset to 00
    pcf8563_softiic.write((uint8_t)0x0);     //set SQW, see: setSquareWave
    pcf8563_softiic.write((uint8_t)0x0);     //timer off
    pcf8563_softiic.stop();
}

//========================================================================
// 描述: 设置时分秒时间.
// 参数: 时分秒.
// 返回: none.
//========================================================================
void PCF8563::setTime(uint8_t hour, uint8_t minute, uint8_t sec)
{
    getDateTime();
    setDateTime(getYear(), getMonth(), getDay(), getWeekday(), hour, minute, sec);
}

//========================================================================
// 描述: 设置日期.
// 参数: 时分秒.
// 返回: none.
//========================================================================
void PCF8563::setDate(uint16_t year, uint8_t month, uint8_t day, uint8_t weekday)
{
    getDateTime();
    setDateTime(year, month, day, weekday, getHour(), getMinute(), getSecond());
}

//========================================================================
// 描述: 获取日期.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::getDate()
{
    getDateTime();
}

//========================================================================
// 描述: 获取日期.
// 参数: none.
// 返回: none.
//========================================================================
void PCF8563::getTime()
{
    getDateTime();
}

//========================================================================
// 描述: 获取VL（掉电检测，当VDD低于Vlow，VL被置"1"）.
// 参数: none.
// 返回: none.
//========================================================================
bool PCF8563::getVoltLow(void)
{
    return volt_low;
}

//========================================================================
// 描述: 获取秒.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getSecond() {
    return sec;
}

//========================================================================
// 描述: 获取分.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getMinute() {
    return minute;
}

//========================================================================
// 描述: 获取时.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getHour() {
    return hour;
}

//========================================================================
// 描述: 获取闹钟的分.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getAlarmMinute() {
    return alarm_minute;
}

//========================================================================
// 描述: 获取闹钟的时.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getAlarmHour() {
    return alarm_hour;
}

//========================================================================
// 描述: 获取闹钟的日.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getAlarmDay() {
    return alarm_day;
}

//========================================================================
// 描述: 获取闹钟的周.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getAlarmWeekday() {
    return alarm_weekday;
}

//========================================================================
// 描述: 获取timer_control.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getTimerControl() {
    return timer_control;
}

//========================================================================
// 描述: 获取timer_value.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getTimerValue() {
    // Impossible to freeze this value, it could
    // be changing during read.  Multiple reads
    // required to check for consistency.
    uint8_t last_value;
    do {
        last_value = timer_value;
        getDateTime();
    } while (timer_value != last_value);
    return timer_value;
}

//========================================================================
// 描述: 获取日.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getDay() {
    return day;
}

//========================================================================
// 描述: 获取月.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getMonth() {
    return month;
}

//========================================================================
// 描述: 获取年.
// 参数: none.
// 返回: none.
//========================================================================
uint16_t PCF8563::getYear() {
    return year;
}

//========================================================================
// 描述: 获取世纪.
// 参数: none.
// 返回: none.
//========================================================================
bool PCF8563::getCentury() {
    return century;
}

//========================================================================
// 描述: 获取周.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getWeekday() {
    return weekday;
}

//========================================================================
// 描述: 获取status1.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getStatus1() {
    return status1;
}

//========================================================================
// 描述: 获取status2.
// 参数: none.
// 返回: none.
//========================================================================
uint8_t PCF8563::getStatus2() {
    return status2;
}





#endif //