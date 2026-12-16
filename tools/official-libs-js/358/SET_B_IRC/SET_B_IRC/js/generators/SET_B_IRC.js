Blockly.Arduino['stc8h_b_set_irc'] = function(block) {
    var dropdown_hz = block.getFieldValue('hz');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "mylib/rcclock.h"] = '#include "' + "myLib/rcclock.h" + '"'
    var hz_num;
    hz_num="24000000";
    
    if(dropdown_hz=="IRC_22M_1184")hz_num="22118400";
    if(dropdown_hz=='IRC_24M')hz_num="24000000";
    if(dropdown_hz=='IRC_27M')hz_num="27000000";
    if(dropdown_hz=='IRC_30M')hz_num="30000000";
    if(dropdown_hz=='IRC_33M_1776')hz_num="33177600";
    if(dropdown_hz=='IRC_35M')hz_num="35000000";
    if(dropdown_hz=='IRC_36M_864')hz_num="36864000";
    if(dropdown_hz=='IRC_40M')hz_num="40000000";
    if(dropdown_hz=='IRC_44M_2368')hz_num="44236800";
    if(dropdown_hz=='IRC_48M')hz_num="48000000";
     Blockly.Arduino.setups_["sys_clk=" + dropdown_hz + ";"] = "sys_clk=" + hz_num+ ";"
    var code = 'rcclock_set_irc(' + dropdown_hz + ');' + '\n';
    return code;
};
