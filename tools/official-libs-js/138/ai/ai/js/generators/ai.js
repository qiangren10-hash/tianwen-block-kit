// ============================================================
// 【独立生成器】ai_define_int —— 带复选框的宏定义块
// ============================================================
Blockly.Arduino['ai_define_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var checkbox_dy = block.getFieldValue('DY') == 'TRUE';
    var text_ms = block.getFieldValue('MS') || 'p_mo_shi';
    var msTarget = block.getInputTargetBlock('MS_IN');
    if (msTarget) {
        try {
            var msName = msTarget.getFieldValue('NAME');
            if (msName) text_ms = msName;
        } catch(e) {}
    }
    var dropdown_mode = block.getFieldValue('MODE_T') || block.getFieldValue('MODE_V') || 'text';
    var text_yj = '';
    if (dropdown_mode === 'var' && block.getField('YJ_VAR')) {
        text_yj = block.getField('YJ_VAR').getText() || 'p_yin_jiao';
    } else {
        text_yj = block.getFieldValue('YJ');
    }
    return '';
};

// ============================================================
// 【独立生成器】ai_include_int —— 带复选框的 #include "" 头文件引用块
// ============================================================
Blockly.Arduino['ai_include_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var checkbox_dy = block.getFieldValue('DY') == 'TRUE';
    var text_kum = block.getFieldValue('KUM');
    return '';
};

// ============================================================
// 【独立生成器】ai_include_sys_int —— 带复选框的 #include <> 头文件引用块
// ============================================================
Blockly.Arduino['ai_include_sys_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var checkbox_dy = block.getFieldValue('DY') == 'TRUE';
    var text_kum = block.getFieldValue('KUM');
    return '';
};

// ============================================================
// 【独立生成器】ai_io_int —— IO引脚定义块
// ============================================================
Blockly.Arduino['ai_io_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var checkbox_en = block.getFieldValue('EN') == 'TRUE';
    if(!checkbox_en) return '';
    var text_yj = block.getFieldValue('YJ');
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_dy = block.getFieldValue('DY') == 'TRUE';
    var text_ms = block.getFieldValue('MS');
    var dropdown_io = block.getFieldValue('IO');
    var checkbox_zx = block.getFieldValue('ZX') == 'TRUE';
    return '';
};

// ============================================================
// 【独立生成器】ai_pin_define —— 引脚宏定义块
// ============================================================
Blockly.Arduino['ai_pin_define'] = function(block) {
    var text_zhushii = block.getFieldValue('zhushii');
    var dropdown_mode = block.getFieldValue('MODE');
    var value_pinp = Blockly.Arduino.valueToCode(block, 'PINP', Blockly.Arduino.ORDER_ATOMIC);
    var finalName = '';
    if (dropdown_mode === 'var') {
        var field = block.getField('NAME_VAR');
        if (field) { finalName = field.getText() || 'IM'; }
        else { finalName = 'IM'; }
    } else {
        finalName = block.getFieldValue('NAME_TEXT') || 'NP';
    }
    return '';
};

// ============================================================
// 🧹 辅助函数：去掉代码行开头的多余空格/装饰字符
// ============================================================
function ai_cleanCodeLine_(line) {
    // 去掉行首的非代码装饰字符（如 ʚ♡ɞ 等表情符号）
    return line.replace(/^[\sʚ♡ɞ\u4e00-\u9fff]+/, '');
}

// ============================================================
// 【包装器生成器】ai_volatile_wrap —— volatile 包装器
// 两种模式：definitions_ 模式和 statement 模式
// ============================================================
Blockly.Arduino['ai_volatile_wrap'] = function(block) {
    // 声明模式：直接生成 volatile 变量声明（原 ai_block_volatile_int 功能）
    if (block.wrapMode_ === 'decl') {
        var decl_zs = block.getFieldValue('ZS');
        var decl_type = block.getFieldValue('TYPE');
        var decl_mode = block.getFieldValue('MODE') || 'text';
        var decl_store = block.getFieldValue('STORE') || 'global';
        var decl_name = '';
        if (decl_mode === 'var') {
            var decl_vf = block.getField('NAME_VAR');
            decl_name = (decl_vf ? decl_vf.getText() : '') || 'i';
        } else {
            decl_name = block.getFieldValue('NAME_TEXT') || 'i';
        }
        var decl_value = (decl_mode === 'var')
            ? Blockly.Arduino.valueToCode(block, 'VALUE_VAR_IN', Blockly.Arduino.ORDER_ATOMIC)
            : Blockly.Arduino.valueToCode(block, 'VALUE_IN', Blockly.Arduino.ORDER_ATOMIC);
        if (!decl_value) decl_value = '0';
        var decl_prefix = (decl_store === 'static') ? 'static volatile ' : 'volatile ';
        if (decl_store === 'global') {
            Blockly.Arduino.definitions_['volatile_' + decl_name] = decl_prefix + decl_type + decl_name + ' = ' + decl_value + '; //' + decl_zs;
            return '';
        } else {
            return decl_prefix + decl_type + decl_name + ' = ' + decl_value + '; //' + decl_zs + '\n';
        }
    }
    var beforeKeys = Object.keys(Blockly.Arduino.definitions_);
    var innerCode = Blockly.Arduino.statementToCode(block, 'BLOCK');
    var afterKeys = Object.keys(Blockly.Arduino.definitions_);
    
    // 模式1：检测 definitions_ 新增条目（平台声明块走这条路）
    var hasNewDefs = false;
    for (var i = 0; i < afterKeys.length; i++) {
        var key = afterKeys[i];
        if (beforeKeys.indexOf(key) === -1) {
            hasNewDefs = true;
            var value = Blockly.Arduino.definitions_[key];
            if (value.indexOf('volatile ') === -1 && value.indexOf('volatile\t') === -1) {
                if (/^static\s+/.test(value)) {
                    Blockly.Arduino.definitions_[key] = value.replace(/^static\s+/, 'static volatile ');
                } else {
                    Blockly.Arduino.definitions_[key] = 'volatile ' + value;
                }
            }
        }
    }
    if (hasNewDefs) return '';
    
    // 模式2：statement 返回值模式（ai_static_int 等走这条路）
    if (!innerCode || innerCode.trim() === '') return '';
    var lines = innerCode.split('\n');
    var result = '';
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        var trimmed = line.trim();
        if (trimmed === '') {
            result += line + '\n';
            continue;
        }
        var indent = line.substring(0, line.length - trimmed.length);
        // 清理掉行首的中文装饰字符
        var cleaned = trimmed.replace(/^[\sʚ♡ɞ\u4e00-\u9fff]+/, '');
        if (cleaned === '') { result += line + '\n'; continue; }
        if (cleaned.indexOf('volatile ') === 0) {
            result += indent + cleaned + '\n';
        } else if (/^static\s+/.test(cleaned)) {
            result += indent + cleaned.replace(/^static\s+/, 'static volatile ') + '\n';
        } else {
            result += indent + 'volatile ' + cleaned + '\n';
        }
    }
    return result;
};

