Blockly.Arduino['stc32g_set_irc'] = function(block) {
    var dropdown_hz = block.getFieldValue('hz');
    var dropdown_pll = block.getFieldValue('pll');
    var text_div = block.getFieldValue('DIV');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "mylib/rcclock.h"] = '#include "' + "myLib/rcclock.h" + '"'
    Blockly.Arduino.definitions_['define_' + dropdown_hz] = '#define ' + dropdown_hz
    
    var hz_num;
    hz_num=11059200;
    
    if(dropdown_hz=="IRC_22M_1184")hz_num=22118400;
    if(dropdown_hz=='IRC_24M')hz_num=24000000;
    if(dropdown_hz=='IRC_27M')hz_num=27000000;
    if(dropdown_hz=='IRC_30M')hz_num=30000000;
    if(dropdown_hz=='IRC_33M_1776')hz_num=33177600;
    if(dropdown_hz=='IRC_35M')hz_num=35000000;
    if(dropdown_hz=='IRC_36M_864')hz_num=36864000;
    if(dropdown_hz=='IRC_40M')hz_num=40000000;
    if(dropdown_hz=='IRC_44M_2368')hz_num=44236800;
    if(dropdown_hz=='X_11M_0592')hz_num=11059200;
    if(dropdown_hz=='IRC_48M')hz_num=48000000;
    if(dropdown_hz=='X_12M')hz_num=12000000;
    if(dropdown_hz=='X_24M')hz_num=24000000;
    
    if((hz_num%12000000)==0){
    Blockly.Arduino.definitions_['define_' + dropdown_pll] = '#define ' + dropdown_pll
    }else{
    if(dropdown_pll=='PLL_NO')
    {
    Blockly.Arduino.definitions_['define_' + dropdown_pll] = '#define ' + dropdown_pll
    }else{
    Blockly.Arduino.definitions_['define_erro1'] ='错误：PLL只支持12M、24M、48M的内部和外部晶振'
    }
    }
    
    if(dropdown_pll=='PLL_96M')hz_num=96000000;
    if(dropdown_pll=='PLL_144M')hz_num=144000000;
    
    if(dropdown_hz=='IRC_32K')hz_num=32000;
    if(dropdown_hz=='X_32K')hz_num=32768;
    hz_num=hz_num/text_div;
    var hz_zs=Math.ceil(hz_num);
    if(hz_zs>40000000){
    Blockly.Arduino.definitions_['define_erro2'] ='错误：工作主频不能超过40M'
    }
     Blockly.Arduino.setups_["sys_clk=" + dropdown_hz + ";"] = "sys_clk=" + hz_zs+ ";"
    var code = "rcclock_set_irc(" + text_div + ");" + "\n";
    return code;
};
