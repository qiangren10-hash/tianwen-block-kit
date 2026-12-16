Blockly.registerButtonCallback("simpleasr_start", function()
{
    var xml = Blockly.Xml.textToDom(
        "<xml xmlns=\"http://www.w3.org/1999/xhtml\"><block type=\"simpleasr_setup\" id=\"@igz{IzLP5n%j*YJ~}){\" x=\"-139\" y=\"47\"><field name=\"NAME\">小蝶-清新女声</field><field name=\"vol\">10</field><field name=\"speed\">10</field><next><block type=\"simpleasr_welcom\" id=\"+9nxm.}YruzuMTqc96:4\"><field name=\"NAME\">欢迎使用好搭助手，用天问五幺唤醒我。</field><next><block type=\"simpleasr_exit\" id=\"x2vE+qw5/od?62Y%=I=m\"><field name=\"time\">5</field><field name=\"NAME\">我退下了，用天问五幺唤醒我</field></block></next></block></next></block></next></block></next></block></next></block></xml>"
    );
    if (saveState) {
        const options = {
            type: 'info',
            title: '提示',
            message: '是否保存当前项目？',
            buttons: ['保存', '不保存'],
            cancelId: 2
        }
        const child = new BrowserWindow({
            frame: false,
            transparent: true
        });
        child.focus;
        dialog.showMessageBox(child, options, function (index) {
            // console.log(index);
            if (index == 0) {
                child.destroy();
                util.localSave()
            } else if (index == 2) {
                child.destroy();
                return
            } else {
                child.destroy();
                Blockly.mainWorkspace.clear();
                Blockly.Xml.domToWorkspace(Blockly.mainWorkspace, xml);
            }
        });
    } else {
        Blockly.mainWorkspace.clear();
        Blockly.Xml.domToWorkspace(Blockly.mainWorkspace, xml);
    }
});

