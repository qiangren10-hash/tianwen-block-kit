Blockly.Arduino['bcd_to_dec'] = function(block) {
    var value_btod = Blockly.Arduino.valueToCode(block, 'btod', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t bcd_to_dec_uint8_t val); \n'] = 'uint8_t bcd_to_dec(uint8_t val); \n'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t bcd_to_dec_uint8_t val) {return__val_16*10) + _val%16));} \n'] = 'uint8_t bcd_to_dec(uint8_t val) {return((val/16*10) + (val%16));} \n'
    var code = 'bcd_to_dec(' + value_btod + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['dec_to_bcd'] = function(block) {
    var value_dtob = Blockly.Arduino.valueToCode(block, 'dtob', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t dec_to_bcd_uint8_t val); \n'] = 'uint8_t dec_to_bcd(uint8_t val); \n'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t dec_to_bcd_uint8_t val) {return__val_10*16)+_val%10));}\n'] = 'uint8_t dec_to_bcd(uint8_t val) {return((val/10*16)+(val%10));}\n'
    var code = 'dec_to_bcd(' + value_dtob + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ascii_to_bcd'] = function(block) {
    var value_btod = Blockly.Arduino.valueToCode(block, 'btod', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t ascii_to_hex_uint8_t dat); \n'] = 'uint8_t ascii_to_hex(uint8_t dat); \n'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t ascii_to_hex_uint8_t dat) {if__dat >= \'0\') && _dat <= \'9\')) return _dat-\'0\');if__dat >= \'A\') && _dat <= \'F\')) return _dat-\'A\'+10);return 255; }\n'] = 'uint8_t ascii_to_hex(uint8_t dat) {if((dat >= \'0\') && (dat <= \'9\')) return (dat-\'0\');if((dat >= \'A\') && (dat <= \'F\')) return (dat-\'A\'+10);return 255; }\n'
    var code = 'ascii_to_hex(' + value_btod + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bcd_to_ascii'] = function(block) {
    var value_btod = Blockly.Arduino.valueToCode(block, 'btod', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t hex_to_ascii_uint8_t dat); \n'] = 'uint8_t hex_to_ascii(uint8_t dat); \n'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t hex_to_ascii_uint8_t dat) {dat &= 0x0f; if_dat < 10)return _dat+\'0\'); return _dat-10+\'A\'); }\n'] = 'uint8_t hex_to_ascii(uint8_t dat) {dat &= 0x0f; if(dat < 10)return (dat+\'0\'); return (dat-10+\'A\'); }\n'
    var code = 'hex_to_ascii(' + value_btod + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