// ============================================================
// 【包装器生成器】ai_extern_wrap —— extern 双模式
// MODE=ret：取 CALL 值输入（应为 ai_call_func）→ extern <RETTYPE> func(params);
// MODE=void 且 BLOCK 里是 ai_call_func → extern void func(params);
// MODE=void 且 BLOCK 里是声明块 → definitions_ 检测 + statement 包装（不变）
// ============================================================
Blockly.Arduino['ai_extern_wrap'] = function(block) {
    var mode = !!block.wrapFunc_;

    // ===== 分支1：勾选包装函数 —— 从 CALL 值输入取函数调用 =====
    if (mode) {
        var retType = block.getFieldValue('RETTYPE') || 'void ';
        var callBlock = block.getInputTargetBlock('CALL');
        if (callBlock && callBlock.type === 'ai_call_func') {
            var fname = Blockly.Arduino.valueToCode(callBlock, 'hsname', Blockly.Arduino.ORDER_ATOMIC) || 'func';
            var fparams = Blockly.Arduino.valueToCode(callBlock, 'hsdef', Blockly.Arduino.ORDER_ATOMIC) || '';
            var callComment = callBlock.getFieldValue('str') || '';
            var externDecl = 'extern ' + retType.trim() + ' ' + fname + '(' + fparams + ');' + (callComment ? ' //' + callComment : '');
            var key = 'extern_func_' + fname + '_' + ai_hashCode_(fparams);
            Blockly.Arduino.definitions_[key] = externDecl;
            return '';
        }
        // CALL 不是 ai_call_func，仍尝试当作一般值表达式处理
        var rawCall = Blockly.Arduino.valueToCode(block, 'CALL', Blockly.Arduino.ORDER_ATOMIC);
        if (rawCall && rawCall.trim() !== '') {
            var m = rawCall.match(/^(\w+)\s*\((.*)\)\s*$/);
            if (m) {
                var externDecl2 = 'extern ' + retType.trim() + ' ' + m[1] + '(' + m[2] + ');';
                Blockly.Arduino.definitions_['extern_func_' + m[1]] = externDecl2;
            }
        }
        return '';
    }

    // ===== 分支2：void 模式 —— 检测 BLOCK 里是函数还是声明 =====
    // 先看 BLOCK 里第一个有效子块是不是 ai_call_func
    var firstBlock = block.getInputTargetBlock('BLOCK');
    while (firstBlock && firstBlock.disabled) firstBlock = firstBlock.getNextBlock();
    var foundFunc = false;
    var cursor = firstBlock;
    while (cursor) {
        if (cursor.type === 'ai_call_func') {
            foundFunc = true;
            var fn = Blockly.Arduino.valueToCode(cursor, 'hsname', Blockly.Arduino.ORDER_ATOMIC) || 'func';
            var fp = Blockly.Arduino.valueToCode(cursor, 'hsdef', Blockly.Arduino.ORDER_ATOMIC) || '';
            var fmode = cursor.getFieldValue('MODE') || 'void';
            var ftype = (fmode === 'ret') ? '' : 'void ';
            // ret 模式的 ai_call_func 本身没存返回类型，默认 uint8
            if (fmode === 'ret') ftype = 'uint8 ';
            var fComment = cursor.getFieldValue('str') || '';
            Blockly.Arduino.definitions_['extern_func_' + fn + '_' + ai_hashCode_(fp)] =
                'extern ' + ftype.trim() + ' ' + fn + '(' + fp + ');' + (fComment ? ' //' + fComment : '');
        }
        cursor = cursor.getNextBlock();
    }
    if (foundFunc) return '';

    // ===== 分支3：void 模式 —— BLOCK 里是声明块，走 definitions_ 检测 =====
    var beforeKeys = Object.keys(Blockly.Arduino.definitions_);
    var innerCode = Blockly.Arduino.statementToCode(block, 'BLOCK');
    var afterKeys = Object.keys(Blockly.Arduino.definitions_);

    var hasNewDefs = false;
    for (var i = 0; i < afterKeys.length; i++) {
        var key = afterKeys[i];
        if (beforeKeys.indexOf(key) === -1) {
            hasNewDefs = true;
            var value = Blockly.Arduino.definitions_[key];
            if (value.indexOf('extern ') === 0) continue;
            var trimmed = value.trim();
            var match = trimmed.match(/^((?:\w+\s+)*\w+\s+\w+)\s*=\s*[^;]*;/);
            if (match) {
                var declPart = match[1].trim().replace(/^static\s+/, '');
                var commentMatch = trimmed.match(/\/\/.*$/);
                var comment = commentMatch ? ' ' + commentMatch[0] : '';
                Blockly.Arduino.definitions_[key] = 'extern ' + declPart + ';' + comment + '\n';
            } else {
                Blockly.Arduino.definitions_[key] = 'extern ' + value.replace(/^static\s+/, '');
            }
        }
    }
    if (hasNewDefs) return '';

    if (!innerCode || innerCode.trim() === '') return '';
    var lines = innerCode.split('\n');
    var result = '';
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        var trimmed = line.trim();
        if (trimmed === '') { result += line + '\n'; continue; }
        var cleaned = trimmed.replace(/^[\sʚ♡ɞ\u4e00-\u9fff]+/, '');
        if (cleaned === '') { result += line + '\n'; continue; }
        if (cleaned.indexOf('extern ') === 0) {
            result += cleaned + '\n';
        } else {
            var match2 = cleaned.match(/^((?:\w+\s+)*\w+\s+\w+)\s*=\s*[^;]*;/);
            if (match2) {
                var declPart = match2[1].trim().replace(/^static\s+/, '');
                var commentMatch = cleaned.match(/\/\/.*$/);
                var comment = commentMatch ? ' ' + commentMatch[0] : '';
                result += 'extern ' + declPart + ';' + comment + '\n';
            } else {
                result += 'extern ' + cleaned.replace(/^static\s+/, '') + '\n';
            }
        }
    }
    if (result && String(result).trim() !== '') {
        Blockly.Arduino.definitions_['extern_wrap_block'] = result.replace(/[ \t]*\n+$/, '');
    }
    return '';
};

// ============================================================
// 【独立生成器】ai_volatile_int —— 带复选框的 volatile 变量声明（文本/变量 双模式）
// ============================================================
Blockly.Arduino['ai_volatile_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var checkbox_dy = block.getFieldValue('DY') == 'TRUE';
    var dropdown_type = block.getFieldValue('TYPE');
    var dropdown_mode = block.getFieldValue('MODE');
    var finalName = '';
    if (dropdown_mode === 'var') {
        var field = block.getField('NAME_VAR');
        if (field) { finalName = field.getText() || 'i'; }
        else { finalName = 'i'; }
    } else {
        finalName = block.getFieldValue('NAME_TEXT') || 'i';
    }
    var value_input = (dropdown_mode === 'var') ? 'VALUE_VAR_IN' : 'VALUE_IN';
    var text_value = Blockly.Arduino.valueToCode(block, value_input, Blockly.Arduino.ORDER_ATOMIC);
    if (!text_value) text_value = '0';
    return '';
};

// ============================================================
// 【独立生成器】ai_extern_int —— 带复选框的 extern 变量声明
// ============================================================
Blockly.Arduino['ai_extern_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var checkbox_dy = block.getFieldValue('DY') == 'TRUE';
    var dropdown_type = block.getFieldValue('TYPE');
    var dropdown_mode = block.getFieldValue('MODE') || 'text';
    var finalName = '';
    if (dropdown_mode === 'var') {
        var field = block.getField('NAME_VAR');
        if (field) { finalName = field.getText() || 'i'; }
        else { finalName = 'i'; }
    } else {
        finalName = block.getFieldValue('NAME_TEXT') || 'i';
    }
    return '';
};

// ============================================================
// 【独立生成器】ai_typedef_int —— typedef 类型别名声明
// ============================================================
Blockly.Arduino['ai_typedef_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var mode = block.typedefMode_ || 'text';
    var suffix = (mode === 'var') ? '_VAR' : '';
    var checkbox_dy = block.getFieldValue('DY' + suffix) == 'TRUE';
    var dropdown_type = block.getFieldValue('TYPE' + suffix);
    var finalName = '';
    if (mode === 'var') {
        var field = block.getField('NAME_VAR');
        if (field) { finalName = field.getText() || 'u8'; }
        else { finalName = 'u8'; }
    } else {
        finalName = block.getFieldValue('NAME_TEXT') || 'u8';
    }
    if (checkbox_dy) {
        Blockly.Arduino.definitions_['00_typedef_' + finalName] = 'typedef ' + dropdown_type + finalName + '; //' + text_zs;
    }
    return '';
};