if (Blockly.Blocks['asr_event_play_audio'] == undefined) {
    function dzASR(arduinoFile) {
        /* 语音订制模式 */
        // console.log(arduinoFile.slice(arduinoFile.lastIndexOf("ASR_CODE"), arduinoFile.indexOf("setup()")));
        var asrcodeStr = arduinoFile
        var asrArray = asrcodeStr.split("//{ID:")
        var newAsrStr = ''
        // console.log(asrArray);
        var startNum = 100
        for (var i = 0; i < asrArray.length; i++) {
            if (i == 0) {
                newAsrStr += asrArray[i]
            } else if (asrArray[i].indexOf("NULL,keyword") < 0) {
                newAsrStr += "//{ID:" + asrArray[i]
            } else {
                startNum++
                if (startNum == 250) startNum = 253
                newAsrStr += "//{ID:" + asrArray[i].replace(/NULL/, startNum).replace(/NULL/, startNum)
            }
        }
        // console.log(newAsrStr);
        // arduinoFile = newAsrStr
        // EDITOR.setCode(newAsrStr)
        return newAsrStr
    }

    Blockly.Arduino.finish = function (a) {
        // Indent every line.
        a = '  ' + a.replace(/\n/g, '\n  ');
        a = a.replace(/\n\s+$/, '');
        // a = 'void ASR_CODE() \n{\n' + a + '\n}';
        if (!Blockly.Arduino.definitions_["%ASR_CODE"]) Blockly.Arduino.definitions_["%ASR_CODE"]='void ASR_CODE() \n{\n' + a + '\n}';

        // Convert the definitions dictionary into a list.
        var defines = [];
        var imports = [];
        var definitions_var = []; //变量定义
        var definitions_fun = []; //函数定义
        var bot = []; //函数定义
        for (var name in Blockly.Arduino.definitions_) {
            var def = Blockly.Arduino.definitions_[name];
            if (def.match(/^#define/)) {
                defines.push(def);
            } else if (def.match(/^#include/)) {
                imports.push(def);
            } else if (name.match(/^var_declare/)) {
                definitions_var.push(def);
            } else if (name.match(/^bot/)) {
                bot.push(def);
            } else {
                definitions_fun.push(def);
            }
        }
        // Convert the setups dictionary into a list.
        var setups = [];
        var setups1 = [];
        for (var name in Blockly.Arduino.setups_) {
            var def1 = Blockly.Arduino.setups_[name];
            if (def1.match(/^TIM_attachInterrupt/)) {
                setups1.push(def1);
            } else {
                setups.push(def1);
            }
        }
        // Clean up temporary data.
        delete Blockly.Arduino.definitions_;
        delete Blockly.Arduino.setups_;
        Blockly.Arduino.variableDB_.reset();
        var allDefs = defines.join('\n') + '\n\n' + imports.join('\n') + '\n\n' + definitions_var.join('\n') + '\n\n' + definitions_fun.join('\n') + '\n\nvoid setup() \n{\n  ' + setups1.join('\n  ') + setups.join('\n  ') + '\n}' + '\n\n';
        var code = allDefs.replace(/\n\n+/g, '\n\n').replace(/\n*$/, '\n\n') + '\n\n' + bot.join('\n\n').replace(/\n\n+/g, '\n\n').replace(/\n*$/, '\n\n');
        return dzASR(code);

    };
};

Blockly.Arduino['simpleasr_welcom'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = '//{playid:10001,voice:'+text_name+'}\n';
    return code;
};
Blockly.Arduino['simpleasr_exit'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = '//{playid:10002,voice:'+text_name+'}\n';
    return code;
};
Blockly.Arduino['simpleasr_wakeup'] = function(block) {
    var text_asr = block.getFieldValue('ASR');
    var text_huifu = block.getFieldValue('huifu');
    // TODO: Assemble Arduino into code variable.
    var code = '//{ID:NULL,keyword:"唤醒词",ASR:"'+text_asr+'",ASRTO:"'+text_huifu+'"}\n';
    return code;
};
Blockly.Arduino['simpleasr_setup'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var dropdown_vol = block.getFieldValue('vol');
    var dropdown_speed = block.getFieldValue('speed');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['volmax'] = '//{ID:250,keyword:"命令词",ASR:"最大音量",ASRTO:"音量调整到最大"}'
    Blockly.Arduino.definitions_['volmed'] = '//{ID:251,keyword:"命令词",ASR:"中等音量",ASRTO:"音量调整到中等"}'
    Blockly.Arduino.definitions_['volmin'] = '//{ID:252,keyword:"命令词",ASR:"最小音量",ASRTO:"音量调整到最小"}'
    var code = '//{speak:'+dropdown_name+',vol:'+dropdown_vol+',speed:'+dropdown_speed+'}\n';
    return code;
};
Blockly.Arduino['baudrate'] = function(block) {
    var dropdown_baud = block.getFieldValue('baud');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_baud;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['simpleasr_main_io'] = function(block) {
    var text_asr = block.getFieldValue('ASR');
    var text_huifu = block.getFieldValue('huifu');
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    var value_state = Blockly.Arduino.valueToCode(block, 'state', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_simple_lib'] = '#include "myLib/asr_simple_lib.h"'
    var code = '//{ID:NULL,keyword:"命令词",ASR:"'+text_asr+'",ASRTO:"'+text_huifu+'"}\n' +
'if(snid == NULL){\n' +
'  asr_simple_digital_write(' + value_ioinput + ',' + value_state + ');\n' +
'}\n';
    return code;
};
Blockly.Arduino['simpleasr_main_pulse'] = function(block) {
    var text_asr = block.getFieldValue('ASR');
    var text_huifu = block.getFieldValue('huifu');
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    var value_state = Blockly.Arduino.valueToCode(block, 'state', Blockly.Arduino.ORDER_ATOMIC);
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_simple_lib'] = '#include "myLib/asr_simple_lib.h"'
    Blockly.Arduino.setups_['asr_simple_timer_init' ] = 'asr_simple_timer_init();';
    var code = '//{ID:NULL,keyword:"命令词",ASR:"'+text_asr+'",ASRTO:"'+text_huifu+'"}\n' +
'if(snid == NULL){\n' +
'  asr_simple_pulse(' + value_ioinput + ',' + value_state + ',' + value_time + ');\n' +
'}\n';
    return code;
};
Blockly.Arduino['simpleasr_main_pwm'] = function(block) {
    var text_asr = block.getFieldValue('ASR');
    var text_huifu = block.getFieldValue('huifu');
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    var value_hz = Blockly.Arduino.valueToCode(block, 'hz', Blockly.Arduino.ORDER_ATOMIC);
    var value_percent = Blockly.Arduino.valueToCode(block, 'percent', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_simple_lib'] = '#include "myLib/asr_simple_lib.h"'
    var code = '//{ID:NULL,keyword:"命令词",ASR:"'+text_asr+'",ASRTO:"'+text_huifu+'"}\n' +
'if(snid == NULL){\n' +
'  asr_simple_set_pwm(' + value_ioinput + ',' + value_hz + ',' + value_percent + ');\n' +
'}\n';
    return code;
};
Blockly.Arduino['simpleasr_main_serial'] = function(block) {
    var text_asr = block.getFieldValue('ASR');
    var text_huifu = block.getFieldValue('huifu');
    var dropdown_serial_select = block.getFieldValue('serial_select');
    var value_baud = Blockly.Arduino.valueToCode(block, 'baud', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_mode = block.getFieldValue('mode');
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_simple_lib'] = '#include "myLib/asr_simple_lib.h"'
Blockly.Arduino.setups_['setup_serial_' + serial_select ] = dropdown_serial_select + '.begin(' + value_baud + ');';
var serial_print = '';
if (text_name != '') {
    if (dropdown_mode == 'String') {
        serial_print = '  ' + dropdown_serial_select + '.println("' + text_name + '");\n';
    } else {
        text_name = text_name.replace(/\s+/g, ' ').replace(/(^\s)|(\s$)/g, '');
        var arr = []
        arr = text_name.split(" ")
        for (var i = 0; i < arr.length; i++) {
            serial_print += ('  ' + dropdown_serial_select + '.write(0x' + arr[i] + ');\n');
        }
    }
    serial_print = 'if(snid == NULL){\n' +
        serial_print +
        '}\n';
}
    var code = '//{ID:NULL,keyword:"命令词",ASR:"'+text_asr+'",ASRTO:"'+text_huifu+'"}\n' +
serial_print;
    return code;
};
Blockly.Arduino['pulse_state'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_state;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['hz_select'] = function(block) {
    var dropdown_hz = block.getFieldValue('hz');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_hz;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['simpleasr_pins_digital'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['simpleasr_pins_pwm'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['simpleasr_main_softserial'] = function(block) {
    var text_asr = block.getFieldValue('ASR');
    var text_huifu = block.getFieldValue('huifu');
    var value_num = Blockly.Arduino.valueToCode(block, 'NUM', Blockly.Arduino.ORDER_ATOMIC);
    var value_rx = Blockly.Arduino.valueToCode(block, 'RX', Blockly.Arduino.ORDER_ATOMIC);
    var value_tx = Blockly.Arduino.valueToCode(block, 'TX', Blockly.Arduino.ORDER_ATOMIC);
    var value_baud = Blockly.Arduino.valueToCode(block, 'baud', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_mode = block.getFieldValue('mode');
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var serial_select = 'mySerial' + value_num.replace(/\"/g, '');
Blockly.Arduino.definitions_['include_asr_simple_lib'] = '#include "myLib/asr_simple_lib.h"'
Blockly.Arduino.definitions_['var_' + serial_select] = 'SoftwareSerial ' + serial_select + '(' + value_rx + ',' + value_tx + ');';
Blockly.Arduino.setups_['setup_serial_' + serial_select ] = serial_select + '.begin(' + value_baud + ');';
var serial_print = '';
if (text_name != '') {
    if (dropdown_mode == 'String') {
        serial_print = '  ' + serial_select + '.println("' + text_name + '");\n';
    } else {
        text_name = text_name.replace(/\s+/g, ' ').replace(/(^\s)|(\s$)/g, '');
        var arr = []
        arr = text_name.split(" ")
        for (var i = 0; i < arr.length; i++) {
            serial_print += ('  ' + serial_select + '.write((uint8_t)0x' + arr[i] + ');\n');
        }
    }
    serial_print = 'if(snid == NULL){\n' +
        serial_print +
        '}\n';
}
    var code = '//{ID:NULL,keyword:"命令词",ASR:"'+text_asr+'",ASRTO:"'+text_huifu+'"}\n' +
serial_print;
    return code;
};
