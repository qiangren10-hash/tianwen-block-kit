Blockly.Arduino['st7789_touch_init'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var value_xp = Blockly.Arduino.valueToCode(block, 'xp', Blockly.Arduino.ORDER_ATOMIC);
    var value_xm = Blockly.Arduino.valueToCode(block, 'xm', Blockly.Arduino.ORDER_ATOMIC);
    var value_yp = Blockly.Arduino.valueToCode(block, 'yp', Blockly.Arduino.ORDER_ATOMIC);
    var value_ym = Blockly.Arduino.valueToCode(block, 'ym', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ST7789_DRAW_CIRCLE'] = '#define ' + 'ST7789_DRAW_CIRCLE'
    Blockly.Arduino.definitions_['define_' + 'ST7789_SHOW_FONT12'] = '#define ' + 'ST7789_SHOW_FONT12'
    Blockly.Arduino.definitions_['define_' + 'ST7789_SHOW_FONT16'] = '#define ' + 'ST7789_SHOW_FONT16'
    Blockly.Arduino.definitions_['define_ST7789_TOUCH_XP_PIN'] = '#define ST7789_TOUCH_XP_PIN ' + value_xp
    var value_xp_port = value_xp.slice(0, 2);
    var value_xp_pin = 0x01 << value_xp.slice(3);
    if (value_xp_pin < 0x10) {
    	value_xp_pin = '0x0' + value_xp_pin.toString(16);
    } else {
    	value_xp_pin = '0x' + value_xp_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_ST7789_SET_XP_OUT'] = '#define ST7789_SET_XP_OUT {' + value_xp_port + 'M1&=~' + value_xp_pin + ';' + value_xp_port + 'M0|=' + value_xp_pin + ';} //' + value_xp + '推挽输出'
    Blockly.Arduino.definitions_['define_ST7789_SET_XP_IN'] = '#define ST7789_SET_XP_IN {' + value_xp_port + 'M1|=' + value_xp_pin + ';' + value_xp_port + 'M0&=~' + value_xp_pin + ';} //' + value_xp + '高阻输入'
    Blockly.Arduino.definitions_['define_ST7789_TOUCH_XM_PIN'] = '#define ST7789_TOUCH_XM_PIN ' + value_xm
    var value_xm_port = value_xm.slice(0, 2);
    var value_xm_pin = 0x01 << value_xm.slice(3);
    if (value_xm_pin < 0x10) {
    	value_xm_pin = '0x0' + value_xm_pin.toString(16);
    } else {
    	value_xm_pin = '0x' + value_xm_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_ST7789_SET_XM_OUT'] = '#define ST7789_SET_XM_OUT {' + value_xm_port + 'M1&=~' + value_xm_pin + ';' + value_xm_port + 'M0|=' + value_xm_pin + ';} //' + value_xm + '推挽输出'
    Blockly.Arduino.definitions_['define_ST7789_SET_XM_IN'] = '#define ST7789_SET_XM_IN {' + value_xm_port + 'M1|=' + value_xm_pin + ';' + value_xm_port + 'M0&=~' + value_xm_pin + ';} //' + value_xm + '高阻输入'
    Blockly.Arduino.definitions_['define_ST7789_XM_ADC_PIN'] = '#define ST7789_XM_ADC_PIN ADC_' + value_xm_port + value_xm.slice(3);
    Blockly.Arduino.definitions_['define_ST7789_TOUCH_YP_PIN'] = '#define ST7789_TOUCH_YP_PIN ' + value_yp
    var value_yp_port = value_yp.slice(0, 2);
    var value_yp_pin = 0x01 << value_yp.slice(3);
    if (value_yp_pin < 0x10) {
    	value_yp_pin = '0x0' + value_yp_pin.toString(16);
    } else {
    	value_yp_pin = '0x' + value_yp_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_ST7789_SET_YP_OUT'] = '#define ST7789_SET_YP_OUT {' + value_yp_port + 'M1&=~' + value_yp_pin + ';' + value_yp_port + 'M0|=' + value_yp_pin + ';} //' + value_yp + '推挽输出'
    Blockly.Arduino.definitions_['define_ST7789_SET_YP_IN'] = '#define ST7789_SET_YP_IN {' + value_yp_port + 'M1|=' + value_yp_pin + ';' + value_yp_port + 'M0&=~' + value_yp_pin + ';} //' + value_yp + '高阻输入'
    Blockly.Arduino.definitions_['define_ST7789_YP_ADC_PIN'] = '#define ST7789_YP_ADC_PIN ADC_' + value_yp_port + value_yp.slice(3);
    Blockly.Arduino.definitions_['define_ST7789_YP_ADC_PIN'] = '#define ST7789_YP_ADC_PIN ADC_' + value_yp_port + value_yp.slice(3);
    Blockly.Arduino.definitions_['define_ST7789_TOUCH_YM_PIN'] = '#define ST7789_TOUCH_YM_PIN ' + value_ym
    var value_ym_port = value_ym.slice(0, 2);
    var value_ym_pin = 0x01 << value_ym.slice(3);
    if (value_ym_pin < 0x10) {
    	value_ym_pin = '0x0' + value_ym_pin.toString(16);
    } else {
    	value_ym_pin = '0x' + value_ym_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_ST7789_SET_YM_OUT'] = '#define ST7789_SET_YM_OUT {' + value_ym_port + 'M1&=~' + value_ym_pin + ';' + value_ym_port + 'M0|=' + value_ym_pin + ';} //' + value_ym + '推挽输出'
    Blockly.Arduino.definitions_['define_ST7789_SET_YM_IN'] = '#define ST7789_SET_YM_IN {' + value_ym_port + 'M1|=' + value_ym_pin + ';' + value_ym_port + 'M0&=~' + value_ym_pin + ';} //' + value_ym + '高阻输入'
    Blockly.Arduino.definitions_['include_' + 'myLib_ST7789_touch'] = '#include "' + 'myLib/ST7789_touch.h' + '"'
    var code = 'ST7789_touch_init(' + dropdown_type + ');' + '\n';
    return code;
};
Blockly.Arduino['st7789_touch_read_raw_x'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7789_touch_read_raw_' + dropdown_type + '()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['st7789_touch_get_point'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint16 _tp[3];'] = 'uint16 _tp[3];'
    var code = 'ST7789_touch_get_point(_tp);' + '\n';
    return code;
};
Blockly.Arduino['st7789_touch_get_tp01'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint16 _tp[3];'] = 'uint16 _tp[3];'
    var code = '_tp[' + dropdown_type + ']';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['st7789_touch_get_tp2'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint16 _tp[3];'] = 'uint16 _tp[3];'
    var code = '_tp[2]';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
