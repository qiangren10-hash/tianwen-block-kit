function BMP280ParsePin(value, name) {
    var pin = String(value || '').replace(/[()\s]/g, '');
    var match = /^P([0-7])_?([0-7])$/i.exec(pin);

    if (!match) {
        throw new Error(name + ' pin format is invalid: ' + value);
    }

    var mask = (1 << Number(match[2])).toString(16);
    if (mask.length < 2) {
        mask = '0' + mask;
    }

    return {
        code: pin,
        port: 'P' + match[1],
        mask: '0x' + mask
    };
}

Blockly.Arduino['bmp280_read'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BMP280'] = '#include "mylib/bmp280.h"'
    var code = 'bmp280_read_' + dropdown_state + '()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bmp280_init'] = function(block) {
    /* Only STC32G144K uses GPIO.h enum pins. Keep the legacy path below intact. */
    if (typeof board_type !== 'undefined' && board_type === 'stc32g144k') {
        var gpioPin = function(value, label) {
            var match = /^(?:GPIO_)?P([0-9AB])[_.]?([0-7])$/i.exec(String(value || '').replace(/[()\s]/g, ''));
            if (!match || (match[1] === '5' && Number(match[2]) > 4)) {
                throw new Error(label + ' pin is not supported by STC32G144K GPIO.h: ' + value);
            }
            return 'GPIO_P' + match[1].toUpperCase() + match[2];
        };
        var gpioScl = gpioPin(Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC), 'SCL');
        var gpioSda = gpioPin(Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC), 'SDA');
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL'] = '#define SOFTIIC_SCL ' + gpioScl;
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA'] = '#define SOFTIIC_SDA ' + gpioSda;
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT pinMode(SOFTIIC_SCL, GPIO_OD)';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT pinMode(SOFTIIC_SDA, GPIO_OD)';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN pinMode(SOFTIIC_SDA, INPUT)';
        Blockly.Arduino.setups_['stc32g_enable_xfr'] = 'EAXFR = 1;//GPIO.h extended register access\n';
        Blockly.Arduino.definitions_['include_BMP280_addr'] = '#define BMP280_ADDR ' + Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
        Blockly.Arduino.definitions_['include_BMP280'] = '#include "myLib/bmp280.h"';
        return '(void)delay_set_clock(sys_clk);\nbmp280_init();\n';
    }
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);

    var sda = BMP280ParsePin(value_sda, 'SDA');
    var scl = BMP280ParsePin(value_scl, 'SCL');

    Blockly.Arduino.definitions_['define_SOFTIIC_SCL'] = '#define SOFTIIC_SCL ' + scl.code;
    Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT {' + scl.port + 'M1|=' + scl.mask + ';' + scl.port + 'M0|=' + scl.mask + ';}//' + scl.code + '开漏输出';
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA'] = '#define SOFTIIC_SDA ' + sda.code;
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN {' + sda.port + 'M1|=' + sda.mask + ';' + sda.port + 'M0&=~' + sda.mask + ';}//' + sda.code + '高阻输入';
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT {' + sda.port + 'M1|=' + sda.mask + ';' + sda.port + 'M0|=' + sda.mask + ';}//' + sda.code + '开漏输出';
    Blockly.Arduino.definitions_['include_BMP280_addr'] = '#define BMP280_ADDR '+ value_addr;
    Blockly.Arduino.definitions_['include_BMP280'] = '#include "mylib/bmp280.h"';

    var code = 'bmp280_init();//bmp280初始化\n';
    return code;
};

Blockly.Arduino['bmp280_i2c_pin'] = function(block) {
    if (typeof board_type !== 'undefined' && board_type === 'stc32g144k') {
        return [block.getFieldValue('PIN'), Blockly.Arduino.ORDER_ATOMIC];
    }
    return Blockly.Arduino.pins_digital.call(block, block);
};
