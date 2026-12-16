Blockly.Arduino['key_shuoming'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return null;
};
Blockly.Arduino['key_jisuanzhi'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var statements_yinjiao = Blockly.Arduino.statementToCode(block, 'yinjiao');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_matrixkey'] = '#include "myLib/matrixkey.h"//声明库头文件';
    Blockly.Arduino.definitions_['definit_KEY_ZU'] = '#define KEY_ZU  '+number_name;
    Blockly.Arduino.definitions_['key_yingjiao'] = 'uint8 key_yingjiao()\n    {\n      uint8 i;\n'+ statements_yinjiao +'\n      i= key_jianzhijs();\n      return  i; \n    }//对扫描的按键数据进行键值计算函数';
    Blockly.Arduino.definitions_['var_declare_' + 'uint8 xdata key_datajieguo[3];'] = 'uint8 xdata key_datajieguo[3];'
    var code = 'key_yingjiao()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['key_syingjiao'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var checkbox_namep = block.getFieldValue('NAMEP') == 'TRUE';
    var value_keyp = Blockly.Arduino.valueToCode(block, 'keyp', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name7 = block.getFieldValue('NAME7') == 'TRUE';
    var value_key7 = Blockly.Arduino.valueToCode(block, 'key7', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name6 = block.getFieldValue('NAME6') == 'TRUE';
    var value_key6 = Blockly.Arduino.valueToCode(block, 'key6', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name5 = block.getFieldValue('NAME5') == 'TRUE';
    var value_key5 = Blockly.Arduino.valueToCode(block, 'key5', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name4 = block.getFieldValue('NAME4') == 'TRUE';
    var value_key4 = Blockly.Arduino.valueToCode(block, 'key4', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name3 = block.getFieldValue('NAME3') == 'TRUE';
    var value_key3 = Blockly.Arduino.valueToCode(block, 'key3', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name2 = block.getFieldValue('NAME2') == 'TRUE';
    var value_key2 = Blockly.Arduino.valueToCode(block, 'key2', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_name1 = block.getFieldValue('NAME1') == 'TRUE';
    var value_key1 = Blockly.Arduino.valueToCode(block, 'key1', Blockly.Arduino.ORDER_ATOMIC);
    var value_key0 = Blockly.Arduino.valueToCode(block, 'key0', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    if(checkbox_name7)
    {
        var key7A_port = value_key7.slice(0, 2);
        var key7A_pin = 0x01 << value_key7.slice(3);
        if (key7A_pin < 0x10) {
          key7A_pin = "0x0" + key7A_pin.toString(16);
        } else {
          key7A_pin = "0x" + key7A_pin.toString(16);
        }
    Blockly.Arduino.setups_['KEY_7P'+ value_key7] = key7A_port + 'M1|=' + key7A_pin + ';' + key7A_port + 'M0&=~' + key7A_pin + ';//' + value_key7 + '高阻输入';
    key7A_port = '((!'+ value_key7 +')<<7)|';
    }
    else{
    key7A_port = '';
    }
    if(checkbox_name6)
    {
        var key6A_port = value_key6.slice(0, 2);
        var key6A_pin = 0x01 << value_key6.slice(3);
        if (key6A_pin < 0x10) {
          key6A_pin = "0x0" + key6A_pin.toString(16);
        } else {
          key6A_pin = "0x" + key6A_pin.toString(16);
        }
    Blockly.Arduino.setups_['KEY_6P'+ value_key6] = key6A_port + 'M1|=' + key6A_pin + ';' + key6A_port + 'M0&=~' + key6A_pin + ';//' + value_key6 + '高阻输入';
    key6A_port = '((!'+ value_key6 +')<<6)|';
    }
    else{
    key6A_port = '';
    }
    if(checkbox_name5)
    {
        var key5A_port = value_key5.slice(0, 2);
        var key5A_pin = 0x01 << value_key5.slice(3);
        if (key5A_pin < 0x10) {
          key5A_pin = "0x0" + key5A_pin.toString(16);
        } else {
          key5A_pin = "0x" + key5A_pin.toString(16);
        }
    Blockly.Arduino.setups_['KEY_5P'+ value_key5] = key5A_port + 'M1|=' + key5A_pin + ';' + key5A_port + 'M0&=~' + key5A_pin + ';//' + value_key5 + '高阻输入';
    key5A_port = '((!'+ value_key5 +')<<5)|';
    }
    else{
    key5A_port = '';
    }
    if(checkbox_name4)
    {
        var key4A_port = value_key4.slice(0, 2);
        var key4A_pin = 0x01 << value_key4.slice(3);
        if (key4A_pin < 0x10) {
          key4A_pin = "0x0" + key4A_pin.toString(16);
        } else {
          key4A_pin = "0x" + key4A_pin.toString(16);
        }
    Blockly.Arduino.setups_['KEY_4P'+ value_key4] = key4A_port + 'M1|=' + key4A_pin + ';' + key4A_port + 'M0&=~' + key4A_pin + ';//' + value_key4 + '高阻输入';
    key4A_port = '((!'+ value_key4 +')<<4)|';
    }
    else{
    key4A_port = '';
    }
    if(checkbox_name3)
    {
        var key3A_port = value_key3.slice(0, 2);
        var key3A_pin = 0x01 << value_key3.slice(3);
        if (key3A_pin < 0x10) {
          key3A_pin = "0x0" + key3A_pin.toString(16);
        } else {
          key3A_pin = "0x" + key3A_pin.toString(16);
        }
    Blockly.Arduino.setups_['KEY_3P'+ value_key3] = key3A_port + 'M1|=' + key3A_pin + ';' + key3A_port + 'M0&=~' + key3A_pin + ';//' + value_key3 + '高阻输入';
    key3A_port = '((!'+ value_key3 +')<<3)|';
    }
    else{
    key3A_port = '';
    }
    if(checkbox_name2)
    {
        var key2A_port = value_key2.slice(0, 2);
        var key2A_pin = 0x01 << value_key2.slice(3);
        if (key2A_pin < 0x10) {
          key2A_pin = "0x0" + key2A_pin.toString(16);
        } else {
          key2A_pin = "0x" + key2A_pin.toString(16);
        }
    Blockly.Arduino.setups_['KEY_2P'+ value_key2] = key2A_port + 'M1|=' + key2A_pin + ';' + key2A_port + 'M0&=~' + key2A_pin + ';//' + value_key2 + '高阻输入';
    key2A_port = '((!'+ value_key2 +')<<2)|';
    }
    else{
    key2A_port = '';
    }
    if(checkbox_name1)
    {
        var key1A_port = value_key1.slice(0, 2);
        var key1A_pin = 0x01 << value_key1.slice(3);
        if (key1A_pin < 0x10) {
          key1A_pin = "0x0" + key1A_pin.toString(16);
        } else {
          key1A_pin = "0x" + key1A_pin.toString(16);
        }
    Blockly.Arduino.setups_['KEY_1P'+ value_key1] = key1A_port + 'M1|=' + key1A_pin + ';' + key1A_port + 'M0&=~' + key1A_pin + ';//' + value_key1 + '高阻输入';
    key1A_port = '((!'+ value_key1 +')<<1)|';
    }
    else{
    key1A_port = '';
    }
    
    if(checkbox_namep)
    {
        var keypA_port = value_keyp.slice(0, 2);
        var keypA_pin = 0x01 << value_keyp.slice(3);
        if (keypA_pin < 0x10) {
          keypA_pin = "0x0" + keypA_pin.toString(16);
        } else {
          keypA_pin = "0x" + keypA_pin.toString(16);
        }
    
    Blockly.Arduino.setups_['KEY_P'+ value_keyp] = 
    keypA_port + 'M1|=' + keypA_pin + ';' + keypA_port + 
    'M0|=' + keypA_pin + ';//' + value_keyp + '开漏输出';
    keypA_port = '    '+value_keyp +' = 0;\n    delay1us();\n';
    keypA_pin = '    '+value_keyp +' = 1;\n';
    }
    else{
    keypA_port = '';
    keypA_pin = '';
    }
        var key0A_port = value_key0.slice(0, 2);
        var key0A_pin = 0x01 << value_key0.slice(3);
        if (key0A_pin < 0x10) {
          key0A_pin = "0x0" + key0A_pin.toString(16);
        } else {
          key0A_pin = "0x" + key0A_pin.toString(16);
        }
    Blockly.Arduino.setups_['KEY_0P'+ value_key0] = key0A_port + 'M1|=' + key0A_pin + ';' + key0A_port + 'M0&=~' + key0A_pin + ';//' + value_key0 + '高阻输入';
    var code = keypA_port +'    key_saomiaoaj('+ number_name +','+ key7A_port + key6A_port + key5A_port + key4A_port + key3A_port + key2A_port + key1A_port +'(!'+ value_key0 +'));\n'+
        keypA_pin;
    return code;
};
Blockly.Arduino['key_pyingjiao'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var checkbox_namep = block.getFieldValue('NAMEP') == 'TRUE';
    var value_keyp = Blockly.Arduino.valueToCode(block, 'keyp', Blockly.Arduino.ORDER_ATOMIC);
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    if(checkbox_namep)
    {
        var keypA_port = value_keyp.slice(0, 2);
        var keypA_pin = 0x01 << value_keyp.slice(3);
        if (keypA_pin < 0x10) {
          keypA_pin = "0x0" + keypA_pin.toString(16);
        } else {
          keypA_pin = "0x" + keypA_pin.toString(16);
        }
    Blockly.Arduino.setups_['KEY_P'+ value_keyp] = keypA_port + 'M1|=' + keypA_pin + ';' + keypA_port + 'M0|=' + keypA_pin + ';//' + value_keyp + '开漏输出';
    keypA_port = '    '+ value_keyp +' = 0;\n    delay1us();\n';
    keypA_pin = '    '+ value_keyp +' = 1;\n';
    }
    else{
    keypA_port = '';
    keypA_pin = '';
    }
    
        var keyp_port = value_key.slice(0, 2);
        var keyp_pin = 0x01 << value_key.slice(3);
        if (keyp_pin < 0x10) {
          keyp_pin = "0x0" + keyp_pin.toString(16);
        } else {
          keyp_pin = "0x" + keyp_pin.toString(16);
        }
    Blockly.Arduino.setups_['KEY_PP'+ value_key] = value_key + 'M1=0xff;' + value_key + 'M0=0x00; //' + value_key + '高阻输入';
    var code = keypA_port +'    key_saomiaoaj('+ number_name +',~'+value_key +');\n'+ keypA_pin;
    return code;
};
Blockly.Arduino['key_jianzhibianl'] = function(block) {
    var dropdown_jianzhi = block.getFieldValue('jianzhi');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_matrixkey'] = '#include "myLib/matrixkey.h"//声明库头文件';
    var code = 'key_datajieguo['+ dropdown_jianzhi +']';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
