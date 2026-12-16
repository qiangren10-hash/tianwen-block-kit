Blockly.Arduino['tim_attachinterrupt'] = function(block) {
    var dropdown_tim_select = block.getFieldValue('tim_select');
    var value_time = Blockly.Arduino.valueToCode(block, 'TIME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_unit = block.getFieldValue('UNIT');
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_hwtimer'] = '#include "myLib/asr_hwtimer.h"';
if (value_time.match(/^\d+\.?\d*$|^0[Bb][01]+\.?[01]*$|^0[1-7][0-7]*\.?[0-7]*$|^0[Xx][\dA-Fa-f]+\.?[\dA-Fa-f]*$|\.0+$/)) {
        // If the index is a naked number, decrement it right now.
        var micros = parseInt(value_time * dropdown_unit);
      } else {
        // If the index is dynamic, decrement it in code.
        var micros = value_time + '*' + dropdown_unit;
      }
    var funcName = 'TIM_attachInterrupt_' + dropdown_tim_select;
    var code2 = 'void' + ' ' + funcName + '() {\n' + statements_do + '}';
    Blockly.Arduino.definitions_[funcName] = code2;
    Blockly.Arduino.setups_[funcName] = 'TIM_attachInterrupt' + '(TIMER' + dropdown_tim_select + ', ' + micros + ', ' + funcName + ');'
    return '';
};
Blockly.Arduino['tim_detachinterrupt'] = function(block) {
    var dropdown_tim_select = block.getFieldValue('tim_select');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_hwtimer'] = '#include "myLib/asr_hwtimer.h"';
    var code = 'TIM_detachInterrupt(TIMER' + dropdown_tim_select + ');\n';
    return code;
};
Blockly.Arduino['tim_duty_updata'] = function(block) {
    var dropdown_tim_select = block.getFieldValue('tim_select');
    var value_time = Blockly.Arduino.valueToCode(block, 'TIME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_unit = block.getFieldValue('UNIT');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_hwtimer'] = '#include "myLib/asr_hwtimer.h"';
if (value_time.match(/^\d+\.?\d*$|^0[Bb][01]+\.?[01]*$|^0[1-7][0-7]*\.?[0-7]*$|^0[Xx][\dA-Fa-f]+\.?[\dA-Fa-f]*$|\.0+$/)) {
        // If the index is a naked number, decrement it right now.
        var micros = parseInt(value_time * dropdown_unit);
      } else {
        // If the index is dynamic, decrement it in code.
        var micros = value_time + '*' + dropdown_unit;
      }
    var code = 'TIM_Duty_Updata(TIMER' + dropdown_tim_select + ', ' + micros + ');\n';
    return code;
};
Blockly.Arduino['tim_disable'] = function(block) {
    var dropdown_tim_select = block.getFieldValue('tim_select');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_hwtimer'] = '#include "myLib/asr_hwtimer.h"';
    var code = 'TIM_Disable(TIMER' + dropdown_tim_select + ');\n';
    return code;
};
Blockly.Arduino['tim_enable'] = function(block) {
    var dropdown_tim_select = block.getFieldValue('tim_select');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_hwtimer'] = '#include "myLib/asr_hwtimer.h"';
    var code = 'TIM_Enable(TIMER' + dropdown_tim_select + ');\n';
    return code;
};
