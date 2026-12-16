Blockly.Arduino['onebutton_interrupt'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_mode = block.getFieldValue('mode');
    var value_state = Blockly.Arduino.valueToCode(block, 'STATE', Blockly.Arduino.ORDER_ATOMIC);
    var statements_do = Blockly.Arduino.statementToCode(block, 'DO');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_OneButton'] = '#include "' + 'myLib/OneButton.h' + '"'
    Blockly.Arduino.setups_['button_' + value_pin + '_begin'] = 'button_' + value_pin + '.begin();'
    Blockly.Arduino.setups_['button_' + value_pin + '_' + dropdown_mode + '_' + dropdown_mode + '_' + value_pin + ''] = 'button_' + value_pin + '.' + dropdown_mode + '(' + dropdown_mode + '_' + value_pin + ');'
    Blockly.Arduino.definitions_['var_declare_' + 'OneButton button_' + value_pin] = 'OneButton button_' + value_pin + '(' + value_pin + ', ' + ((value_state == 1) ? 'false' : 'true') + ');'
    Blockly.Arduino.definitions_[dropdown_mode + '_' + value_pin] = 'void ' + dropdown_mode + '_' + value_pin + '() {\n' + statements_do + '}\n'
    if (board_type == 'asr_pro') {
      Blockly.Arduino.definitions_['var_declare_OneButton_Thread'] = 'void OneButton_Thread();'
      Blockly.Arduino.hardware_inits_['setup_threadOneButton_Thread'] = 'xTaskCreate(OneButton_Thread,"OneButton_Thread",128,NULL,4,NULL);'
      if (!Blockly.Arduino.definitions_['var_appOneButton_Thread']) {
        Blockly.Arduino.definitions_['var_appOneButton_Thread'] = 'void OneButton_Thread() {\n  while (1) {\n    ' + Blockly.Arduino.scrub_(block, 'button_' + value_pin + '.tick();\n') + '    delay(2);  \n  }\n  vTaskDelete(NULL);\n}\n';
      } else if (Blockly.Arduino.definitions_['var_appOneButton_Thread'].indexOf('button_' + value_pin + '.tick();\n') == -1) {
        Blockly.Arduino.definitions_['var_appOneButton_Thread'] = Blockly.Arduino.definitions_['var_appOneButton_Thread'].replace(/delay\(2\);  \n  }\n  vTaskDelete\(NULL\);\n}\n$/, Blockly.Arduino.scrub_(block, 'button_' + value_pin + '.tick();\n') +
        '    delay(2);  \n  }\n  vTaskDelete(NULL);\n}\n')
      }
    } else if (board_type == 'twen_asr') {
      Blockly.Arduino.definitions_['var_declare_OneButton_Thread'] = 'void OneButton_Thread();'
      Blockly.Arduino.setups_['setup_threadOneButton_Thread'] = 'xTaskCreate(OneButton_Thread,"OneButton_Thread",128,NULL,4,NULL);'
      if (!Blockly.Arduino.definitions_['var_appOneButton_Thread']) {
        Blockly.Arduino.definitions_['var_appOneButton_Thread'] = 'void OneButton_Thread() {\n  while (1) {\n    ' + Blockly.Arduino.scrub_(block, 'button_' + value_pin + '.tick();\n') + '    delay(2);  \n  }\n  vTaskDelete(NULL);\n}\n';
      } else if (Blockly.Arduino.definitions_['var_appOneButton_Thread'].indexOf('button_' + value_pin + '.tick();\n') == -1) {
        Blockly.Arduino.definitions_['var_appOneButton_Thread'] = Blockly.Arduino.definitions_['var_appOneButton_Thread'].replace(/delay\(2\);  \n  }\n  vTaskDelete\(NULL\);\n}\n$/, Blockly.Arduino.scrub_(block, 'button_' + value_pin + '.tick();\n') +
        '    delay(2);  \n  }\n  vTaskDelete(NULL);\n}\n')
      }
    } else {
      var code = 'button_' + value_pin + '.tick();\n'
      return code;
    }
    return null;
};