// ============================================================
// 🧬 辅助函数：字符串哈希（用于代码去重）
// ============================================================
function ai_hashCode_(str) {
    var hash = 0;
    if (str.length === 0) return 'h0';
    for (var i = 0; i < str.length; i++) {
        var char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return 'h' + Math.abs(hash).toString(16);
}

// ============================================================
// 🧬 辅助函数：追溯链是否以 ai_quanju_int 为起点
// ============================================================
function ai_isChainValid_(block) {
    var prevBlock = null;
    if (block.previousConnection && block.previousConnection.targetBlock()) {
        prevBlock = block.previousConnection.targetBlock();
    }
    if (!prevBlock) return false;
    if (prevBlock.type === 'ai_quanju_int') return true;
    if (prevBlock.type === 'ai_ifdef_switch') {
        var walkBlock = prevBlock;
        while (walkBlock) {
            var walkPrev = null;
            if (walkBlock.previousConnection && walkBlock.previousConnection.targetBlock()) {
                walkPrev = walkBlock.previousConnection.targetBlock();
            }
            if (!walkPrev) return false;
            if (walkPrev.type === 'ai_quanju_int') return true;
            if (walkPrev.type !== 'ai_ifdef_switch') return false;
            walkBlock = walkPrev;
        }
        return false;
    }
    return false;
}

// ============================================================
// 【智能生成器】ai_ifdef_switch —— #if 条件编译块
// ============================================================
Blockly.Arduino['ai_ifdef_switch'] = function(block) {
    if (!ai_isChainValid_(block)) { return ''; }
    var elifCount = block.elifCount_ || 0;
    var hasElse = block.hasElse_ !== false;
    var cond0 = Blockly.Arduino.valueToCode(block, 'vi0', Blockly.Arduino.ORDER_ATOMIC);
    if (!cond0 || cond0.trim() === '') cond0 = '0';
    var code = '#if ' + cond0 + '\n';
    code += Blockly.Arduino.statementToCode(block, 's0');
    for (var j = 1; j <= elifCount; j++) {
        var condJ = Blockly.Arduino.valueToCode(block, 'vi' + j, Blockly.Arduino.ORDER_ATOMIC);
        if (!condJ || condJ.trim() === '') condJ = '0';
        code += '#elif ' + condJ + '\n';
        code += Blockly.Arduino.statementToCode(block, 's' + j);
    }
    if (hasElse) {
        code += '#else\n';
        code += Blockly.Arduino.statementToCode(block, 'se');
    }
    code += '#endif\n';
    var codeHash = ai_hashCode_(code);
    Blockly.Arduino.definitions_['ifdef_' + codeHash] = code;
    return '';
};

// ============================================================
// 🔧 ai_quanju_int —— 全局宏定义容器积木
// ============================================================
Blockly.Arduino['ai_quanju_int'] = function(block) {
    var typeFilters = {
        'INCLUDE': ['ai_include_int', 'ai_include_sys_int'],
        'DEFINE': ['ai_define_int', 'ai_pin_define', 'ai_volatile_int', 'ai_volatile_wrap', 'ai_extern_int', 'ai_typedef_int'],
        'IO': ['ai_io_int']
    };
    var slotNames = ['INCLUDE', 'DEFINE', 'IO'];
    for (var s = 0; s < slotNames.length; s++) {
        var inputName = slotNames[s];
        if (!block.getInput(inputName)) continue;
        var allowedTypes = typeFilters[inputName];
        var child = block.getInputTargetBlock(inputName);
        while (child) {
            if (child.disabled) { child = child.getNextBlock(); continue; }
            if (allowedTypes.indexOf(child.type) === -1) { child = child.getNextBlock(); continue; }
            if (child.type === 'ai_include_int') {
                var text_kum = child.getFieldValue('KUM');
                var text_zs = child.getFieldValue('ZS');
                var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                if(checkbox_dy) Blockly.Arduino.definitions_['include_h_' + text_kum] = '#include "' + text_kum + '.h" //' + text_zs;
            } else if (child.type === 'ai_include_sys_int') {
                var text_kum = child.getFieldValue('KUM');
                var text_zs = child.getFieldValue('ZS');
                var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                if(checkbox_dy) Blockly.Arduino.definitions_['include_sys_' + text_kum] = '#include <' + text_kum + '.h> //' + text_zs;
            } else if (child.type === 'ai_define_int') {
                var text_ms = child.getFieldValue('MS') || 'p_mo_shi';
                var msTarget = child.getInputTargetBlock('MS_IN');
                if (msTarget) {
                    try {
                        var msName = msTarget.getFieldValue('NAME');
                        if (msName) text_ms = msName;
                    } catch(e) {}
                }
                var define_mode = child.getFieldValue('MODE_T') || child.getFieldValue('MODE_V') || 'text';
                var text_yj = '';
                if (define_mode === 'var' && child.getField('YJ_VAR')) {
                    text_yj = child.getField('YJ_VAR').getText() || 'p_yin_jiao';
                } else {
                    text_yj = child.getFieldValue('YJ');
                }
                var text_zs = child.getFieldValue('ZS');
                var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                if(checkbox_dy) Blockly.Arduino.definitions_['define_' + text_ms] = '#define ' + text_ms + ' ' + text_yj + ' //' + text_zs;
            } else if (child.type === 'ai_pin_define') {
                var text_zhushii = child.getFieldValue('zhushii');
                var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                var dropdown_mode = child.getFieldValue('MODE');
                var value_pinp = Blockly.Arduino.valueToCode(child, 'PINP', Blockly.Arduino.ORDER_ATOMIC);
                var finalName = '';
                if (dropdown_mode === 'var') {
                    var field = child.getField('NAME_VAR');
                    if (field) { finalName = field.getText() || 'IM'; }
                    else { finalName = 'IM'; }
                } else {
                    finalName = child.getFieldValue('NAME_TEXT') || 'NP';
                }
                if (checkbox_dy) {
                    Blockly.Arduino.definitions_['define_' + finalName] = '#define ' + finalName + ' ' + value_pinp + ' //' + text_zhushii;
                }
            } else if (child.type === 'ai_io_int') {
                var text_yj = child.getFieldValue('YJ');
                var checkbox_en = child.getFieldValue('EN') == 'TRUE';
                if(!checkbox_en) { child = child.getNextBlock(); continue; }
                var value_pin = Blockly.Arduino.valueToCode(child, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
                var text_zs = child.getFieldValue('ZS');
                var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                var text_ms = child.getFieldValue('MS');
                var dropdown_io = child.getFieldValue('IO');
                var checkbox_zx = child.getFieldValue('ZX') == 'TRUE';
                Blockly.Arduino.definitions_['define_' + text_yj] = '#define ' + text_yj + ' ' + value_pin + ' //' + text_zs;
                if(checkbox_dy) {
                    var value_pin_mode = dropdown_io.slice(5, 19);
                    var value_pin_port = value_pin.slice(0, 2);
                    var value_pin_pin = 0x01 << value_pin.slice(3);
                    if (value_pin_pin < 0x10) { value_pin_pin = '0x0' + value_pin_pin.toString(16); }
                    else { value_pin_pin = '0x' + value_pin_pin.toString(16); }
                    value_pin_mode = value_pin_mode.replace(/\(/, '').replace(/\)/, '').replace(/\//, ' {' + value_pin_port).replace(/\//, value_pin_pin + ';').replace(/\//, value_pin_port).replace(/\//, value_pin_pin + ';} //');
                    Blockly.Arduino.definitions_['define_' + text_ms] = '#define ' + text_ms + value_pin_mode + value_pin + dropdown_io.slice(0, 5);
                    if(checkbox_zx) Blockly.Arduino.setups_[text_ms] = text_ms + ';//执行 ' + value_pin + ' 引脚为' + dropdown_io.slice(0, 5) + '模式';
                }
            } else if (child.type === 'ai_volatile_int') {
                var text_zs = child.getFieldValue('ZS');
                var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                var dropdown_type = child.getFieldValue('TYPE');
                var dropdown_mode = child.getFieldValue('MODE');
                var finalName = '';
                if (dropdown_mode === 'var') {
                    var field = child.getField('NAME_VAR');
                    if (field) { finalName = field.getText() || 'i'; }
                    else { finalName = 'i'; }
                } else {
                    finalName = child.getFieldValue('NAME_TEXT') || 'i';
                }
                var value_input = (dropdown_mode === 'var') ? 'VALUE_VAR_IN' : 'VALUE_IN';
                var text_value = Blockly.Arduino.valueToCode(child, value_input, Blockly.Arduino.ORDER_ATOMIC);
                if (!text_value) text_value = '0';
                if(checkbox_dy) {
                    Blockly.Arduino.definitions_['volatile_' + finalName] = 'volatile ' + dropdown_type + finalName + ' = ' + text_value + '; //' + text_zs;
                }
            } else if (child.type === 'ai_volatile_wrap') {
                var wrapCode = Blockly.Arduino['ai_volatile_wrap'](child);
                if (wrapCode && String(wrapCode).trim() !== '') {
                    Blockly.Arduino.definitions_['volatile_wrap_block'] = String(wrapCode);
                }
            } else if (child.type === 'ai_extern_int') {
                var text_zs = child.getFieldValue('ZS');
                var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                var dropdown_type = child.getFieldValue('TYPE');
                var dropdown_mode = child.getFieldValue('MODE') || 'text';
                var finalName = '';
                if (dropdown_mode === 'var') {
                    var field = child.getField('NAME_VAR');
                    if (field) { finalName = field.getText() || 'i'; }
                    else { finalName = 'i'; }
                } else {
                    finalName = child.getFieldValue('NAME_TEXT') || 'i';
                }
                if(checkbox_dy) {
                    Blockly.Arduino.definitions_['extern_' + finalName] = 'extern ' + dropdown_type + finalName + '; //' + text_zs;
                }
            } else if (child.type === 'ai_typedef_int') {
                var text_zs = child.getFieldValue('ZS');
                var tmode = child.typedefMode_ || 'text';
                var suffix = (tmode === 'var') ? '_VAR' : '';
                var checkbox_dy = child.getFieldValue('DY' + suffix) == 'TRUE';
                var dropdown_type = child.getFieldValue('TYPE' + suffix);
                var text_name = '';
                if (tmode === 'var') {
                    var field = child.getField('NAME_VAR');
                    if (field) { text_name = field.getText() || 'u8'; }
                    else { text_name = 'u8'; }
                } else {
                    text_name = child.getFieldValue('NAME_TEXT') || 'u8';
                }
                if (checkbox_dy) {
                    Blockly.Arduino.definitions_['00_typedef_' + text_name] = 'typedef ' + dropdown_type + text_name + '; //' + text_zs;
                }
            }
            child = child.getNextBlock();
        }
    }
    return '';
};
Blockly.Arduino['ai_for_int'] = function(block) {
    var mode = block.getFieldValue('MODE') || 'custom';
    var str = block.getFieldValue('str') || '';
    var vmt = block.getField('VMODE_T');
    var vMode = (vmt && vmt.getValue) ? vmt.getValue() : 'var';
    var vName = 'i';
    if (vMode === 'var') {
        var vf = block.getField('VAR');
        vName = (vf && vf.getText) ? vf.getText() : 'i';
    } else {
        var tf = block.getField('VAR_TEXT');
        vName = (tf && tf.getValue) ? tf.getValue() : 'i';
    }
    if (!vName) vName = 'i';
    var statements_name = Blockly.Arduino.statementToCode(block, 'NAME');
    var order = Blockly.Arduino.ORDER_ATOMIC;
    var init = '', cond = '', step = '';
    // 去冗余括号公共函数：(0) -> 0、(i + 1) -> i + 1；括号左侧运算符可能改变结合关系时保留
    var tidy = function(code) {
        if (!code) return code;
        var c = String(code);
        c = c.replace(/(^|[^\w(])\(\s*([0-9]+(?:\.[0-9]+)?|0[xX][0-9a-fA-F]+)\s*\)/g, '$1$2');
        c = c.replace(/(^|[^\w(])\(\s*([A-Za-z_][A-Za-z0-9_]*|[0-9]+(?:\.[0-9]+)?)\s*([+\-])\s*([0-9]+(?:\.[0-9]+)?)\s*\)/g, function(m, pre, a, op, b, offset) {
            var ke = c.slice(0, offset).replace(/\s+$/, '');
            if (/[*\/%!~\-]$/.test(ke)) return m;
            if (op === '-' && /\+$/.test(ke)) return m;
            return pre + a + op + b;
        });
        return c;
    };
    if (mode === 'repeat') {
        var n = tidy(Blockly.Arduino.valueToCode(block, 'TIMES', order)) || '10';
        init = vName + ' = 0';
        cond = vName + ' < ' + n;
        step = vName + ' = ' + vName + ' + 1';
    } else if (mode === 'range') {
        var start = tidy(Blockly.Arduino.valueToCode(block, 'RSTART', order)) || '0';
        var end = tidy(Blockly.Arduino.valueToCode(block, 'END', order)) || '9';
        var st = tidy(Blockly.Arduino.valueToCode(block, 'STEP', order)) || '1';
        var dirField = block.getField('STEP_DIR');
        var dir = (dirField && dirField.getValue) ? dirField.getValue() : '';
        var emField = block.getField('END_MODE');
        var noneq = (emField && emField.getValue) ? (emField.getValue() === 'exclude') : false;
        var cmpDown = noneq ? ' > ' : ' >= ';
        var cmpUp = noneq ? ' < ' : ' <= ';
        init = vName + ' = ' + start;
        if (dir === '-') {
            // 步长方向为减少：反向循环（i >=/> 到; i = i - 步长）
            var magDown = String(st).replace(/^\s*-\s*/, '') || '1';
            cond = vName + cmpDown + end;
            step = vName + ' = ' + vName + ' - ' + magDown;
        } else if (dir === '+') {
            var magUp = String(st).replace(/^\s*-\s*/, '') || '1';
            cond = vName + cmpUp + end;
            step = vName + ' = ' + vName + ' + ' + magUp;
        } else {
            var stText = String(st).replace(/\s+/g, '');
            if (stText.charAt(0) === '-') {
                var absStep = stText.substring(1) || '1';
                cond = vName + cmpDown + end;
                step = vName + ' = ' + vName + ' - ' + absStep;
            } else {
                cond = vName + cmpUp + end;
                step = vName + ' = ' + vName + ' + ' + st;
            }
        }
    } else if (mode === 'forever') {
        init = ''; cond = ''; step = '';
    } else {
        // 自定义三槽（兼容旧工程）
        init = tidy(Blockly.Arduino.valueToCode(block, 'yu', order)) || '';
        cond = tidy(Blockly.Arduino.valueToCode(block, 'jun', order)) || '';
        step = tidy(Blockly.Arduino.valueToCode(block, 'wei', order)) || '';
    }
    return 'for (' + init + ';' + cond + ';' + step + ') {' + (str ? ' //' + str : '') + "\n" + statements_name + '}' + '\n';
};
// 官方 text_char 未注册生成器时补一个通用字符生成器（修复 Cannot read property 'call'）
(function () {
    if (!Blockly.Arduino || Blockly.Arduino['text_char']) { return; }
    Blockly.Arduino['text_char'] = function(block) {
        var name = '';
        for (var i = 0; i < block.inputList.length; i++) {
            var row = block.inputList[i].fieldRow;
            for (var j = 0; j < row.length; j++) {
                if (row[j] instanceof Blockly.FieldTextInput && row[j].name) { name = row[j].name; break; }
            }
            if (name) break;
        }
        var raw = name ? String(block.getFieldValue(name) || '').replace(/['"`\s]/g, '') : '';
        if (!raw) { raw = 'A'; }
        return ["'" + raw + "'", Blockly.Arduino.ORDER_ATOMIC];
    };
})();
Blockly.Arduino['ai_static_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var dropdown_msm = block.getFieldValue('MSM');
    var dropdown_jc = block.getFieldValue('JC');
    var variableField = block.getField('BL');
    var variable_bl = variableField ? variableField.getText() : 'i';
    var dropdown_sz = block.getFieldValue('SZ');
    var value;
    if (dropdown_sz === 'char ') {
        value = (Blockly.Arduino.valueToCode(block, 'yu', Blockly.Arduino.ORDER_ATOMIC) || '').trim();
        var chRaw = String(value).replace(/['"`\s]/g, '');
        value = chRaw ? "'" + chRaw + "'" : "'A'";
    } else {
        value = Blockly.Arduino.valueToCode(block, 'yu', Blockly.Arduino.ORDER_ATOMIC);
    }
    var code = (dropdown_msm + dropdown_jc + dropdown_sz + variable_bl + ' = ' + value + ';' + '//' + text_zs).replace(/^[ \t]+/, '') + '\n';
    return code;
};
// ============================================================
// ai_fuzhi —— 变量赋值/运算表达式积木（输出）
// ============================================================
Blockly.Arduino['ai_fuzhi'] = function(block) {
    var A = Blockly.Arduino;
    var variableField = block.getField('yu');
    var variable_yu = variableField ? variableField.getText() : 'i';
    var op = block.getFieldValue('wei') || ' = ';
    if (typeof block.nestKind_ === 'function') {
        var fzKind = block.nestKind_();
        if (fzKind !== 'full' && typeof AiFuzhiMenuMap_ !== 'undefined') {
            var fzMenu = AiFuzhiMenuMap_[fzKind];
            var fzOk = false;
            for (var fzi = 0; fzMenu && fzi < fzMenu.length; fzi++) {
                if (fzMenu[fzi][1] === op) { fzOk = true; break; }
            }
            if (!fzOk) op = (fzKind === 'cond1') ? ' == ' : (fzKind === 'init' || fzKind === 'cond' || fzKind === 'val') ? ' + ' : ' = ';
        }
    }
    if (op === '++' || op === '--') return [variable_yu + op, A.ORDER_ATOMIC];
    if (op === '++p' || op === '--p') return [op + variable_yu, A.ORDER_ATOMIC];
    var opSym = op.trim();
    var precOf = function(s) {
        if (s === '||') return 3;
        if (s === '&&') return 4;
        if (s === '|') return 5;
        if (s === '^') return 6;
        if (s === '&') return 7;
        if (s === '==' || s === '!=') return 8;
        if (s === '<' || s === '<=' || s === '>' || s === '>=') return 9;
        if (s === '<<' || s === '>>') return 10;
        if (s === '+' || s === '-') return 11;
        if (s === '*' || s === '/' || s === '%') return 12;
        return 0;
    };
    var value = A.valueToCode(block, 'jun', A.ORDER_NONE);
    value = (value || '').replace(/^[ \t]+/, '').trim();
    if (value === '') {
        value = (op === ' += ' || op === ' -= ' || op === ' * ' || op === ' / ' || op === ' *= ' || op === ' /= ') ? '1' : '0';
    } else {
        value = value.replace(/^\(\s*([0-9]+(?:\.[0-9]+)?|0[xX][0-9a-fA-F]+)\s*\)$/, '$1');
        value = value.replace(/^\(\s*([A-Za-z_][A-Za-z0-9_]*|0[xX][0-9a-fA-F]+)\s*([+\-])\s*([0-9]+(?:\.[0-9]+)?)\s*\)$/, '$1$2$3');
    }
    var topOp = '', topPrec = 0, depth = 0;
    for (var i = 0; i < value.length; i++) {
        var ch = value.charAt(i);
        if (ch === '(' || ch === '[') { depth++; continue; }
        if (ch === ')' || ch === ']') { depth--; continue; }
        if (depth !== 0) continue;
        var sym = '', p = 0;
        var two = value.substr(i, 2);
        if (two === '||') { sym = '||'; p = 3; i++; }
        else if (two === '&&') { sym = '&&'; p = 4; i++; }
        else if (two === '<<' || two === '>>') { sym = two; p = 10; i++; }
        else if (two === '==' || two === '!=') { sym = two; p = 8; i++; }
        else if (two === '<=' || two === '>=') { sym = two; p = 9; i++; }
        else if (ch === '=') { sym = '='; p = 1; }
        else if (ch === '?') { sym = '?'; p = 2; }
        else if (ch === '|') { sym = '|'; p = 5; }
        else if (ch === '^') { sym = '^'; p = 6; }
        else if (ch === '&') { sym = '&'; p = 7; }
        else if (ch === '<' || ch === '>') { sym = ch; p = 9; }
        else if (ch === '+' || ch === '-') { sym = ch; p = 11; }
        else if (ch === '*' || ch === '/' || ch === '%') { sym = ch; p = 12; }
        if (p && (!topPrec || p < topPrec)) { topPrec = p; topOp = sym; }
    }
    var ourPrec = precOf(opSym);
    var wrap = false;
    if (ourPrec > 1 && topPrec > 0) {
        if (topPrec < ourPrec) wrap = true;
        else if (topPrec === ourPrec) {
            wrap = !(topOp === opSym && (opSym === '+' || opSym === '*' || opSym === '&' || opSym === '|' || opSym === '^' || opSym === '&&' || opSym === '||'));
        }
    }
    var code = variable_yu + op + (wrap ? '(' + value + ')' : value);
    return [code, A.ORDER_ATOMIC];
};
Blockly.Arduino['ai_kong'] = function(block) {
    var mode = block.getFieldValue('MODE');
    if (mode === 'exec') { return '_nop_();\n'; }
    return '';
};
Blockly.Arduino['ai_shuzu_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var dropdown_msz = block.getFieldValue('MSZ');
    var dropdown_jc = block.getFieldValue('JC');
    var dropdown_sz = block.getFieldValue('SZ');
    var text_m = block.getFieldValue('M');
    var text_s = block.getFieldValue('S');
    var text_z = block.getFieldValue('Z');
    var text_cj = block.getFieldValue('CJ');
    var code = (dropdown_msz + dropdown_jc + dropdown_sz + text_m + '[' + text_s + ']' + '[' + text_z + ']' + ' = ' + '{\n' + text_cj + '\n};' + '//' + text_zs).replace(/^[ \t]+/, '') + '\n';
    return code;
};
Blockly.Arduino['ai_shuzu_sys'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var dropdown_yu = block.getFieldValue('yu');
    var dropdown_jc = block.getFieldValue('JC');
    var dropdown_sz = block.getFieldValue('SZ');
    var text_m = block.getFieldValue('M');
    var text_s = block.getFieldValue('S');
    var text_cj = String(block.getFieldValue('CJ') || '').replace(/[{}]/g, '');
    var code = (dropdown_yu + dropdown_jc + dropdown_sz + text_m + '[' + text_s + ']' + ' = ' + '{\n' + text_cj + '\n};' + '//' + text_zs).replace(/^[ \t]+/, '') + '\n';
    return code;
};
Blockly.Arduino['ai_break_int'] = function(block) {
    var dropdown_yu = block.getFieldValue('yu');
    var code = dropdown_yu + ';//放在判断语句的结构里作为语句的跳出和下一次的开始。' + '\n';
    return code;
};
// ========== 调用函数 ==========
Blockly.Arduino['ai_call_func'] = function(block) {
    var text_str = block.getFieldValue('str');
    var dropdown_mode = block.getFieldValue('MODE');
    var value_hsname = Blockly.Arduino.valueToCode(block, 'hsname', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsdef = Blockly.Arduino.valueToCode(block, 'hsdef', Blockly.Arduino.ORDER_ATOMIC);
    if (!value_hsdef) value_hsdef = '';
    var code = value_hsname + '(' + value_hsdef + ')';
    if (dropdown_mode === 'ret') { return [code, Blockly.Arduino.ORDER_NONE]; }
    else { return code + '; //' + text_str + '\n'; }
};
// ========== 赋值调用（专用）✨ ==========
Blockly.Arduino['ai_assign_call'] = function(block) {
    if (block.assignForm_ === 'type') {
        return [(block.getFieldValue('DTYPE') || 'uint8 ').trim(), Blockly.Arduino.ORDER_ATOMIC];
    }
    if (block.assignForm_ === 'decl') {
        var dtype = block.getFieldValue('DTYPE') || 'uint8 ';
        var finalName = '';
        if (block.declMode_ === 'var') {
            var df = block.getField('DNAME_VAR');
            finalName = (df ? df.getText() : '') || 'val';
        } else {
            finalName = block.getFieldValue('DNAME_TEXT') || 'val';
        }
        return [dtype + finalName, Blockly.Arduino.ORDER_ATOMIC];
    }
    var variable_var;
    if (block.assignMode_ === 'var') {
        var variableField = block.getField('NAME_VAR');
        variable_var = variableField ? variableField.getText() : 'val';
    } else {
        variable_var = block.getFieldValue('NAME_TEXT') || 'val';
    }
    var value_call = Blockly.Arduino.valueToCode(block, 'CALL', Blockly.Arduino.ORDER_NONE);
    if (!value_call) value_call = '0';
    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(value_call) &&
        !/^\d+(\.\d+)?$/.test(value_call) &&
        !/[\(\)\+\-\*\/%&|^~<>=!,\s]/.test(value_call)) {
        value_call = '(' + value_call + ')';
    }
    var callFuncBlock = block.getInputTargetBlock('CALL');
    var noteStr = '';
    if (callFuncBlock && callFuncBlock.type === 'ai_call_func') {
        var strVal = callFuncBlock.getFieldValue('str');
        if (strVal) { noteStr = strVal; }
    }
    var code = variable_var + ' = ' + value_call + ';';
    if (noteStr) { code += ' //' + noteStr; }
    code += '\n';
    return code;
};
// ========== 三目运算 ✨ ==========
Blockly.Arduino['ai_ternary'] = function(block) {
    var cond = Blockly.Arduino.valueToCode(block, 'COND', Blockly.Arduino.ORDER_CONDITIONAL);
    if (!cond) cond = '0';
    var trueVal = Blockly.Arduino.valueToCode(block, 'TRUE_VAL', Blockly.Arduino.ORDER_CONDITIONAL);
    if (!trueVal) trueVal = '0';
    var falseVal = Blockly.Arduino.valueToCode(block, 'FALSE_VAL', Blockly.Arduino.ORDER_CONDITIONAL);
    if (!falseVal) falseVal = '0';
    var code = cond + ' ? ' + trueVal + ' : ' + falseVal;
    return [code, Blockly.Arduino.ORDER_CONDITIONAL];
};
// ========== 获取任意名称 ==========
Blockly.Arduino['ai_get_name'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    return [text_name, Blockly.Arduino.ORDER_ATOMIC];
};
// ========== 定义函数 ==========
Blockly.Arduino['ai_func_def'] = function(block) {
    var text_str = block.getFieldValue('str');
    var dropdown_mode = block.getFieldValue('MODE');
    var value_hstype = Blockly.Arduino.valueToCode(block, 'hstype', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsname = Blockly.Arduino.valueToCode(block, 'hsname', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsdef = Blockly.Arduino.valueToCode(block, 'hsdef', Blockly.Arduino.ORDER_ATOMIC);
    var statements_hsrun = Blockly.Arduino.statementToCode(block, 'hsrun');
    var retType = (dropdown_mode === 'ret') ? value_hstype : 'void';
    // 生成期直接定名：本库同名重复当场累加（函数名→函数名2→函数名3），键即最终名。
    // 平台会用缓存 definitions_ 重复调 finish（实时预览），那时的登记表已空，
    // 编号键+finish 改写的链路会泄漏编号名；此方案任何调用次数下输出都稳定。
    var fname = AiFuncNameDedupe_(value_hsname, block);
    // 显示同步：同名累加改名的积木，延后一拍把新名写回积木显示（避开生成过程内改字段）
    if (fname !== value_hsname) {
        setTimeout(function() {
            try { AiFuncDefSafeVisible_([{ block: block, nw: fname }], 0); } catch(e) {}
        }, 0);
    }
    Blockly.Arduino.definitions_['func_decl_' + fname] = retType + ' ' + fname + '(' + value_hsdef + ');' + (text_str ? ' //' + text_str : '');
    Blockly.Arduino.definitions_['func_def_' + fname] = retType + ' ' + fname + '(' + value_hsdef + ') {' + (text_str ? ' //' + text_str : '') + '\n' + statements_hsrun + '}\n';
    // 登记本库函数（名称/签名/内容）：与官方同名的让位改名由 finish 末尾统一处理
    AiFuncDefReg_.push({
        block: block,
        name: fname,
        retType: retType,
        params: value_hsdef,
        comment: text_str || '',
        body: statements_hsrun
    });
    return '';
};
// 本库函数登记表与生成期命名状态（每次生成收集/统计；finish 处理并重置）
var AiFuncDefReg_ = [];
var AiFuncNameVis_ = null;       // 本轮开始前各积木“正在显示”的名字计数（懒扫描一次）
var AiFuncNameAssigned_ = {};    // 本轮已分配的名字（含尚未轮到生成的积木将使用的名）
var AiFuncNameScanDone_ = false;
var AiFuncNamePrescan_ = function() {
    if (AiFuncNameScanDone_) return;
    AiFuncNameScanDone_ = true;
    AiFuncNameVis_ = {};
    var ws = (typeof Blockly !== 'undefined' && Blockly.mainWorkspace) ? Blockly.mainWorkspace : null;
    var list = [];
    try { if (ws && ws.getAllBlocks) list = ws.getAllBlocks(false); else if (ws && ws.getTopBlocks) list = ws.getTopBlocks(true); } catch(e) {}
    var seen = {};
    for (var t = 0; t < list.length; t++) {
        var b = list[t];
        if (!b || b.type !== 'ai_func_def' || seen[b.id]) continue;
        seen[b.id] = true;
        var nm = AiFuncDefGetVisibleName_(b);
        if (nm) AiFuncNameVis_[nm] = (AiFuncNameVis_[nm] || 0) + 1;
    }
};
// 同名改名：第一个使用者保留原名；后续使用者在“未分配且无其它积木正显示”的空位上沿末位数字递增。
// 候选同时校验“已分配”与“其它积木显示中”的名字，无论生成顺序如何都一次收敛，不出现跨轮同名。
// 本块自己正在显示的名字不占位：平台实时预览会复用缓存过的生成输入，自己显示的名字即将被写回覆盖，
// 若再把它算作占用，候选名就会每轮横跳（函数名2↔函数名3），写回事件反复触发重生成，代码区无法稳定刷新。
var AiFuncNameDedupe_ = function(name, block) {
    if (!name) return name;
    name = String(name).replace(/\s+/g, '');
    if (!name) return name;
    AiFuncNamePrescan_();
    var selfVis = '';
    try { selfVis = block ? AiFuncDefGetVisibleName_(block) : ''; } catch(e) {}
    // 第一个使用者保留原名（即使其它积木也正显示同名，由后续使用者让位）
    if (!AiFuncNameAssigned_[name]) { AiFuncNameAssigned_[name] = true; return name; }
    // 后续使用者：从末位数字递增找空位（跳过已分配的名字与其它积木正在显示的名字；
    // 本块自己显示的名字不占位，因为它即将被写回成本轮分配到的名字）
    var mt = name.match(/^(.*?)(\d+)$/);
    var stem = mt ? mt[1] : name;
    var probe = mt ? parseInt(mt[2], 10) : 1;
    var cand = stem + (probe + 1);
    var guard = 0;
    while (guard < 999) {
        var taken = !!AiFuncNameAssigned_[cand];
        if (!taken) {
            var visCnt = AiFuncNameVis_[cand] || 0;
            if (cand === selfVis && visCnt > 0) visCnt--;
            taken = visCnt > 0;
        }
        if (!taken) break;
        probe++;
        cand = stem + (probe + 1);
        guard++;
    }
    AiFuncNameAssigned_[cand] = true;
    return cand;
};
// 读取/写回“定义函数”积木的可见函数名（hsname 槽里的 ai_get_name 名字段；没有则返回空）
var AiFuncDefGetVisibleName_ = function(block) {
    try {
        var inp = block.getInput('hsname');
        if (!inp || !inp.connection) return '';
        var child = inp.connection.targetBlock();
        if (!child || child.type !== 'ai_get_name') return '';
        var f = child.getField('NAME');
        return f ? String((f.getValue ? f.getValue() : '') || '') : '';
    } catch(e) { return ''; }
};
var AiFuncDefSetVisibleName_ = function(block, newName) {
    try {
        if (!block || block.disposed || !newName) return;
        if (AiFuncDefGetVisibleName_(block) === newName) return;   // 幂等：已是最新名
        var inp = block.getInput('hsname');
        if (!inp || !inp.connection) return;
        var child = inp.connection.targetBlock();
        if (!child || child.type !== 'ai_get_name') return;
        var f = child.getField('NAME');
        if (f && f.setValue) f.setValue(newName);
    } catch(e) {}
};
// 拖拽安全地写回显示：正在进行拖拽时延后重试，避免手势内改字段触发重绘造成影子块错位/残影
var AiFuncDefSafeVisible_ = function(items, tries) {
    if (!items || !items.length) return;
    var dragging = false;
    try {
        if (typeof Blockly !== 'undefined' && typeof Blockly.dragMode_ !== 'undefined' && Blockly.dragMode_) dragging = true;
        else if (items[0].block && items[0].block.workspace && typeof items[0].block.workspace.isDragging === 'function' && items[0].block.workspace.isDragging()) dragging = true;
    } catch(e) {}
    if (!dragging) {
        for (var i = 0; i < items.length; i++) {
            try { AiFuncDefSetVisibleName_(items[i].block, items[i].nw); } catch(e) {}
        }
        return;
    }
    if (tries >= 100) {
        // 超长拖拽：挂一次性事件监听，等下一次工作区事件再尝试，绝不留僵尸轮询
        var ws = items[0].block && items[0].block.workspace;
        if (ws && ws.addChangeListener) {
            var done = false;
            var handler = function() {
                if (done) return;
                done = true;
                try { ws.removeChangeListener(handler); } catch(e) {}
                AiFuncDefSafeVisible_(items, 0);
            };
            try { ws.addChangeListener(handler); } catch(e) { AiFuncDefSafeVisible_(items, 0); }
        }
        return;
    }
    setTimeout(function() { AiFuncDefSafeVisible_(items, (tries || 0) + 1); }, 60);
};
// ========== 条件表达式 ==========
Blockly.Arduino['ai_ifdef_defined'] = function(block) {
    var macro = Blockly.Arduino.valueToCode(block, 'MACRO', Blockly.Arduino.ORDER_ATOMIC);
    if (!macro) macro = '';
    return ['defined(' + macro + ')', Blockly.Arduino.ORDER_ATOMIC];
};
Blockly.Arduino['ai_ifdef_not'] = function(block) { 
    var c = Blockly.Arduino.valueToCode(block, 'COND', Blockly.Arduino.ORDER_NONE);
    if (!c || c.trim() === '') c = 'true';
    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(c)) { c = '(' + c + ')'; }
    return ['!' + c, Blockly.Arduino.ORDER_ATOMIC]; 
};
// ============================================================
// ai_ifdef_logic —— 逻辑组合条件表达式
// ============================================================
Blockly.Arduino['ai_ifdef_logic'] = function(block) {
    var condCount = (typeof block.condCount_ !== 'undefined') ? block.condCount_ : 2;
    var totalConds = 1 + condCount;
    var parts = [];
    var cond1 = Blockly.Arduino.valueToCode(block, 'COND1', Blockly.Arduino.ORDER_NONE);
    if (!cond1 || cond1.trim() === '') cond1 = '0';
    if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(cond1)) { cond1 = '(' + cond1 + ')'; }
    parts.push(cond1);
    for (var i = 2; i <= totalConds; i++) {
        var condVal = Blockly.Arduino.valueToCode(block, 'COND' + i, Blockly.Arduino.ORDER_NONE);
        if (!condVal || condVal.trim() === '') condVal = '0';
        if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(condVal)) { condVal = '(' + condVal + ')'; }
        var op = block.getFieldValue('OP' + i) || '&&';
        parts.push(op + ' ' + condVal);
    }
    var code = parts.join(' ');
    return [code, Blockly.Arduino.ORDER_NONE];
};

// ============================================================
// ai_switch_name —— 参数组合（类型 + 名称，逗号分隔）
// ============================================================
Blockly.Arduino['ai_switch_name'] = function(block) {
    // 🎛️ 无参总开关：取消勾选时只生成参数名（不生成类型），如 `(a,b)`
    var hp = block.hasParam_;
    if (typeof block.getFieldValue === 'function' && block.getFieldValue('HAS_PARAM') === 'FALSE') hp = false;
    var count = block.itemCount_ || 2;
    if (count < 1) count = 1;
    var parts = [];
    for (var i = 1; i <= count; i++) {
        var mode = block.getFieldValue('MODE_' + i) || 'text';
        var name = '';
        if (mode === 'var') {
            var vf = block.getField('NAME_V_' + i);
            name = (vf ? vf.getText() : '') || 'val';
        } else {
            name = block.getFieldValue('NAME_T_' + i) || 'val';
        }
        if (hp === false) { parts.push(name); continue; }
        var dtype = block.getFieldValue((mode === 'var' ? 'DTYPE_V_' : 'DTYPE_') + i) || 'uint8 ';
        parts.push(dtype + name);
    }
    var sep = (hp === false) ? ',' : ', ';
    return [parts.join(sep), Blockly.Arduino.ORDER_ATOMIC];
};

// ============================================================
// 声明区重排：容器变量 → #if 条件编译 → 函数原型 → 其余；函数原型按函数体
// （实体）的出现顺序排列，使原型顺序与实体顺序一致。天问 core 只按内容把
// #define/#include 抽到顶部。
// ============================================================
(function () {
    if (!Blockly.Arduino || typeof Blockly.Arduino.finish !== 'function') { return; }
    var aiOriginalFinish_ = Blockly.Arduino.finish;
    Blockly.Arduino.finish = function () {
        var defs = Blockly.Arduino.definitions_;
        // 生成期已完成本库同名累加；这里重置命名状态（登记表保留到让位改名与显示同步之后统一清空）
        AiFuncNameVis_ = null;
        AiFuncNameAssigned_ = {};
        AiFuncNameScanDone_ = false;
        if (defs) {
            var containerVars = {};
            var conds = {};
            var protos = {};
            var rest = {};
            for (var key in defs) {
                var isContainerVar = key.indexOf('volatile_') === 0 ||
                    key.indexOf('00_typedef_') === 0 ||
                    key.indexOf('extern_') === 0;
                if (isContainerVar) {
                    containerVars[key] = defs[key];
                } else if (key.indexOf('ifdef_') === 0) {
                    conds[key] = defs[key];
                } else if (key.indexOf('func_decl_') !== -1) {
                    protos[key] = defs[key];
                } else {
                    rest[key] = defs[key];
                }
            }
            var reordered = {};
            for (var kA in containerVars) { reordered[kA] = containerVars[kA]; }
            for (var kB in conds) { reordered[kB] = conds[kB]; }
            for (var kC in protos) { reordered[kC] = protos[kC]; }
            for (var kD in rest) { reordered[kD] = rest[kD]; }
            // 就地重排而不换对象：平台实时预览“缓存 definitions_ 并重复调 finish”，
            // 换新对象会让平台缓存的引用与当前对象脱钩，预览区从此不再同步刷新
            for (var aiDelK in defs) { if (Object.prototype.hasOwnProperty.call(defs, aiDelK)) delete defs[aiDelK]; }
            for (var aiInK in reordered) { defs[aiInK] = reordered[aiInK]; }
        }
        var result;
        var aiRawResult_ = '';
        try {
            result = aiOriginalFinish_.apply(this, arguments);
        } catch (aiE0) {
            result = (arguments && typeof arguments[0] === 'string') ? arguments[0] : '';
        }
        if (typeof result !== 'string') result = (result == null ? '' : String(result));
        aiRawResult_ = result;
        // 空白/缓存空轮没有代码可处理，原样返回：后处理全是字符串正则，缺了它会 throw；
        // finish 一旦抛错，平台本轮整体不渲染（登录后代码区空白、摆放积木不刷新即此现象）
        if (result === '') return result;
        try {

        // 让函数原型与函数体（实体）顺序对应：按函数体在输出里的出现顺序重排原型。
        var protoRe = /^[ \t]*(?!extern\b)(?:[A-Za-z_一-龥][A-Za-z0-9_一-龥]*[ \t]+)+([A-Za-z_一-龥][A-Za-z0-9_一-龥]*)[ \t]*\([^)]*\)[ \t]*;[^\n]*\n/gm;
        var bodyRe = /^[ \t]*(?:[A-Za-z_一-龥][A-Za-z0-9_一-龥]*[ \t]+)+([A-Za-z_一-龥][A-Za-z0-9_一-龥]*)[ \t]*\(([^)]*)\)[ \t]*\{/gm;
        // 控制流关键字不算“函数体”起点：避免把 #if 块里的 else if(...){ 误判成函数定义，
        // 导致头/尾切割点落入条件编译块中间，函数原型被插进 if/else 链里。
        var aiCtrlKwRe_ = /^(if|else|for|while|do|switch|case|default|return|break|continue|goto|sizeof|typedef|extern|static|volatile|const|struct|union|enum|inline)$/;
        var bodyIdx = -1;
        var bm;
        bodyRe.lastIndex = 0;
        while ((bm = bodyRe.exec(result)) !== null) {
            if (!aiCtrlKwRe_.test(bm[1])) { bodyIdx = bm.index; break; }
        }
        var cmtIdx = result.indexOf('/*');
        if (cmtIdx !== -1 && (bodyIdx === -1 || cmtIdx < bodyIdx)) { bodyIdx = cmtIdx; }
        var head = bodyIdx === -1 ? result : result.slice(0, bodyIdx);
        var tail = bodyIdx === -1 ? '' : result.slice(bodyIdx);

        var bodyOrder = [];
        tail.replace(bodyRe, function (m, name, params) {
            if (!aiCtrlKwRe_.test(name)) { bodyOrder.push({ name: name, params: (params || '').replace(/\s+/g, ' ').trim() }); }
            return m;
        });

        // 原型收集按“名字+签名”多份保留：同名不同签名（本库 PROCEDURE(参数) 与官方 PROCEDURE()）不再互相覆盖
        var protoList_ = [];
        head = head.replace(protoRe, function (m, name) {
            if (aiCtrlKwRe_.test(name)) { return m; }
            var pm3 = m.match(/\(([^)]*)\)/);
            protoList_.push({ name: name, params: (pm3 && pm3[1] ? pm3[1] : '').replace(/\s+/g, ' ').trim(), line: m.replace(/\n$/, ''), used: false });
            return '';
        });

        var ordered = [];
        var aiPushProto_ = function(proto) {
            if (!proto.used) { ordered.push(proto.line); proto.used = true; }
        };
        // 第一轮：按“名字+参数签名”精确对位（与实体顺序一致）
        for (var i = 0; i < bodyOrder.length; i++) {
            var bi = bodyOrder[i];
            for (var q = 0; q < protoList_.length; q++) {
                if (protoList_[q].name === bi.name && protoList_[q].params === bi.params) { aiPushProto_(protoList_[q]); }
            }
        }
        // 第二轮：按名字兜底（签名对不上的原型跟随同名实体）
        for (var i2 = 0; i2 < bodyOrder.length; i2++) {
            var bi2 = bodyOrder[i2];
            for (var q2 = 0; q2 < protoList_.length; q2++) {
                if (protoList_[q2].name === bi2.name) { aiPushProto_(protoList_[q2]); }
            }
        }
        // 剩余原型按原顺序追加
        for (var q3 = 0; q3 < protoList_.length; q3++) {
            aiPushProto_(protoList_[q3]);
        }

        head = head.replace(/[ \t\n]+$/, '');
        if (ordered.length > 0) { head += (head ? '\n\n' : '') + ordered.join('\n'); }
        result = head + '\n' + tail;

        // 去掉最后一个 #include 之后、全局声明之前的空行
        // result = result.replace(/(\n#include[^\n]*\n)\n+/g, '$1');

        // 在 #if 条件编译之前补一个空行，与上方变量声明分隔
        result = result.replace(/([^\n])\n(#if)/, '$1\n\n$2');

        // 去掉函数声明（原型）行后的空行，让原型紧凑排列（排除 extern 声明行）
        result = result.replace(/^[ \t]*(?!extern\b)([A-Za-z_一-龥][A-Za-z0-9_一-龥]*\s+[A-Za-z_一-龥][A-Za-z0-9_一-龥]*\s*\([^)]*\)\s*;[^\n]*\n)\n+/gm, '$1');

        // 抽走原型后残留的空行：去掉 “}” 与 else/else if/#elif/#else 之间的空行，恢复紧凑的 if/else 链
        result = result.replace(/(\})\n[ \t]*\n+([ \t]*(?:else\b|#elif\b|#else\b))/g, '$1\n$2');

        // 同名函数原型去重：签名相同的原型只保留第一条（忽略尾随注释差异），
        // 官方积木原型不带注释、本库原型带“//注释函数语义✍”，只比整行才会漏掉
        var aiSeenProto_ = {};
        var aiProtoOut_ = [];
        var aiLines_ = result.split('\n');
        var aiProtoLineRe_ = /^[ \t]*((?:[A-Za-z_一-龥][A-Za-z0-9_一-龥]*[ \t]+)+[A-Za-z_一-龥][A-Za-z0-9_一-龥]*[ \t]*\([^)]*\)[ \t]*;)/;
        for (var aiLi = 0; aiLi < aiLines_.length; aiLi++) {
            var aiLn = aiLines_[aiLi];
            var aiPm = aiLn.match(aiProtoLineRe_);
            if (aiPm) {
                var aiFt = aiPm[1].match(/^[A-Za-z_一-龥][A-Za-z0-9_一-龥]*/);
                if (!aiFt || !aiCtrlKwRe_.test(aiFt[0])) {
                    var aiKey = aiPm[1].replace(/\s+/g, ' ');
                    if (aiSeenProto_[aiKey]) continue;
                    aiSeenProto_[aiKey] = true;
                }
            }
            aiProtoOut_.push(aiLn);
        }
        result = aiProtoOut_.join('\n');

        // === 第二步：本库函数与官方/其它函数同名（不同签名）时改名让位，官方行不动 ===
        // 识别依据是“内部签名集”（名字+参数签名），与行尾注释完全无关：
        // 本库签名来自登记表；登记表为空（平台缓存 finish）时从 definitions_ 的 func_decl_* 条目解析复原。
        var aiRenames_ = [];
        var aiMine_ = [];
        var aiAllNames_ = {};
        var aiResLines_ = result.split('\n');
        var aiHdrRe_ = /(?:^|[^A-Za-z0-9_一-龥])(?:[A-Za-z_一-龥][A-Za-z0-9_一-龥]*[ \t]+)+([A-Za-z_一-龥][A-Za-z0-9_一-龥]*)[ \t]*\(([^)]*)\)/;
        var aiNParams_ = function(p) { return String(p || '').replace(/\s+/g, ' ').trim(); };
        for (var aiS1 = 0; aiS1 < aiResLines_.length; aiS1++) {
            var aiSm = aiResLines_[aiS1].match(aiHdrRe_);
            if (aiSm && aiSm[1] && !aiCtrlKwRe_.test(aiSm[1])) aiAllNames_[aiSm[1]] = true;
        }
        if (AiFuncDefReg_ && AiFuncDefReg_.length) {
            for (var aiM1 = 0; aiM1 < AiFuncDefReg_.length; aiM1++) {
                var aiEM = AiFuncDefReg_[aiM1];
                if (aiEM && aiEM.name) aiMine_.push({ name: aiEM.name, params: aiNParams_(aiEM.params) });
            }
        } else {
            for (var aiDK in defs) {
                if (!Object.prototype.hasOwnProperty.call(defs, aiDK) || aiDK.indexOf('func_decl_') !== 0) continue;
                var aiDV = defs[aiDK];
                if (!aiDV || typeof aiDV !== 'string') continue;
                var aiDM = aiDV.match(/^[ \t]*((?:[A-Za-z_一-龥][A-Za-z0-9_一-龥]*[ \t]+)+([A-Za-z_一-龥][A-Za-z0-9_一-龥]*)[ \t]*\(([^)]*)\))/);
                if (aiDM) aiMine_.push({ name: aiDM[2], params: aiNParams_(aiDM[3]) });
            }
        }
        for (var aiM2 = 0; aiM2 < aiMine_.length; aiM2++) {
            var aiME = aiMine_[aiM2];
            var aiHit = false;
            for (var aiS2 = 0; aiS2 < aiResLines_.length; aiS2++) {
                var aiSm2 = aiResLines_[aiS2].match(aiHdrRe_);
                if (!aiSm2 || aiSm2[1] !== aiME.name || aiCtrlKwRe_.test(aiSm2[1])) continue;
                if (aiNParams_(aiSm2[2]) !== aiME.params) { aiHit = true; break; }
            }
            if (!aiHit) continue;
            var aiMtk = aiME.name.match(/^(.*?)(\d+)$/);
            var aiStemK = aiMtk ? aiMtk[1] : aiME.name;
            var aiProbeK = aiMtk ? parseInt(aiMtk[2], 10) : 1;
            var aiNew = aiStemK + (aiProbeK + 1);
            var aiGuardK = 0;
            while (aiAllNames_[aiNew] && aiGuardK < 999) { aiProbeK++; aiNew = aiStemK + (aiProbeK + 1); aiGuardK++; }
            aiAllNames_[aiNew] = true;
            var aiSigOld = aiME.name + '(' + aiME.params + ')';
            var aiSigNew = aiNew + '(' + aiME.params + ')';
            for (var aiR1 = 0; aiR1 < aiResLines_.length; aiR1++) {
                if (aiResLines_[aiR1].indexOf(aiSigOld) === -1) continue;
                aiResLines_[aiR1] = aiResLines_[aiR1].split(aiSigOld).join(aiSigNew);
            }
            aiRenames_.push({ old: aiME.name, nw: aiNew });
        }
        result = aiResLines_.join('\n');

        // 把最终定名同步回积木显示：登记表可用则按块引用写回；登记表已空（平台缓存 finish）则扫描主工作区同名积木
        if (aiRenames_.length) {
            var aiVisibles_ = [];
            if (AiFuncDefReg_ && AiFuncDefReg_.length) {
                for (var aiVR = 0; aiVR < AiFuncDefReg_.length; aiVR++) {
                    var aiERV = AiFuncDefReg_[aiVR];
                    for (var aiRR = 0; aiRR < aiRenames_.length; aiRR++) {
                        if ((aiERV.name || '') === aiRenames_[aiRR].old) aiVisibles_.push({ block: aiERV.block, nw: aiRenames_[aiRR].nw });
                    }
                }
            } else {
                var aiWs2 = (typeof Blockly !== 'undefined' && Blockly.mainWorkspace) ? Blockly.mainWorkspace : null;
                var aiTops2 = [];
                try { if (aiWs2 && aiWs2.getTopBlocks) aiTops2 = aiWs2.getTopBlocks(true); } catch(e) {}
                for (var aiTB = 0; aiTB < aiTops2.length; aiTB++) {
                    var aiB2 = aiTops2[aiTB];
                    while (aiB2) {
                        if (aiB2.type === 'ai_func_def') {
                            var aiNw2 = AiFuncDefGetVisibleName_(aiB2);
                            for (var aiRR2 = 0; aiRR2 < aiRenames_.length; aiRR2++) {
                                if (aiNw2 === aiRenames_[aiRR2].old) aiVisibles_.push({ block: aiB2, nw: aiRenames_[aiRR2].nw });
                            }
                        }
                        aiB2 = aiB2.getNextBlock();
                    }
                }
            }
            // 调用块同步：与改名同名的 ai_call_func 一并改名，调用处随定义一起走
            var aiWs3 = (typeof Blockly !== 'undefined' && Blockly.mainWorkspace) ? Blockly.mainWorkspace : null;
            var aiBlk3 = [];
            try { if (aiWs3 && aiWs3.getAllBlocks) aiBlk3 = aiWs3.getAllBlocks(false); } catch(e) {}
            var aiCallsSeen_ = {};
            for (var aiC1 = 0; aiC1 < aiBlk3.length; aiC1++) {
                var aiCB = aiBlk3[aiC1];
                if (!aiCB || aiCB.type !== 'ai_call_func' || aiCallsSeen_[aiCB.id]) continue;
                aiCallsSeen_[aiCB.id] = true;
                var aiCNm = AiFuncDefGetVisibleName_(aiCB);
                for (var aiC2 = 0; aiC2 < aiRenames_.length; aiC2++) {
                    if (aiCNm === aiRenames_[aiC2].old) aiVisibles_.push({ block: aiCB, nw: aiRenames_[aiC2].nw });
                }
            }
            // 延后一拍写回显示：避开代码生成/渲染进行中，改名事件会触发下一轮生成并自动收敛
            if (aiVisibles_.length) {
                var aiVisSnap_ = aiVisibles_.slice();
                setTimeout(function() {
                    try { AiFuncDefSafeVisible_(aiVisSnap_, 0); } catch(e) {}
                }, 0);
            }
        }
        AiFuncDefReg_ = [];
        // 收尾：把连续多行空行归一为一行（消除移动内置过程声明后残留的双空行）
        return result.replace(/\n{3,}/g, '\n\n');
        } catch (aiE) {
            // 后处理（原型重排/让位改名）任一步出错都退回平台原始输出：
            // finish 一抛错，平台本轮代码区就不渲染，整页空白、且之后摆放积木也不刷新，
            // 只有下一次完整生成才恢复（拖函数积木恰好会触发一次完整生成）
            AiFuncDefReg_ = [];
            try { return aiRawResult_.replace(/\n{3,}/g, '\n\n'); } catch (aiE2) { return aiRawResult_; }
        }
    };
})();