Blockly.Arduino['ml8511_init'] = function(block) {
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    var value_en = Blockly.Arduino.valueToCode(block, 'en', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_ml8511_port'] = '#define ml8511_port ' + value_port;
    Blockly.Arduino.definitions_['define_ml8511_en'] = '#define hcsr_echo ' + value_en;
    Blockly.Arduino.definitions_['define_ml8511_DQ_MODE'] = '#define ml8511_DQ_MODE {' + port + 'M1&=~' + pin + ';' + port + 'M0&=~' + pin + ';}
    Blockly.Arduino.definitions_['include_ml8511'] = '#include "mylib/ml8511.h"';
    var code = 'ml8511_init();//自定义代码\n';
    return code;
};
