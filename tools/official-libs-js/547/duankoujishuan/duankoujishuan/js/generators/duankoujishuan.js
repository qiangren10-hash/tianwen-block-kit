Blockly.Arduino['jishuan_kuang02'] = function(block) {
    var dropdown_name0 = block.getFieldValue('NAME0');
    var dropdown_name1 = block.getFieldValue('NAME1');
    var dropdown_name2 = block.getFieldValue('NAME2');
    var dropdown_name3 = block.getFieldValue('NAME3');
    var dropdown_name4 = block.getFieldValue('NAME4');
    var dropdown_name5 = block.getFieldValue('NAME5');
    var dropdown_name6 = block.getFieldValue('NAME6');
    var dropdown_name7 = block.getFieldValue('NAME7');
    // TODO: Assemble Arduino into code variable.
    var jishuahe16;
    var jishuahe10 = dropdown_name0|(dropdown_name1<<1)|(dropdown_name2<<2)|(dropdown_name3<<3)|(dropdown_name4<<4)|(dropdown_name5<<5)|(dropdown_name6<<6)|(dropdown_name7<<7);
    
    jishuahe16 = jishuahe10.toString(16);
    var tou;
    if(jishuahe10<16)
    {
      tou = "0x0";
    }
    else
    {
       tou = "0x";
    }
    var code = '//10进制转换结果\n'+ jishuahe10 + '\n//16进制转换结果\n'+tou+ jishuahe16;
    return code;
};
