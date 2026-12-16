// 官方 text_char 字符值读写助手：运行时探测其文本框的真实字段名后再按名读写，
// 避免扫到标签（FieldLabel）等非输入字段导致赋值不显示
var AiTextCharFieldName_ = '';
var AiFindCharTextField_ = function(block) {
    if (!block || !block.inputList) return '';
    for (var i = 0; i < block.inputList.length; i++) {
        var row = block.inputList[i].fieldRow;
        for (var j = 0; j < row.length; j++) {
            var f = row[j];
            if (f instanceof Blockly.FieldTextInput && f.name) { return f.name; }
        }
    }
    return '';
};

// 数组初值生成助手：所有类型都按行列数自动增减（char 用 A..Z 循环字母）
var AiShuzuCell_ = function(type, n) {
    if (type === 'char ') { return "'" + String.fromCharCode(65 + (n % 26)) + "'"; }
    if (type === 'float ') { return '0.0'; }
    if (type === 'bit ') { return '0'; }
    return '0xff';
};
var AiShuzuGenCJ_ = function(block, newSz, newS, newZ) {
    var type = (newSz !== undefined && newSz !== null) ? newSz : block.getFieldValue('SZ');
    var rows = parseInt((newS !== undefined && newS !== null) ? newS : block.getFieldValue('S'), 10);
    var hasZ = !!block.getField('Z');
    if (!(rows > 0)) rows = hasZ ? 4 : 6;
    if (hasZ) {
        var cols = parseInt((newZ !== undefined && newZ !== null) ? newZ : block.getFieldValue('Z'), 10);
        if (!(cols > 0)) cols = 4;
        var parts = [];
        var n = 0;
        for (var r = 0; r < rows; r++) {
            var cells = [];
            for (var c = 0; c < cols; c++) { cells.push(AiShuzuCell_(type, n)); n++; }
            parts.push(cells.join(','));
        }
        return '{' + parts.join('},{') + '}';
    }
    var cells2 = [];
    for (var i = 0; i < rows; i++) { cells2.push(AiShuzuCell_(type, i)); }
    return cells2.join(',');
};

// 拖拽结束后再执行：拖拽手势（含从工具箱拖出）期间改结构/渲染会造成积木与子块分离；
// 粘贴/加载时无拖拽则立即执行。上限 200 次 × 60ms 防僵尸轮询
var AiFuncDeferUntilDrop_ = function(block, fn, tries) {
    tries = tries || 0;
    if (!block || block.disposed || !block.workspace) return;
    try {
        var busy = false;
        if (typeof Blockly !== 'undefined' && typeof Blockly.dragMode_ !== 'undefined' && Blockly.dragMode_) busy = true;
        if (!busy && block.workspace && typeof block.workspace.isDragging === 'function' && block.workspace.isDragging()) busy = true;
        if (busy && tries < 200) {
            setTimeout(function() { AiFuncDeferUntilDrop_(block, fn, tries + 1); }, 60);
            return;
        }
    } catch(e) {}
    try { fn(); } catch(e2) {}
};

Blockly.Blocks['ai_define_int'] = {
    init: function() {
        this.pinMode_ = 'text';
        this.syncingMode_ = false;
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释宏定义标语✍"), "ZS");
        this.appendValueInput('MS_IN').setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("声明初始化✍执行");
        // 兼容旧工程：隐藏保留原 MS 文本字段
        this.appendDummyInput('MS_ROW_HIDE').setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldTextInput("p_mo_shi"), "MS");
        this.appendDummyInput('TEXT_ROW').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE_T")
            .appendField("📝")
            .appendField(new Blockly.FieldTextInput("p_yin_jiao"), "YJ");
        this.appendDummyInput('VAR_ROW').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("为")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE_V")
            .appendField("🔣")
            .appendField(new Blockly.FieldVariable("IM"), "YJ_VAR");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
        var msConn = null;
        try { msConn = this.getInput('MS_IN').connection; } catch(e) {}
        if (msConn) {
            try {
                msConn.setShadowDom(Blockly.Xml.textToDom('<shadow xmlns="https://developers.google.com/blockly/xml" type="ai_get_name"><field name="NAME">p_mo_shi</field></shadow>'));
            } catch(e) {}
            if (!msConn.targetBlock() && this.workspace) {
                try { msConn.respawnShadow_(); } catch(e) {}
            }
        }
        if (this.getInput('MS_ROW_HIDE')) this.getInput('MS_ROW_HIDE').setVisible(false);
    },
    modeHandler_: function(mode) {
        var block = this.sourceBlock_;
        if (block.syncingMode_) return;
        block.pinMode_ = mode;
        block.updateShape_();
    },
    onchange: function(event) {
        if (event && event.element === 'field') return;
        var mine = false;
        if (event && event.blockId === this.id) mine = true;
        if (!mine && event && event.ids && event.ids.indexOf(this.id) >= 0) mine = true;
        if (!mine) return;
        var self = this;
        if (this.workspace && (this.workspace.isFlyout || this.isInFlyout)) {
            try { self.updateShape_(); } catch (e) {}
            return;
        }
        var tries = 0;
        var refresh = function() {
            tries++;
            if (tries > 40) return;
            var d = false;
            try {
                if (typeof Blockly !== 'undefined' && typeof Blockly.dragMode_ !== 'undefined' && Blockly.dragMode_) d = true;
                if (!d && self.workspace && typeof self.workspace.isDragging === 'function' && self.workspace.isDragging()) d = true;
            } catch (e1) {}
            if (d) { setTimeout(refresh, 60); return; }
            try { self.updateShape_(); return; } catch (e) {}
            setTimeout(refresh, 120);
        };
        setTimeout(refresh, 30);
    },
    mutationToDom: function() { var c = document.createElement('mutation'); c.setAttribute('pin_mode', this.pinMode_); return c; },
    domToMutation: function(xmlElement) {
        this.pinMode_ = xmlElement.getAttribute('pin_mode') || 'text';
        this.updateShape_();
        // 老存档缺 pin_mode 时以字段现状为准（防“下拉显示对、行显隐不对”）
        var self = this;
        setTimeout(function() { AiFuncDeferUntilDrop_(self, function() { self.syncPinFromFields_(); }); }, 0);
    },
    // 从 MODE_T/MODE_V 字段现状反推 pinMode_ 并刷新行显隐
    syncPinFromFields_: function() {
        var mf = this.getField('MODE_T');
        var mv = this.getField('MODE_V');
        var val = '';
        if (mv && typeof mv.getValue === 'function') val = mv.getValue();
        if (!val && mf && typeof mf.getValue === 'function') val = mf.getValue();
        if (val !== 'text' && val !== 'var') return;
        this.pinMode_ = val;
        this.updateShape_();
    },
    updateShape_: function() {
        if (this.syncingMode_) return;
        this.syncingMode_ = true;
        var m = this.pinMode_ || 'text';
        if (this.getField('MODE_T')) this.getField('MODE_T').setValue(m);
        if (this.getField('MODE_V')) this.getField('MODE_V').setValue(m);
        this.syncingMode_ = false;
        if (this.getInput('TEXT_ROW')) this.getInput('TEXT_ROW').setVisible(m === 'text');
        if (this.getInput('VAR_ROW')) this.getInput('VAR_ROW').setVisible(m === 'var');
        if (this.rendered) this.render();
    }
};
// ============================================================
// include_sys_int —— 带复选框的 #include <xxx.h> 系统头文件引用
// ============================================================
Blockly.Blocks['ai_include_sys_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释函数库标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("#include  <")
            .appendField(new Blockly.FieldTextInput("自定义库名"), "KUM")
            .appendField(".h>");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("使用 < > 包含的头文件时:编译器会先进入到软件安装包里的文件夹处开始搜索这个头文件");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
// ============================================================
// include_int —— 带复选框的 #include "xxx.h" 工程头文件引用
// ============================================================
Blockly.Blocks['ai_include_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释函数库标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("#include \"")
            .appendField(new Blockly.FieldTextInput("自定义库名"), "KUM")
            .appendField(".h\"");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("使用\" \"包含的头文件时:编译器会先进入到当前工程所在的文件夹处开始搜索这个头文件");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ai_io_int'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("宏定义引脚标语✍"), "ZS");
        this.appendValueInput("PIN")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "EN")
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("yinjiao"), "YJ")
            .appendField("选定引脚为");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("声明")
            .appendField(new Blockly.FieldTextInput("moshi"), "MS")
            .appendField("引脚模式为")
            .appendField(new Blockly.FieldDropdown([["双向IO口", "双向IO口/M1&=~//M0&=~/"], ["高阻输入口", "高阻输入口/M1|=)//M0&=~/"], ["推挽输出口", "推挽输出口/M1&=~//M0|=(/"], ["开漏输出口", "开漏输出口/M1|=)//M0|=(/"]]), "IO")
            .appendField("并")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "ZX")
            .appendField("初始化✍执行");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
// ============================================================
// 🎯 quanju_int —— 全局宏定义容器积木
// ============================================================
Blockly.Blocks['ai_quanju_int'] = {
    init: function() {
        this.setMutator(new Blockly.Mutator(['ai_quanju_int_item']));
        this.showInclude_ = true;
        this.showDefine_ = true;
        this.showIo_ = true;
        this.savedXml_ = {};
        this.appendDummyInput('HEADER')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("ʚ♡ɞ 全局宏定义容器 ʚ♡ɞ");
        this.appendStatementInput('INCLUDE')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("📄 头文件引用");
        this.appendStatementInput('DEFINE')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("🔧 宏定义");
        this.appendStatementInput('IO')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("🔌 IO引脚定义");
        this.appendDummyInput('IFDEF_LABEL')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("⬇ #️⃣ 条件编译");
        this.setInputsInline(false);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('点击 ⚙ 齿轮图标，在弹窗中用复选框选择要显示的区域');
        this.setHelpUrl('http://bbs.haohaodada.com');
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('show_include', String(this.showInclude_));
        c.setAttribute('show_define', String(this.showDefine_));
        c.setAttribute('show_io', String(this.showIo_));
        return c;
    },
    domToMutation: function(xmlElement) {
        this.showInclude_ = xmlElement.getAttribute('show_include') !== 'false';
        this.showDefine_ = xmlElement.getAttribute('show_define') !== 'false';
        this.showIo_ = xmlElement.getAttribute('show_io') !== 'false';
        // 拖拽手势（从工具箱拖出组合块）期间不做结构重建/渲染，避免悬停分离错乱；加载/粘贴立即执行
        var self = this;
        AiFuncDeferUntilDrop_(self, function() { self.rebuildSlots_(); }, 0);
    },
    decompose: function(workspace) {
        var containerBlock = workspace.newBlock('ai_quanju_int_container');
        containerBlock.initSvg();
        var itemBlock = workspace.newBlock('ai_quanju_int_item');
        itemBlock.initSvg();
        itemBlock.setFieldValue(this.showInclude_ ? 'TRUE' : 'FALSE', 'include');
        itemBlock.setFieldValue(this.showDefine_ ? 'TRUE' : 'FALSE', 'define');
        itemBlock.setFieldValue(this.showIo_ ? 'TRUE' : 'FALSE', 'io');
        var connection = containerBlock.getInput('STACK').connection;
        connection.connect(itemBlock.previousConnection);
        return containerBlock;
    },
    compose: function(containerBlock) {
        var itemBlock = containerBlock.getInputTargetBlock('STACK');
        if (itemBlock && itemBlock.type === 'ai_quanju_int_item') {
            this.showInclude_ = itemBlock.getFieldValue('include') === 'TRUE';
            this.showDefine_ = itemBlock.getFieldValue('define') === 'TRUE';
            this.showIo_ = itemBlock.getFieldValue('io') === 'TRUE';
        } else {
            this.showInclude_ = false;
            this.showDefine_ = false;
            this.showIo_ = false;
        }
        this.rebuildSlots_();
    },
    rebuildSlots_: function() {
        var workspace = this.workspace;
        var inputNames = ['INCLUDE', 'DEFINE', 'IO', 'IFDEF_LABEL'];
        for (var i = 0; i < inputNames.length; i++) {
            var name = inputNames[i];
            if (this.getInput(name)) {
                var child = this.getInputTargetBlock(name);
                if (child) {
                    var conn = child.previousConnection;
                    if (conn && conn.isConnected()) conn.disconnect();
                    this.savedXml_[name] = Blockly.Xml.blockToDom(child, true);
                    child.dispose(false, false);
                }
                this.removeInput(name);
            }
        }
        if (this.showInclude_) {
            this.appendStatementInput('INCLUDE')
                .setAlign(Blockly.ALIGN_CENTRE)
                .appendField("📄 头文件引用");
            if (this.savedXml_['INCLUDE'] && workspace) {
                try {
                    var newBlock = Blockly.Xml.domToBlock(this.savedXml_['INCLUDE'], workspace);
                    if (newBlock) this.getInput('INCLUDE').connection.connect(newBlock.previousConnection);
                } catch(e) {}
            }
        }
        if (this.showDefine_) {
            this.appendStatementInput('DEFINE')
                .setAlign(Blockly.ALIGN_CENTRE)
                .appendField("🔧 宏定义");
            if (this.savedXml_['DEFINE'] && workspace) {
                try {
                    var newBlock = Blockly.Xml.domToBlock(this.savedXml_['DEFINE'], workspace);
                    if (newBlock) this.getInput('DEFINE').connection.connect(newBlock.previousConnection);
                } catch(e) {}
            }
        }
        if (this.showIo_) {
            this.appendStatementInput('IO')
                .setAlign(Blockly.ALIGN_CENTRE)
                .appendField("🔌 IO引脚定义");
            if (this.savedXml_['IO'] && workspace) {
                try {
                    var newBlock = Blockly.Xml.domToBlock(this.savedXml_['IO'], workspace);
                    if (newBlock) this.getInput('IO').connection.connect(newBlock.previousConnection);
                } catch(e) {}
            }
        }
        this.appendDummyInput('IFDEF_LABEL')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("⬇ #️⃣ 条件编译");
        if (this.rendered) {
            var aiSelfRR_ = this;
            AiFuncDeferUntilDrop_(aiSelfRR_, function() {
                if (!aiSelfRR_.disposed && aiSelfRR_.rendered) {
                    try { aiSelfRR_.render(); } catch(eR1) {}
                    try { aiSelfRR_.queueRender(); } catch(eR2) {}
                }
            }, 0);
        }
    }
};
// ============================================================
// 📦 quanju_int_container —— Mutator 弹窗中的容器块
// ============================================================
Blockly.Blocks['ai_quanju_int_container'] = {
    init: function() {
        this.appendDummyInput().appendField("✍全局宏定义选项✌");
        this.appendStatementInput('STACK');
        this.setColour(260);
        this.setInputsInline(true);
    }
};
// ============================================================
// ☑  quanju_int_item —— Mutator 选项块（3个可点击复选框）
// ============================================================
Blockly.Blocks['ai_quanju_int_item'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍全局宏定义选项✌");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "include")
            .appendField("📄 头文件引用选项");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "define")
            .appendField("🔧 宏定义选项");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "io")
            .appendField("🔌 IO引脚定义选项");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setColour(260);
        this.setTooltip('全局宏定义选项复选框模式');
    }
};
Blockly.Blocks['ai_for_int'] = {
    init: function() {
        this.forMode_ = 'custom';
        this.stepDir_ = '-';
        this.syncingDir_ = false;
        this.savedSlots_ = {};
        this.syncingMode_ = false;
        this.varMode_ = 'text';
        this.syncingVar_ = false;
        this.appendDummyInput('TITLE').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("🔁 for循环")
            .appendField(new Blockly.FieldDropdown([["🧭 初讫逐次递", "range"], ["⚙️ 自定义三槽", "custom"]], function(mode) {
                var self = this.sourceBlock_;
                if (self.syncingMode_) return;
                self.forMode_ = mode;
                self.updateShape_();
            }), "MODE");
        this.appendDummyInput('COMMENT_ROW').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//").appendField(new Blockly.FieldTextInput("注释循环语义✍"), "str");
        this.appendDummyInput('VAR_ROW_T').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("🔣 循环变量为")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.varModeHandler_), "VMODE_T")
            .appendField("📝")
            .appendField(new Blockly.FieldTextInput("i"), "VAR_TEXT");
        this.appendDummyInput('VAR_ROW_V').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("🔣 循环变量为")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.varModeHandler_), "VMODE_V")
            .appendField("🔣")
            .appendField(new Blockly.FieldVariable("i"), "VAR");
        this.appendValueInput("TIMES").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("▶️ 重复循序执行");
        this.appendDummyInput('TIMES_TAIL').setAlign(Blockly.ALIGN_CENTRE).appendField("次");
        this.appendValueInput("yu").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("🏁 从");
        this.appendValueInput("RSTART").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("🏁 从");
        this.appendValueInput("END").setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField("🎯 到")
            .appendField(new Blockly.FieldDropdown([["包含", "include"], ["不含", "exclude"]]), "END_MODE");
        this.appendValueInput("jun").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("🎯 继续检阅条件");
        this.appendValueInput("STEP").setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField("📶 每次遵循变化")
            .appendField(new Blockly.FieldDropdown([["➕ 逐增", "+"], ["➖ 递减", "-"]], this.stepDirHandler_), "STEP_DIR");
        this.appendValueInput("wei").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("📶 每次遵循变化");
        this.appendDummyInput('HINT_ROW').setAlign(Blockly.ALIGN_CENTRE).appendField("💡 从🏁出发,🎯成立就执行▶️,每遍后再做📶");
        this.appendStatementInput("NAME").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("▶️ 重复循序执行");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('for_mode', this.forMode_);
        c.setAttribute('var_mode', this.varMode_ || 'text');
        c.setAttribute('step_dir', this.stepDir_ || '-');
        return c;
    },
    domToMutation: function(xmlElement) {
        this.forMode_ = xmlElement.getAttribute('for_mode') || 'custom';
        this.varMode_ = xmlElement.getAttribute('var_mode') || 'var';
        this.stepDir_ = xmlElement.getAttribute('step_dir') || '-';
        var dm = (this.forMode_ === 'range' || this.forMode_ === 'custom') ? this.forMode_ : null;
        this.syncingMode_ = true;
        if (this.getField('MODE') && dm) this.setFieldValue(dm, 'MODE');
        this.syncingMode_ = false;
        this.updateShape_();
    },
    updateShape_: function() {
        var m = this.forMode_;
        var vis = {
            TIMES: (m === 'repeat'),
            yu: (m === 'custom'),
            RSTART: (m === 'range'),
            END: (m === 'range'),
            jun: (m === 'custom'),
            STEP: (m === 'range'),
            wei: (m === 'custom')
        };
        for (var name in vis) {
            if (vis[name]) this._restoreSlot_(name);
            else this._detachSlot_(name);
        }
        if (this.getInput('TIMES_TAIL')) this.getInput('TIMES_TAIL').setVisible(m === 'repeat');
        if (this.getField('STEP_DIR')) {
            this.syncingDir_ = true;
            this.getField('STEP_DIR').setValue(this.stepDir_ || '-');
            this.syncingDir_ = false;
        }
        this.updateVarShape_();
        if (this.rendered) this.render();
    },
    varModeHandler_: function(mode) {
        var block = this.sourceBlock_;
        if (block.syncingVar_) return;
        block.varMode_ = mode;
        block.updateVarShape_();
    },
    updateVarShape_: function() {
        if (this.syncingVar_) return;
        this.syncingVar_ = true;
        var m = this.varMode_ || 'text';
        if (this.getField('VMODE_T')) this.getField('VMODE_T').setValue(m);
        if (this.getField('VMODE_V')) this.getField('VMODE_V').setValue(m);
        this.syncingVar_ = false;
        var show = (this.forMode_ === 'range' || this.forMode_ === 'repeat');
        if (this.getInput('VAR_ROW_T')) this.getInput('VAR_ROW_T').setVisible(show && m === 'text');
        if (this.getInput('VAR_ROW_V')) this.getInput('VAR_ROW_V').setVisible(show && m === 'var');
        if (this.rendered) this.render();
    },
    stepDirHandler_: function(dir) {
        var block = this.sourceBlock_;
        if (block.syncingDir_) return;
        block.stepDir_ = dir;
        block.updateStepDir_();
    },
    updateStepDir_: function() {
        var names = ['RSTART', 'END'];
        for (var i = 0; i < names.length; i++) {
            var input = this.getInput(names[i]);
            if (!input || !input.connection) continue;
            var child = input.connection.targetBlock();
            var shadowXml = this._slotShadowXml_(names[i]);
            if (shadowXml) {
                try { input.connection.setShadowDom(Blockly.Xml.textToDom(shadowXml)); } catch(e) {}
            }
            if (child && child.isShadow()) {
                try {
                    input.connection.disconnect();
                    child.dispose(false, false);
                    input.connection.respawnShadow_();
                } catch(e) {}
            } else if (!child && this.workspace) {
                try { input.connection.respawnShadow_(); } catch(e) {}
            }
        }
        if (this.rendered) this.render();
    },
    _slotShadowXml_: function(name) {
        var ns = '<shadow xmlns="https://developers.google.com/blockly/xml"';
        if (name === 'TIMES') return ns + ' type="math_number"><field name="NUM">10</field></shadow>';
        if (name === 'yu') return ns + ' type="ai_kong"></shadow>';
        if (name === 'RSTART') return ns + ' type="math_number"><field name="NUM">' + (this.stepDir_ === '+' ? '0' : '9') + '</field></shadow>';
        if (name === 'END') return ns + ' type="math_number"><field name="NUM">' + (this.stepDir_ === '+' ? '9' : '0') + '</field></shadow>';
        if (name === 'STEP') return ns + ' type="math_number"><field name="NUM">1</field></shadow>';
        if (name === 'jun' || name === 'wei') return ns + ' type="ai_kong"></shadow>';
        return null;
    },
    _detachSlot_: function(name) {
        var input = this.getInput(name);
        if (!input) { this.savedSlots_[name] = null; return; }
        var child = input.connection.targetBlock();
        if (!child) { this.savedSlots_[name] = null; input.setVisible(false); return; }
        try { input.connection.setShadowDom(null); } catch(e) {}
        if (child.isShadow()) {
            this.savedSlots_[name] = null;
            input.connection.disconnect();
            child.dispose(false, false);
        } else {
            // 真实子块暂存 XML，切回形态时恢复
            this.savedSlots_[name] = Blockly.Xml.blockToDom(child, true);
            input.connection.disconnect();
            child.dispose(false, false);
        }
        input.setVisible(false);
    },
    _restoreSlot_: function(name) {
        var input = this.getInput(name);
        if (!input) return;
        if (this.savedSlots_[name] && this.workspace && !input.connection.targetBlock()) {
            try {
                var b = Blockly.Xml.domToBlock(this.savedSlots_[name], this.workspace);
                if (b) input.connection.connect(b.outputConnection);
            } catch(e) {}
            this.savedSlots_[name] = null;
        }
        var shadowXml = this._slotShadowXml_(name);
        if (shadowXml) {
            try { input.connection.setShadowDom(Blockly.Xml.textToDom(shadowXml)); } catch(e) {}
            if (!input.connection.targetBlock() && this.workspace) {
                try { input.connection.respawnShadow_(); } catch(e) {}
            }
        }
        input.setVisible(true);
    }
};
Blockly.Blocks['ai_static_int'] = {
    init: function() {
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE).appendField("✍语句后方注释✌//").appendField(new Blockly.FieldTextInput("注释声明标语✍"), "ZS");
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE).appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 子函数内部静态变量声明 ʚ♡ɞ", "static"], ["ʚ♡ɞ 子函数内部变量声明 ʚ♡ɞ", ""]]), "MSM");
        this.appendDummyInput('JC_ROW').setAlign(Blockly.ALIGN_CENTRE).appendField(new Blockly.FieldDropdown([["ʚ♡ɞ data ʚ♡ɞ", " "], ["ʚ♡ɞ code ʚ♡ɞ", " code "], ["ʚ♡ɞ xdata ʚ♡ɞ", " xdata "]]), "JC").appendField("变量").appendField(new Blockly.FieldVariable("i"), "BL");
        this.appendValueInput("yu").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("赋值为");
        this.shadowCharXml_ = '<shadow xmlns="https://developers.google.com/blockly/xml" type="text_char"></shadow>';
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE).appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 无符号8位整数_0~255 ʚ♡ɞ", "uint8 "], ["ʚ♡ɞ 无符号16位整数_0~65535 ʚ♡ɞ", "uint16 "], ["ʚ♡ɞ 无符号32位整数_0~4294967295 ʚ♡ɞ", "uint32 "], ["ʚ♡ɞ 8位整数_-128~+127 ʚ♡ɞ", "int8 "], ["ʚ♡ɞ 16位整数_-32768~+32767 ʚ♡ɞ", "int16 "], ["ʚ♡ɞ 32位整数_-2147483648~+2147483647 ʚ♡ɞ", "int32 "], ["ʚ♡ɞ 浮点数_±1.175494E-38~±3.402823E+38 ʚ♡ɞ", "float "], ["ʚ♡ɞ 英文/数字/标点‌（占据1个字节）char 字符完美胜任 ʚ♡ɞ", "char "], ["ʚ♡ɞ 比特_0~1 ʚ♡ɞ", "bit "]], function(val) { var b = this.sourceBlock_; b.szChar_ = (val === 'char '); b.updateShape_(); }), "SZ");
        this.updateShape_();
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('char_mode', this.getFieldValue('SZ') === 'char ' ? '1' : '0');
        if (this.charVal_ !== undefined) { c.setAttribute('char_val', this.charVal_); }
        return c;
    },
    domToMutation: function(xmlElement) {
        this.szChar_ = xmlElement.getAttribute('char_mode') === '1';
        var cv = String(xmlElement.getAttribute('char_val') || '').replace(/['"`\s]/g, '');
        if (cv) { this.charVal_ = cv; }
        // 清理旧版残留的 CH 字段：从 XML 树中直接摘除节点，加载不再报
        // “字段不存在”警告，下次保存工程时存档里就不再有 CH 数据
        try {
            var blockXml = xmlElement.parentNode;
            if (blockXml && blockXml.querySelector) {
                var oldCh = blockXml.querySelector('field[name="CH"]');
                if (oldCh && oldCh.parentNode) { oldCh.parentNode.removeChild(oldCh); }
            }
        } catch (e) {}
        this.updateShape_();
    },
    updateShape_: function() {
        var isChar = this.szChar_ === undefined ? (this.getFieldValue('SZ') === 'char ') : this.szChar_;
        this.szChar_ = isChar;
        var input = this.getInput('yu');
        var conn = input && input.connection;
        if (!conn) return;
        var cur = conn.targetBlock();
        var curIsCharShadow = !!(cur && cur.isShadow && cur.isShadow() && cur.type === 'text_char');
        if (isChar) {
            // 判断依据是“影子是不是 text_char”，而不是“有没有影子”：
            // 首次切 char 时把默认影子（math_number 等）也替换成官方字符影子
            if (!curIsCharShadow) {
                if (this.defaultShadowDom_ === undefined) {
                    var d = (typeof conn.getShadowDom === 'function') ? conn.getShadowDom() : null;
                    var tAttr = (d && d.getAttribute) ? d.getAttribute('type') : null;
                    this.defaultShadowDom_ = (tAttr === 'text_char' || !d) ? null : Blockly.Xml.domToText(d);
                }
                try { conn.setShadowDom(Blockly.Xml.textToDom(this.shadowCharXml_)); } catch (e) {}
                try { conn.respawnShadow_(); } catch (e) {}
                var child = conn.targetBlock();
                if (child && child.type === 'text_char') {
                    if (!AiTextCharFieldName_) { AiTextCharFieldName_ = AiFindCharTextField_(child); }
                    // 按探测到的真实字段名写入纯字母字符（引号由官方积木自身/生成器负责，
                    // 避免引号反复叠加出 '' 或 ''' 之类的脏值）
                    if (AiTextCharFieldName_) {
                        var raw = String(this.charVal_ || '').replace(/['"`\s]/g, '');
                        if (!raw) { raw = 'A'; }
                        this.charVal_ = raw;
                        try { child.setFieldValue(raw, AiTextCharFieldName_); } catch (e) {}
                    }
                }
            }
        } else {
            // 当前是 text_char 影子：暂存字符值，并还原切换前的默认影子（math_number 等）
            if (curIsCharShadow) {
                if (!AiTextCharFieldName_) { AiTextCharFieldName_ = AiFindCharTextField_(cur); }
                if (AiTextCharFieldName_) {
                    var raw = String(cur.getFieldValue(AiTextCharFieldName_) || '').replace(/['"`\s]/g, '');
                    if (raw) { this.charVal_ = raw; }
                }
                try { conn.setShadowDom(this.defaultShadowDom_ ? Blockly.Xml.textToDom(this.defaultShadowDom_) : null); } catch (e) {}
                try { conn.respawnShadow_(); } catch (e) {}
            }
        }
    }
};
var AiFuzhiMenuFull_ = [
    ["💾 赋值为 =", " = "],
    ["➕ 加 +", " + "], ["➖ 减 -", " - "], ["✳️ 乘 ×", " * "], ["➗ 除 ÷", " / "], ["🌀 取余 %", " % "],
    ["⚖️ 等于 ==", " == "], ["⚖️ 不等于 !=", " != "],
    ["⚖️ 小于 <", " < "], ["⚖️ 小于等于 <=", " <= "],
    ["⚖️ 大于 >", " > "], ["⚖️ 大于等于 >=", " >= "],
    ["🔀 按位与 &", " & "], ["🔀 按位或 |", " | "], ["🔀 按位异或 ^", " ^ "],
    ["🔀 左移 <<", " << "], ["🔀 右移 >>", " >> "]
];
var AiFuzhiNestedBan_ = { ' == ': 1, ' != ': 1, ' < ': 1, ' <= ': 1, ' > ': 1, ' >= ': 1, ' && ': 1, ' || ': 1 };
var AiFuzhiMenuNested_ = [];
for (var _ai = 0; _ai < AiFuzhiMenuFull_.length; _ai++) {
    var _v = AiFuzhiMenuFull_[_ai][1];
    if (!AiFuzhiNestedBan_[_v]) AiFuzhiMenuNested_.push(AiFuzhiMenuFull_[_ai]);
}
var AiFuzhiMenuAssign_ = [["💾 赋值为 =", " = "]];
var AiFuzhiMenuCmp_ = [
    ["⚖️ 等于 ==", " == "], ["⚖️ 不等于 !=", " != "],
    ["⚖️ 小于 <", " < "], ["⚖️ 小于等于 <=", " <= "],
    ["⚖️ 大于 >", " > "], ["⚖️ 大于等于 >=", " >= "]
];
var AiFuzhiMenuVal_ = [
    ["➕ 加 +", " + "], ["➖ 减 -", " - "], ["✳️ 乘 ×", " * "], ["➗ 除 ÷", " / "], ["🌀 取余 %", " % "],
    ["🔀 按位与 &", " & "], ["🔀 按位或 |", " | "], ["🔀 按位异或 ^", " ^ "],
    ["🔀 左移 <<", " << "], ["🔀 右移 >>", " >> "]
];
var AiFuzhiMenuMap_ = { full: AiFuzhiMenuFull_, nested: AiFuzhiMenuNested_, cond: AiFuzhiMenuVal_, cond1: AiFuzhiMenuCmp_, init: AiFuzhiMenuVal_, init1: AiFuzhiMenuAssign_, val: AiFuzhiMenuVal_ };
Blockly.Blocks['ai_fuzhi'] = {
    init: function() {
        this.savedRhs_ = null;
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✨ 变量")
            .appendField(new Blockly.FieldVariable("i"), "yu");
        this.appendValueInput("jun").setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown(AiFuzhiMenuFull_, function(val) {
                var b = this.sourceBlock_;
                if (b && !b.syncingNest_ && b.savedKindOp_) b.savedKindOp_[b._lastKind_] = undefined;
                if (b) b.updateShape_();
            }), "wei");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(290);
        this.setTooltip('智能赋值块：空值按运算符自动补 0/1、冗余括号自动清理');
        this.setHelpUrl('http://bbs.haohaodada.com');
        var self = this;
        this._fzWsListener_ = function(e) {
            if (!e || !self.workspace || self.workspace.isDisposed) return;
            if (e.element === 'field') return;
            var hit = false;
            if (e.blockId && e.blockId === self.id) hit = true;
            if (!hit && e.ids && e.ids.indexOf(self.id) >= 0) hit = true;
            if (!hit && e.newParentId === self.id) hit = true;
            if (!hit && e.oldParentId === self.id) hit = true;
            if (!hit) return;
            var dragging = function() {
                try {
                    if (typeof Blockly !== 'undefined' && typeof Blockly.dragMode_ !== 'undefined' && Blockly.dragMode_) return true;
                    if (self.workspace && typeof self.workspace.isDragging === 'function' && self.workspace.isDragging()) return true;
                } catch (e1) {}
                return false;
            };
            var go = function() {
                if (dragging()) { setTimeout(go, 60); return; }
                try {
                    if (self.workspace && !self.workspace.isDisposed && typeof self.updateShape_ === 'function') self.updateShape_();
                } catch (err) {}
            };
            if (self.workspace.isFlyout || self.isInFlyout) { go(); } else { setTimeout(go, 30); }
        };
        if (this.workspace && this.workspace.addChangeListener) {
            try { this.workspace.addChangeListener(this._fzWsListener_); } catch(e) {}
        }
        this.updateShape_();
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('fz_op', this.getFieldValue('wei') || ' = ');
        return c;
    },
    domToMutation: function(x) {
        var op = x.getAttribute('fz_op');
        if (op && this.getField('wei')) this.getField('wei').setValue(op);
        this.updateShape_();
    },
    rhsShadowXml_: function() {
        var op = this.getFieldValue('wei') || ' = ';
        var n = '0';
        if (op === ' += ' || op === ' -= ' || op === ' * ' || op === ' / ' || op === ' *= ' || op === ' /= ') n = '1';
        return '<shadow xmlns="https://developers.google.com/blockly/xml" type="math_number"><field name="NUM">' + n + '</field></shadow>';
    },
    nestDepth_: function() {
        var d = 1;
        var p = this.getParent();
        while (p && p.type === 'ai_fuzhi') { d++; p = p.getParent(); }
        return d;
    },
    nestKind_: function() {
        var root = this;
        var p = root.getParent();
        while (p && p.type === 'ai_fuzhi') { root = p; p = p.getParent(); }
        if (p && p.type === 'ai_for_int') {
            var list = p.inputList || [];
            var slot = null;
            for (var i = 0; i < list.length; i++) {
                var input = list[i];
                if (!input || !input.connection) continue;
                if (input.connection.targetBlock() === root) { slot = input.name; break; }
            }
            if (slot) {
                var fm = p.forMode_ || p.getFieldValue('MODE') || 'custom';
                if (fm === 'range' || slot === 'END' || slot === 'TIMES') return 'val';
                var depth = this.nestDepth_();
                if (slot === 'yu' || slot === 'wei') return (depth === 1) ? 'init1' : 'init';
                if (slot === 'jun') return (depth === 1) ? 'cond1' : 'cond';
                return 'val';
            }
            return 'full';
        }
        var pp = this.getParent();
        return (pp && pp.type === 'ai_fuzhi') ? 'nested' : 'full';
    },
    updateShape_: function() {
        if (this._shapeLock_) { this._shapeDirty_ = true; return; }
        this._shapeLock_ = true;
        var weiField = this.getField('wei');
        var op = weiField ? weiField.getValue() : ' = ';
        var kind = this.nestKind_();
        var menu = AiFuzhiMenuMap_[kind] || AiFuzhiMenuFull_;
        if (this._lastKind_ !== kind) {
            this._lastKind_ = kind;
            if (weiField && weiField.menuGenerator_ !== menu) {
                weiField.menuGenerator_ = menu;
                try { if (weiField.forceRerender) weiField.forceRerender(); } catch(e) {}
            }
            if (!this.syncingNest_) {
                this.syncingNest_ = true;
                var allowed = false;
                for (var m = 0; m < menu.length; m++) {
                    if (menu[m][1] === op) { allowed = true; break; }
                }
                if (!allowed) {
                    if (!this.savedKindOp_) this.savedKindOp_ = {};
                    this.savedKindOp_[kind] = op;
                    weiField.setValue(menu[0][1]);
                    op = menu[0][1];
                } else if (this.savedKindOp_ && this.savedKindOp_[kind] !== undefined) {
                    weiField.setValue(this.savedKindOp_[kind]);
                    op = this.savedKindOp_[kind];
                    this.savedKindOp_[kind] = undefined;
                }
                this.syncingNest_ = false;
            }
            try { if (weiField && weiField.forceRerender) weiField.forceRerender(); } catch(e) {}
        } else if (weiField && weiField.menuGenerator_ !== menu) {
            weiField.menuGenerator_ = menu;
            try { if (weiField.forceRerender) weiField.forceRerender(); } catch(e) {}
        }
        var inc = (op === '++' || op === '--' || op === '++p' || op === '--p');
        var inc = (op === '++' || op === '--' || op === '++p' || op === '--p');
        var input = this.getInput('jun');
        if (!input) { this._shapeLock_ = false; return; }
        var conn = input.connection;
        if (inc) {
            try { conn.setShadowDom(null); } catch(e) {}
            var child = conn.targetBlock();
            if (child) {
                if (child.isShadow()) {
                    conn.disconnect();
                    child.dispose(false, false);
                } else {
                    try { this.savedRhs_ = Blockly.Xml.blockToDom(child, true); } catch(e) {}
                    conn.disconnect();
                    child.dispose(false, false);
                }
            }
            input.setVisible(false);
        } else {
            var hasDom = false;
            try {
                hasDom = (typeof conn.getShadowDom === 'function') ? !!conn.getShadowDom() : !!conn.shadowDom_;
            } catch(e) {}
            if (!hasDom) {
                try { conn.setShadowDom(Blockly.Xml.textToDom(this.rhsShadowXml_())); } catch(e) {}
            }
            if (this.savedRhs_ && this.workspace && !conn.targetBlock()) {
                try {
                    var b = Blockly.Xml.domToBlock(this.savedRhs_, this.workspace);
                    if (b) conn.connect(b.outputConnection);
                } catch(e) {}
                this.savedRhs_ = null;
            }
            input.setVisible(true);
        }
        if (this.rendered) {
            try { this.queueRender(); } catch(e) { try { this.render(); } catch(e2) {} }
        }
        this._shapeLock_ = false;
        if (this._shapeDirty_) {
            this._shapeDirty_ = false;
            var _self = this;
            setTimeout(function() { try { _self.updateShape_(); } catch(e) {} }, 50);
        }
    }
};
Blockly.Blocks['ai_kong'] = {
    init: function() {
        this.isExecMode_ = false;
        this._modeRowShown_ = true;
        this._lastParent_ = null;
        this.appendDummyInput('MODE_ROW').setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["跨越空", "cross"], ["执行空", "exec"]], function(mode) {
                var self = this.sourceBlock_;
                self.isExecMode_ = (mode === 'exec');
                self.updateShape_();
            }), "MODE");
        this.appendDummyInput('MAIN').setAlign(Blockly.ALIGN_CENTRE).appendField("㊙");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
        var _self = this;
        setTimeout(function() { try { _self.updateShape_(); } catch(e) {} }, 0);
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('is_exec', String(this.isExecMode_));
        return c;
    },
    domToMutation: function(xmlElement) {
        this.isExecMode_ = xmlElement.getAttribute('is_exec') === 'true';
        this.updateShape_();
    },
    updateShape_: function() {
        var changed = false;
        var parent = this.getParent();
        var isShadow = !!(this.isShadow && this.isShadow());
        // 嵌入父块或作为 shadow 占位时隐藏模式下拉，保持原 ai_kong「㊙」占位外形
        var modeRow = this.getInput('MODE_ROW');
        var shouldShow = !parent && !isShadow;
        if (modeRow && this._modeRowShown_ !== shouldShow) {
            this._modeRowShown_ = shouldShow;
            modeRow.setVisible(shouldShow);
            changed = true;
        }
        // 跨越空：输出型值块；执行空：上下连接的语句块
        if (this.isExecMode_) {
            if (this.outputConnection) { this.setOutput(false); changed = true; }
            if (!this.previousConnection) { this.setPreviousStatement(true, null); changed = true; }
            if (!this.nextConnection) { this.setNextStatement(true, null); changed = true; }
        } else {
            if (!this.outputConnection) { this.setOutput(true, null); changed = true; }
            if (this.previousConnection) { this.setPreviousStatement(false); changed = true; }
            if (this.nextConnection) { this.setNextStatement(false); changed = true; }
        }
        if (this.rendered && changed) this.render();
    },
    onchange: function(event) {
        var mine = false;
        if (event && event.blockId === this.id) mine = true;
        if (!mine && event && event.ids && event.ids.indexOf(this.id) >= 0) mine = true;
        if (!mine) return;
        if (this._refreshPending_) return;
        this._refreshPending_ = true;
        var self = this;
        var refresh = function() {
            self._refreshPending_ = false;
            if (!self.workspace || self.disposed) return;
            if (self.workspace.isDragging && self.workspace.isDragging()) {
                self._refreshPending_ = true;
                setTimeout(refresh, 30);
                return;
            }
            var parent = self.getParent();
            if (parent !== self._lastParent_) {
                self._lastParent_ = parent;
                self.updateShape_();
            }
        };
        setTimeout(refresh, 0);
    }
};
Blockly.Blocks['ai_shuzu_int'] = {
    init: function() {
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE).appendField("✍语句后方注释✌//").appendField(new Blockly.FieldTextInput("注释声明标语✍"), "ZS");
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE).appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 子函数内部静态数组声明 ʚ♡ɞ", "static"], ["ʚ♡ɞ 子函数内部数组声明 ʚ♡ɞ", ""]]), "MSZ");
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE).appendField(new Blockly.FieldDropdown([["ʚ♡ɞ data ʚ♡ɞ", " "], ["ʚ♡ɞ code ʚ♡ɞ", " code "], ["ʚ♡ɞ xdata ʚ♡ɞ", " xdata "]]), "JC").appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 无符号8位整数_0~255 ʚ♡ɞ", "uint8 "], ["ʚ♡ɞ 无符号16位整数_0~65535 ʚ♡ɞ", "uint16 "], ["ʚ♡ɞ 无符号32位整数_0~4294967295 ʚ♡ɞ", "uint32 "], ["ʚ♡ɞ 8位整数_-128~+127 ʚ♡ɞ", "int8 "], ["ʚ♡ɞ 16位整数_-32768~+32767 ʚ♡ɞ", "int16 "], ["ʚ♡ɞ 32位整数_-2147483648~+2147483647 ʚ♡ɞ", "int32 "], ["ʚ♡ɞ 浮点数_±1.175494E-38~±3.402823E+38 ʚ♡ɞ", "float "], ["ʚ♡ɞ 英文/数字/标点‌（占据1个字节）char 字符完美胜任 ʚ♡ɞ", "char "], ["ʚ♡ɞ 比特_0~1 ʚ♡ɞ", "bit "]] , function(val) {
            var b = this.sourceBlock_;
            b.getField('CJ').setValue(AiShuzuGenCJ_(b, val));
        }), "SZ");
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE).appendField("ʚ♡ɞ").appendField(new Blockly.FieldTextInput("mylist_1"), "M").appendField("行数 [").appendField(new Blockly.FieldTextInput("4", function(t) { var b = this.sourceBlock_; if (b.getField('CJ')) b.getField('CJ').setValue(AiShuzuGenCJ_(b, null, t)); return t; }), "S").appendField("] 列数 [").appendField(new Blockly.FieldTextInput("4", function(t) { var b = this.sourceBlock_; if (b.getField('CJ')) b.getField('CJ').setValue(AiShuzuGenCJ_(b, null, null, t)); return t; }), "Z").appendField("] ʚ♡ɞ");
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE).appendField("从｛").appendField(new Blockly.FieldTextInput("{0xff,0xff,0xff,0xff},{0xff,0xff,0xff,0xff},{0xff,0xff,0xff,0xff},{0xff,0xff,0xff,0xff}"), "CJ").appendField("｝创建");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ai_shuzu_sys'] = {
    init: function() {
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍语句后方注释✌//")
            .appendField(new Blockly.FieldTextInput("注释声明标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 子函数内部静态数组声明 ʚ♡ɞ", "static"], ["ʚ♡ɞ 子函数内部数组声明 ʚ♡ɞ", ""]]), "yu");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ data ʚ♡ɞ", " "], ["ʚ♡ɞ code ʚ♡ɞ", " code "], ["ʚ♡ɞ xdata ʚ♡ɞ", " xdata "]]), "JC")
            .appendField(new Blockly.FieldDropdown([["ʚ♡ɞ 无符号8位整数_0~255 ʚ♡ɞ", "uint8 "], ["ʚ♡ɞ 无符号16位整数_0~65535 ʚ♡ɞ", "uint16 "], ["ʚ♡ɞ 无符号32位整数_0~4294967295 ʚ♡ɞ", "uint32 "], ["ʚ♡ɞ 8位整数_-128~+127 ʚ♡ɞ", "int8 "], ["ʚ♡ɞ 16位整数_-32768~+32767 ʚ♡ɞ", "int16 "], ["ʚ♡ɞ 32位整数_-2147483648~+2147483647 ʚ♡ɞ", "int32 "], ["ʚ♡ɞ 浮点数_±1.175494E-38~±3.402823E+38 ʚ♡ɞ", "float "], ["ʚ♡ɞ 英文/数字/标点‌（占据1个字节）char 字符完美胜任 ʚ♡ɞ", "char "], ["ʚ♡ɞ 比特_0~1 ʚ♡ɞ", "bit "]] , function(val) {
            var b = this.sourceBlock_;
            b.getField('CJ').setValue(AiShuzuGenCJ_(b, val));
        }), "SZ");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("ʚ♡ɞ")
            .appendField(new Blockly.FieldTextInput("buf"), "M")
            .appendField("[")
            .appendField(new Blockly.FieldTextInput("6", function(t) { var b = this.sourceBlock_; if (b.getField('CJ')) b.getField('CJ').setValue(AiShuzuGenCJ_(b, null, t)); return t; }), "S")
            .appendField("] ʚ♡ɞ");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("从｛")
            .appendField(new Blockly.FieldTextInput("0xff,0xff,0xff,0xff,0xff,0xff"), "CJ")
            .appendField("｝创建");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['ai_break_int'] = {
    init: function() {
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE).appendField(new Blockly.FieldDropdown([["ʚ♡ɞ continue；开始下一次的循环,结束本次循环 ʚ♡ɞ", "continue"], ["ʚ♡ɞ break；本结构体终止循环,直接跳出循环 ʚ♡ɞ", "break"], ["ʚ♡ɞ return；无值函数到此处结束并退出,有值函数到此处结束并返零退出 ʚ♡ɞ", "return"]]), "yu");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
// ========== 引脚宏定义 ✨ ==========
Blockly.Blocks['ai_pin_define'] = {
    init: function() {
        this.pinMode_ = 'text';
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("#define")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], function(mode) { this.sourceBlock_.pinMode_ = mode; this.sourceBlock_.updateShape_(); }), "MODE");
        this.appendDummyInput('TEXT_ROW').setAlign(Blockly.ALIGN_CENTRE).appendField("📝").appendField(new Blockly.FieldTextInput("NP"), "NAME_TEXT");
        this.appendDummyInput('VAR_ROW').setAlign(Blockly.ALIGN_CENTRE).appendField("🔣").appendField(new Blockly.FieldVariable("IM"), "NAME_VAR");
        this.appendValueInput("PINP").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("引脚为");
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("LED灯"), "zhushii");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
    },
    mutationToDom: function() { var c = document.createElement('mutation'); c.setAttribute('pin_mode', this.pinMode_); return c; },
    domToMutation: function(xmlElement) {
        this.pinMode_ = xmlElement.getAttribute('pin_mode') || 'text';
        this.updateShape_();
        // 老存档缺 pin_mode 时以字段现状为准
        var self = this;
        setTimeout(function() { AiFuncDeferUntilDrop_(self, function() { self.syncPinFromFields_(); }); }, 0);
    },
    // 从 MODE 字段现状反推 pinMode_ 并刷新 📝/🔣 行显隐
    syncPinFromFields_: function() {
        var mf = this.getField('MODE');
        if (!mf || typeof mf.getValue !== 'function') return;
        var val = mf.getValue();
        if (val !== 'text' && val !== 'var') return;
        this.pinMode_ = val;
        this.updateShape_();
    },
    updateShape_: function() {
        if (this.getInput('TEXT_ROW')) this.getInput('TEXT_ROW').setVisible(this.pinMode_ === 'text');
        if (this.getInput('VAR_ROW')) this.getInput('VAR_ROW').setVisible(this.pinMode_ === 'var');
    }
};
// ========== volatile 包装器 ✨ ==========
// 双模式：包装模式(包裹变量声明并加 volatile) / 声明模式(直接生成 volatile 变量声明，原 ai_block_volatile_int 功能)
Blockly.Blocks['ai_volatile_wrap'] = {
    init: function() {
        this.wrapMode_ = 'wrap';
        this.volatileMode_ = 'text';
        this.syncingMode_ = false;
        this.savedXml_ = {};
        this.savedShadowNum_ = {};
        this.defaultBlockXml_ = Blockly.Xml.textToDom(
            '<block xmlns="https://developers.google.com/blockly/xml" type="ai_static_int">' +
            '<field name="ZS">注释声明标语✍</field>' +
            '<field name="MSM">static</field>' +
            '<field name="JC"> </field>' +
            '<field name="BL">i</field>' +
            '<field name="SZ">uint8 </field>' +
            '<value name="yu"><shadow type="math_number"><field name="NUM">0</field></shadow></value>' +
            '</block>');
        this.appendDummyInput('TOP')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("volatile")
            .appendField(new Blockly.FieldDropdown([
                ["包装", "wrap"],
                ["声明", "decl"]
            ], function(val) {
                var self = this.sourceBlock_;
                self.wrapMode_ = val;
                if (!self.syncingFromChild_) self.updateShape_(true);
            }), "WRAP_MODE")
            .appendField("模式");
        this.appendDummyInput('COMMENT_TOP').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("volatile 提醒编译器:这个变量的值可能随时被外部改变，请每次从内存读取，不要被优化掉。");
        // 包装模式（一次性创建，用 setVisible 切换）
        this.appendStatementInput('BLOCK')
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("声明");
        // 声明模式（原 ai_block_volatile_int 功能）
        this.appendDummyInput('DECLROW_ZS')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释声明标语✍"), "ZS");
        this.appendDummyInput('DECLROW_TYPE')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["全局态", "global"], ["函数内静态", "static"], ["函数态", "func"]]), "STORE")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "uint8 "], ["无符号16位整数", "uint16 "], ["无符号32位整数", "uint32 "], ["8位整数", "int8 "], ["16位整数", "int16 "], ["32位整数", "int32 "], ["字符", "char "], ["比特", "bit "], ["浮点数", "float "]]), "TYPE");
        this.appendValueInput('VALUE_IN').setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField("声明✍执行")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE")
            .appendField("📝")
            .appendField(new Blockly.FieldTextInput("i"), "NAME_TEXT")
            .appendField("=");
        this.appendValueInput('VALUE_VAR_IN').setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField("声明✍执行")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE_VAR")
            .appendField("🔣")
            .appendField(new Blockly.FieldVariable("i"), "NAME_VAR")
            .appendField("=");
        this.appendDummyInput('COMMENT_BOTTOM').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("volatile 提醒编译器:这个变量的值可能随时被外部改变，请每次从内存读取，不要被优化掉。");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('volatile 包装器：包装模式将变量声明包裹在 volatile 中；声明模式直接生成 volatile 变量声明。');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('wrap_mode', this.wrapMode_);
        c.setAttribute('volatile_mode', this.volatileMode_);
        return c;
    },
    domToMutation: function(xmlElement) {
        this.wrapMode_ = xmlElement.getAttribute('wrap_mode') || 'wrap';
        this.volatileMode_ = xmlElement.getAttribute('volatile_mode') || 'text';
        this.updateShape_();
        // 老存档缺 wrap_mode/volatile_mode 时以字段现状为准
        var self = this;
        setTimeout(function() { AiFuncDeferUntilDrop_(self, function() { self.syncWrapFromFields_(); }); }, 0);
    },
    // 从 WRAP_MODE/MODE/MODE_VAR 字段现状反推 wrapMode_/volatileMode_ 并刷新形态
    syncWrapFromFields_: function() {
        var wm = this.getField('WRAP_MODE');
        if (wm && typeof wm.getValue === 'function') {
            var wv = wm.getValue();
            if (wv === 'wrap' || wv === 'decl') this.wrapMode_ = wv;
        }
        var mf = this.getField('MODE');
        var mv = this.getField('MODE_VAR');
        var val = '';
        if (mv && typeof mv.getValue === 'function') val = mv.getValue();
        if (!val && mf && typeof mf.getValue === 'function') val = mf.getValue();
        if (val === 'text' || val === 'var') this.volatileMode_ = val;
        this.updateShape_();
    },
    updateShape_: function(ensureDefault) {
        var isDecl = (this.wrapMode_ === 'decl');
        if (!isDecl) {
            this.getInput('DECLROW_ZS').setVisible(false);
            this.getInput('DECLROW_TYPE').setVisible(false);
            this.getInput('COMMENT_TOP').setVisible(true);
            this.getInput('COMMENT_BOTTOM').setVisible(false);
            this.getInput('BLOCK').setVisible(true);
            this._restoreChild_('BLOCK');
            if (ensureDefault) this.ensureBlockShadow_();
        } else {
            this._detachChild_('BLOCK');
            this.getInput('BLOCK').setVisible(false);
            this.getInput('DECLROW_ZS').setVisible(true);
            this.getInput('DECLROW_TYPE').setVisible(true);
            this.getInput('COMMENT_TOP').setVisible(false);
            this.getInput('COMMENT_BOTTOM').setVisible(true);
        }
        this._updateModeRow_(!!ensureDefault);
        if (this.rendered) this.render();
    },
    modeHandler_: function(mode) {
        var block = this.sourceBlock_;
        block.volatileMode_ = mode;
        block._updateModeRow_(true);
    },
    // 声明模式下切换「文本名/变量名」：同步两个 MODE 下拉显示值，并控制文本/变量值输入显隐
    _updateModeRow_: function(ensureShadow) {
        if (this.syncingMode_) return;
        this.syncingMode_ = true;
        var target = this.volatileMode_;
        if (this.getField('MODE')) this.getField('MODE').setValue(target);
        if (this.getField('MODE_VAR')) this.getField('MODE_VAR').setValue(target);
        this.syncingMode_ = false;
        var isDecl = (this.wrapMode_ === 'decl');
        this._setValueRow_('VALUE_IN', isDecl && this.volatileMode_ === 'text', ensureShadow);
        this._setValueRow_('VALUE_VAR_IN', isDecl && this.volatileMode_ === 'var', ensureShadow);
        if (this.rendered) this.render();
    },
    _setValueRow_: function(name, visible, ensureShadow) {
        var input = this.getInput(name);
        if (!input) return;
        var conn = input.connection;
        var saved = this.savedXml_ || (this.savedXml_ = {});
        if (!visible) {
            var child = conn.targetBlock();
            if (child) {
                if (child.isShadow()) {
                    var numField = child.getField('NUM');
                    this.savedShadowNum_[name] = numField ? numField.getText() : '0';
                } else {
                    saved[name] = Blockly.Xml.blockToDom(child, true);
                }
                try {
                    conn.setShadowDom(null);
                    conn.disconnect();
                    child.dispose(false, false);
                } catch(e) {}
            } else {
                saved[name] = null;
            }
        }
        input.setVisible(visible);
        if (visible) {
            var xml = saved[name];
            if (xml && this.workspace && !conn.targetBlock()) {
                try {
                    var b = Blockly.Xml.domToBlock(xml, this.workspace);
                    if (b) conn.connect(b.outputConnection);
                } catch(e) {}
            }
            saved[name] = null;
            var numVal = this.savedShadowNum_[name];
            if (numVal == null || numVal === '') {
                var cur = conn.targetBlock();
                if (cur && cur.isShadow()) {
                    var f = cur.getField('NUM');
                    numVal = f ? f.getText() : '';
                }
            }
            if (numVal == null || numVal === '') numVal = '0';
            this.savedShadowNum_[name] = numVal;
            this._setDefaultShadowDom_(name, numVal);
            if (ensureShadow && !conn.targetBlock() && this.workspace) {
                try { conn.respawnShadow_(); } catch(e) {}
                if (!conn.targetBlock()) {
                    try {
                        var sb = Blockly.Xml.domToBlock(Blockly.Xml.textToDom(
                            '<shadow type="math_number"><field name="NUM">' + String(numVal) + '</field></shadow>'), this.workspace);
                        if (sb) { sb.setShadow(true); conn.connect(sb.outputConnection); }
                    } catch(e2) {}
                }
            }
        }
    },
    _setDefaultShadowDom_: function(name, val) {
        var input = this.getInput(name);
        if (!input) return;
        if (val == null || val === '') val = '0';
        try {
            input.connection.setShadowDom(Blockly.Xml.textToDom(
                '<shadow xmlns="https://developers.google.com/blockly/xml" type="math_number"><field name="NUM">' + String(val) + '</field></shadow>'));
        } catch(e) {}
    },
    onchange: function(event) {
        if (!event || !this.workspace) return;
        if (event.element !== 'field' || event.name !== 'NUM') return;
        var block = this.workspace.getBlockById(event.blockId);
        if (!block || !block.isShadow()) return;
        var name = this._findInputOf_(event.blockId);
        if (!name) return;
        var val = block.getFieldValue('NUM');
        if (val == null || val === '') val = '0';
        this.savedShadowNum_[name] = val;
        this._setDefaultShadowDom_(name, val);
    },
    _findInputOf_: function(blockId) {
        var names = ['VALUE_IN', 'VALUE_VAR_IN'];
        for (var i = 0; i < names.length; i++) {
            var input = this.getInput(names[i]);
            if (input) {
                var t = input.connection.targetBlock();
                if (t && t.id === blockId) return names[i];
            }
        }
        return null;
    },
    _detachChild_: function(name) {
        var input = this.getInput(name);
        if (!input) { this.savedXml_[name] = null; return; }
        var child = input.connection.targetBlock();
        if (!child) { this.savedXml_[name] = null; return; }
        if (child.isShadow()) {
            this.savedXml_[name] = null;
            try {
                input.connection.setShadowDom(null);
                input.connection.disconnect();
                child.dispose(false, false);
            } catch(e) {}
            return;
        }
        this.savedXml_[name] = Blockly.Xml.blockToDom(child, true);
        input.connection.disconnect();
        child.dispose(false, false);
    },
    _restoreChild_: function(name) {
        var input = this.getInput(name);
        var xml = this.savedXml_[name];
        if (!input || !xml || !this.workspace) return;
        var target = input.connection.targetBlock();
        if (target && !target.isShadow()) return;
        try {
            var b = Blockly.Xml.domToBlock(xml, this.workspace);
            if (b) {
                input.connection.connect(b.previousConnection);
                if (b.updateShape_) b.updateShape_();
            }
            this.savedXml_[name] = null;
        } catch(e) {}
    },
    ensureBlockShadow_: function() {
        var input = this.getInput('BLOCK');
        if (!input) return;
        if (input.connection.targetBlock()) return;
        var ws = this.workspace;
        if (!ws || !this.defaultBlockXml_) return;
        try {
            var newBlock = Blockly.Xml.domToBlock(this.defaultBlockXml_, ws);
            if (newBlock) input.connection.connect(newBlock.previousConnection);
        } catch(e) {}
    }
};
// ========== extern 包装器 ✨ ==========
// 双模式：声明模式(包装变量声明) / 函数模式(生成 extern 函数声明)
// 切换时暂存子块，切回时恢复，积木不丢失
Blockly.Blocks['ai_extern_wrap'] = {
    init: function() {
        this.wrapFunc_ = false;
        this.savedXml_ = {};
        this.savedRetType_ = 'uint8 ';
        this.defaultCallXml_ = Blockly.Xml.textToDom(
            '<block xmlns="https://developers.google.com/blockly/xml" type="ai_call_func">' +
            '<mutation is_ret="true"></mutation>' +
            '<field name="str">注释函数语义✍</field>' +
            '<field name="MODE">ret</field>' +
            '<value name="hsname"><shadow type="ai_get_name"><field name="NAME">LED</field></shadow></value>' +
            '<value name="hsdef"><shadow type="ai_kong"></shadow></value>' +
            '</block>');
        // 声明模式默认 ai_static_int 子块（与关键字项第二个积木一致）
        this.defaultBlockXml_ = Blockly.Xml.textToDom(
            '<block xmlns="https://developers.google.com/blockly/xml" type="ai_static_int">' +
            '<field name="ZS">注释声明标语✍</field>' +
            '<field name="MSM">static</field>' +
            '<field name="JC"> </field>' +
            '<field name="BL">i</field>' +
            '<field name="SZ">uint8 </field>' +
            '<value name="yu"><shadow type="math_number"><field name="NUM">0</field></shadow></value>' +
            '</block>');
        this.appendDummyInput('TOP')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("extern")
            .appendField(new Blockly.FieldDropdown([
                ["声明", "声明"],
                ["函数", "函数"]
            ], function(val) {
                var self = this.sourceBlock_;
                self.wrapFunc_ = (val === '函数');
                if (!self.syncingFromChild_) self.updateShape_(true);
            }), "WRAP_FUNC")
            .appendField("模式");
        this.appendDummyInput('COMMENT').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("extern 用于声明:一个变量或函数是在其他文件中定义的，实现跨文件共享使用。");
        // 声明模式用（一次性创建，用 setVisible 切换）
        this.appendStatementInput('BLOCK')
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("声明");
        // 函数模式用（一次性创建，用 setVisible 切换）
        this.appendValueInput('CALL')
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("返回类型")
            .appendField(new Blockly.FieldDropdown([
                ["无符号8位整数", "uint8 "], ["无符号16位整数", "uint16 "], ["无符号32位整数", "uint32 "],
                ["8位整数", "int8 "], ["16位整数", "int16 "], ["32位整数", "int32 "],
                ["字符", "char "], ["比特", "bit "], ["浮点数", "float "]
            ]), "RETTYPE")
            .appendField("函数调用");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('extern 包装器：声明模式包装变量声明；函数模式生成 extern 函数声明。');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('wrap_func', this.wrapFunc_ ? 'true' : 'false');
        return c;
    },
    domToMutation: function(xmlElement) {
        this.wrapFunc_ = xmlElement.getAttribute('wrap_func') == 'true';
        this.updateShape_();
    },
    // 只切换显隐（不删输入）：输入顺序固定，切换后布局与静态积木一致，无跳动/残影
    updateShape_: function(ensureDefault) {
        var isFunc = this.wrapFunc_;
        if (this.getField('RETTYPE')) {
            this.savedRetType_ = this.getFieldValue('RETTYPE');
        }
        if (!isFunc) {
            this._detachChild_('CALL');
            this.getInput('CALL').setVisible(false);
            this.getInput('BLOCK').setVisible(true);
            this._restoreChild_('BLOCK');
            if (ensureDefault) this.ensureBlockShadow_();
        } else {
            this._detachChild_('BLOCK');
            this.getInput('BLOCK').setVisible(false);
            this.setFieldValue(this.savedRetType_ || 'uint8 ', 'RETTYPE');
            this.getInput('CALL').setVisible(true);
            this._restoreChild_('CALL');
            if (ensureDefault) this.ensureCallShadow_();
        }
    },
    _detachChild_: function(name) {
        var input = this.getInput(name);
        if (!input) { this.savedXml_[name] = null; return; }
        var child = input.connection.targetBlock();
        if (!child) { this.savedXml_[name] = null; return; }
        if (child.isShadow()) {
            // shadow 占位块：清理残留，避免隐藏输入下挂着 shadow 块导致移动异常
            this.savedXml_[name] = null;
            try {
                input.connection.setShadowDom(null);
                input.connection.disconnect();
                child.dispose(false, false);
            } catch(e) {}
            return;
        }
        this.savedXml_[name] = Blockly.Xml.blockToDom(child, true);
        input.connection.disconnect();
        child.dispose(false, false);
    },
    _restoreChild_: function(name) {
        var input = this.getInput(name);
        var xml = this.savedXml_[name];
        if (!input || !xml || !this.workspace) return;
        var target = input.connection.targetBlock();
        if (target && !target.isShadow()) return;
        try {
            var b = Blockly.Xml.domToBlock(xml, this.workspace);
            if (b) {
                if (name === 'BLOCK') input.connection.connect(b.previousConnection);
                else input.connection.connect(b.outputConnection);
                // 连接后重算子块形态：无返回值调用位于 extern_wrap 内时平底
                if (b.updateShape_) b.updateShape_();
            }
            this.savedXml_[name] = null;
        } catch(e) {}
    },
    // 设置 CALL 值输入的标准占位 shadowDom（ai_kong），随连接自动显隐
    _setCallPlaceholder_: function() {
        var input = this.getInput('CALL');
        if (!input) return;
        try {
            input.connection.setShadowDom(Blockly.Xml.textToDom(
                '<shadow xmlns="https://developers.google.com/blockly/xml" type="ai_kong"></shadow>'));
        } catch(e) {}
    },
    // 函数模式 CALL 值输入为空时，补默认 ai_call_func(有返回值调用) 真实块，占位由 shadowDom 机制负责
    ensureCallShadow_: function() {
        var input = this.getInput('CALL');
        if (!input) return;
        var ws = this.workspace;
        if (!ws || !this.defaultCallXml_) return;
        this._setCallPlaceholder_();
        var target = input.connection.targetBlock();
        if (target && !target.isShadow()) return;
        try {
            var callBlock = Blockly.Xml.domToBlock(this.defaultCallXml_, ws);
            if (callBlock) input.connection.connect(callBlock.outputConnection);
        } catch(e) { /* 忽略创建失败 */ }
    },
    // 声明模式 BLOCK 语句输入为空时，补默认 ai_static_int 子块
    ensureBlockShadow_: function() {
        var input = this.getInput('BLOCK');
        if (!input) return;
        if (input.connection.targetBlock()) return;
        var ws = this.workspace;
        if (!ws || !this.defaultBlockXml_) return;
        try {
            var newBlock = Blockly.Xml.domToBlock(this.defaultBlockXml_, ws);
            if (newBlock) input.connection.connect(newBlock.previousConnection);
        } catch(e) { /* 忽略子块创建失败 */ }
    }
};
// ========== 调用函数 ✨ ==========
Blockly.Blocks['ai_call_func'] = {
    init: function() {
        this.isRetMode_ = false;
        this._lastParent_ = null;
        this._modeRowShown_ = true;
        this.appendDummyInput('MODE_ROW').setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["无返回值调用", "void"], ["有返回值调用", "ret"]], function(mode) {
                var self = this.sourceBlock_;
                var isRet = (mode === 'ret');
                self.isRetMode_ = isRet;
                var parent = self.getParent();
                if (parent && parent.type === 'ai_extern_wrap') {
                    self.syncWithParent_(parent, isRet);
                } else {
                    self.updateShape_();
                }
            }), "MODE");
        this.appendValueInput("hsname").setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField("函数名");
        this.appendValueInput("hsdef").setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField("参数");
        this.appendDummyInput('STR_ROW').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释函数语义✍"), "str");
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.updateShape_();
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('is_ret', String(this.isRetMode_));
        return c;
    },
    domToMutation: function(xmlElement) {
        this.isRetMode_ = xmlElement.getAttribute('is_ret') === 'true';
        this.updateShape_();
    },
    updateShape_: function() {
        var changed = false;
        var parent = this.getParent();
        var inWrap = !!(parent && parent.type === 'ai_extern_wrap');
        // 嵌入其它积木（ai_extern_wrap 除外）时隐藏模式下拉，单独使用或位于 ai_extern_wrap 内时显示
        var modeRow = this.getInput('MODE_ROW');
        if (modeRow && this._modeRowShown_ !== (!parent || inWrap)) {
            this._modeRowShown_ = !parent || inWrap;
            modeRow.setVisible(this._modeRowShown_);
            changed = true;
        }
        // 连接状态“变了才调”：避免重复 setter 触发多余 render，防止拖拽过程中积木错位
        if (this.isRetMode_) {
            if (!this.outputConnection) { this.setOutput(true, null); changed = true; }
            if (this.previousConnection) { this.setPreviousStatement(false); changed = true; }
            if (this.nextConnection) { this.setNextStatement(false); changed = true; }
        } else {
            if (this.outputConnection) { this.setOutput(false); changed = true; }
            if (!this.previousConnection) { this.setPreviousStatement(true, null); changed = true; }
            // 无返回值调用：位于 ai_extern_wrap 内时只留上连接（平底），单独使用时上下连接都有
            if (!!this.nextConnection !== !inWrap) { this.setNextStatement(!inWrap, null); changed = true; }
        }
        // 只在确有变化时重绘，进一步消除无谓渲染
        if (this.rendered && changed) this.render();
    },
    // 被拖入/拖出其它积木时，自动刷新形态与模式下拉显隐（ai_extern_wrap 内保持显示）
    onchange: function(event) {
        // 只响应与本积木自身相关的事件，避免其它积木操作引发无谓刷新
        var mine = false;
        if (event && event.blockId === this.id) mine = true;
        if (!mine && event && event.ids && event.ids.indexOf(this.id) >= 0) mine = true;
        if (!mine) return;
        // 工具箱（flyout）内的积木同步刷新形态：避免延迟渲染与飞入/重排动画叠加产生残影
        if (this.workspace && (this.workspace.isFlyout || this.isInFlyout)) {
            var fp = this.getParent();
            if (fp !== this._lastParent_) {
                this._lastParent_ = fp;
                this.updateShape_();
            }
            return;
        }
        var self = this;
        var tries = 0;
        var refresh = function() {
            if (!self.workspace || self.disposed) { self._refreshPending_ = false; return; }
            // 拖拽尚在进行时延后重试，避免在拖拽手势内 render 造成错位
            if (self.workspace.isDragging && self.workspace.isDragging()) {
                if (tries < 100) {
                    tries++;
                    setTimeout(refresh, 30);
                } else {
                    // 长时间拖拽不再中途强刷，等待下一次自身事件再刷新
                    self._refreshPending_ = false;
                }
                return;
            }
            self._refreshPending_ = false;
            var parent = self.getParent();
            if (parent !== self._lastParent_) {
                self._lastParent_ = parent;
                self.updateShape_();
            }
        };
        if (this._refreshPending_) return;
        this._refreshPending_ = true;
        setTimeout(refresh, 0);
    },
    // 与 ai_extern_wrap 父块联动：根据自身 mode 同步父块形态并保持连接
    syncWithParent_: function(parent, isRet) {
        // 1. 断开与父块的连接（CALL 用 output，BLOCK 用 previous）
        if (this.outputConnection && this.outputConnection.isConnected()) {
            this.outputConnection.disconnect();
        } else if (this.previousConnection && this.previousConnection.isConnected()) {
            this.previousConnection.disconnect();
        }
        // 2. 同步父块字段与内部状态（syncingFromChild_ 抑制 handler 的 updateShape_，避免补默认块）
        parent.syncingFromChild_ = true;
        parent.setFieldValue(isRet ? '函数' : '声明', 'WRAP_FUNC');
        parent.syncingFromChild_ = false;
        parent.wrapFunc_ = isRet;
        parent.updateShape_(false);
        // 3. 更新自身形态
        this.updateShape_();
        // 4. 清空目标输入残留的非 shadow 子块后，重新连接自身
        if (isRet) {
            var callInput = parent.getInput('CALL');
            if (callInput && this.outputConnection) {
                parent._setCallPlaceholder_();
                var t = callInput.connection.targetBlock();
                if (t && !t.isShadow() && t !== this) {
                    callInput.connection.disconnect();
                    t.dispose(false, false);
                }
                callInput.connection.connect(this.outputConnection);
            }
        } else {
            var blockInput = parent.getInput('BLOCK');
            if (blockInput && this.previousConnection) {
                var tb = blockInput.connection.targetBlock();
                if (tb && !tb.isShadow() && tb !== this) {
                    blockInput.connection.disconnect();
                    tb.dispose(false, false);
                }
                blockInput.connection.connect(this.previousConnection);
                // 连接后重算形态：无返回值调用位于 extern_wrap 内时平底
                this.updateShape_();
            }
        }
    }
};
// ========== 赋值调用 ✨ ==========
Blockly.Blocks['ai_assign_call'] = {
    init: function() {
        this.assignForm_ = 'assign';
        this.assignMode_ = 'text';
        this.declMode_ = 'text';
        this.syncingMode_ = false;
        this.syncingDecl_ = false;
        this._lastParent_ = null;
        this.savedCallXml_ = null;
        this.appendDummyInput('FORM_ROW')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldDropdown([["赋值", "assign"], ["参数", "decl"], ["类型", "type"]], function(form) {
                var self = this.sourceBlock_;
                self.assignForm_ = form;
                self.updateShape_(true);
            }), "FORM");
        this.appendDummyInput('TEXTROW')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("📦")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE")
            .appendField("📝")
            .appendField(new Blockly.FieldTextInput("val"), "NAME_TEXT");
        this.appendDummyInput('VARROW')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("📦")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE_VAR")
            .appendField("🔣")
            .appendField(new Blockly.FieldVariable("val"), "NAME_VAR");
        this.appendValueInput("CALL")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("赋值为");
        this.appendDummyInput('DECL_TYPE').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("🏷️")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "uint8 "], ["无符号16位整数", "uint16 "], ["无符号32位整数", "uint32 "], ["8位整数", "int8 "], ["16位整数", "int16 "], ["32位整数", "int32 "], ["字符", "char "], ["比特", "bit "], ["浮点数", "float "]]), "DTYPE");
        this.appendDummyInput('DECL_TEXT').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("📦")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.declModeHandler_), "DMODE")
            .appendField("📝")
            .appendField(new Blockly.FieldTextInput("val"), "DNAME_TEXT");
        this.appendDummyInput('DECL_VAR').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("📦")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.declModeHandler_), "DMODE_VAR")
            .appendField("🔣")
            .appendField(new Blockly.FieldVariable("val"), "DNAME_VAR");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('将 ai_call_func 返回值赋给变量，自动在;后附加备注说明');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
    },
    modeHandler_: function(mode) {
        var block = this.sourceBlock_;
        block.assignMode_ = mode;
        block.updateShape_();
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('assign_mode', this.assignMode_);
        c.setAttribute('assign_form', this.assignForm_);
        c.setAttribute('decl_mode', this.declMode_);
        return c;
    },
    domToMutation: function(xmlElement) {
        this.assignMode_ = xmlElement.getAttribute('assign_mode') || 'text';
        this.assignForm_ = xmlElement.getAttribute('assign_form') || 'assign';
        this.declMode_ = xmlElement.getAttribute('decl_mode') || 'text';
        this.updateShape_();
    },
    declModeHandler_: function(mode) {
        var block = this.sourceBlock_;
        block.declMode_ = mode;
        block._syncDeclMode_();
    },
    _syncDeclMode_: function(skipRender) {
        if (this.syncingDecl_) return;
        this.syncingDecl_ = true;
        var target = this.declMode_ || 'text';
        if (this.getField('DMODE')) this.getField('DMODE').setValue(target);
        if (this.getField('DMODE_VAR')) this.getField('DMODE_VAR').setValue(target);
        this.syncingDecl_ = false;
        var isDecl = this.assignForm_ === 'decl';
        if (this.getInput('DECL_TEXT')) this.getInput('DECL_TEXT').setVisible(isDecl && target === 'text');
        if (this.getInput('DECL_VAR')) this.getInput('DECL_VAR').setVisible(isDecl && target === 'var');
        if (this.rendered && !skipRender) this.render();
    },
    updateShape_: function(ensureShadow) {
        if (this.syncingMode_) return;
        this.syncingMode_ = true;
        var target = this.assignMode_;
        if (this.getField('MODE')) this.getField('MODE').setValue(target);
        if (this.getField('MODE_VAR')) this.getField('MODE_VAR').setValue(target);
        this.syncingMode_ = false;
        var isDecl = this.assignForm_ === 'decl';
        var isType = this.assignForm_ === 'type';
        this.getInput('TEXTROW').setVisible(!isDecl && !isType && this.assignMode_ === 'text');
        this.getInput('VARROW').setVisible(!isDecl && !isType && this.assignMode_ === 'var');
        this._setCallRow_(!isDecl && !isType, ensureShadow);
        this.getInput('DECL_TYPE').setVisible(isDecl || isType);
        // 由本方法末尾统一 render，避免两次重绘
        this._syncDeclMode_(true);
        // 连接状态“变了才调”：避免重复 setter 触发多余 render，防止拖拽过程中积木错位
        if (isDecl || isType) {
            if (!this.outputConnection) this.setOutput(true, null);
            if (this.previousConnection) this.setPreviousStatement(false);
            if (this.nextConnection) this.setNextStatement(false);
        } else {
            if (this.outputConnection) this.setOutput(false);
            if (!this.previousConnection) this.setPreviousStatement(true, null);
            if (!this.nextConnection) this.setNextStatement(true, null);
        }
        this._updateFormRow_();
        if (this.rendered) this.render();
    },
    _setCallRow_: function(visible, ensureShadow) {
        var input = this.getInput('CALL');
        if (!input) return;
        var conn = input.connection;
        if (!visible) {
            try {
                conn.setShadowDom(null);
                var child = conn.targetBlock();
                if (child) {
                    conn.disconnect();
                    if (child.isShadow()) {
                        child.dispose(false, false);
                    } else {
                        // 真实子块：暂存 XML，切回时恢复
                        this.savedCallXml_ = Blockly.Xml.blockToDom(child, true);
                        child.dispose(false, false);
                    }
                }
            } catch(e) {}
            input.setVisible(false);
        } else {
            input.setVisible(true);
            // 优先恢复上次暂存的真实子块
            if (this.savedCallXml_ && this.workspace) {
                try {
                    var old = conn.targetBlock();
                    if (old && old.isShadow()) {
                        conn.disconnect();
                        old.dispose(false, false);
                    }
                    if (!conn.targetBlock()) {
                        var b = Blockly.Xml.domToBlock(this.savedCallXml_, this.workspace);
                        if (b && b.outputConnection) conn.connect(b.outputConnection);
                    }
                } catch(e) {}
                this.savedCallXml_ = null;
            }
            if (ensureShadow) {
                try {
                    conn.setShadowDom(Blockly.Xml.textToDom('<shadow xmlns="https://developers.google.com/blockly/xml" type="ai_kong"></shadow>'));
                } catch(e) {}
                if (!conn.targetBlock() && this.workspace) {
                    try { conn.respawnShadow_(); } catch(e) {}
                }
            }
        }
    },
    _updateFormRow_: function() {
        var input = this.getInput('FORM_ROW');
        if (!input) return;
        input.setVisible(!this.getParent());
    },
    onchange: function(event) {
        // 只响应与本积木自身相关的事件，避免其它积木操作引发无谓刷新
        var mine = false;
        if (event && event.blockId === this.id) mine = true;
        if (!mine && event && event.ids && event.ids.indexOf(this.id) >= 0) mine = true;
        if (!mine) return;
        // 工具箱（flyout）内的积木同步刷新形态：避免延迟渲染与飞入/重排动画叠加产生残影
        if (this.workspace && (this.workspace.isFlyout || this.isInFlyout)) {
            var fp = this.getParent();
            if (fp !== this._lastParent_) {
                this._lastParent_ = fp;
                this.updateShape_();
            }
            return;
        }
        var self = this;
        var tries = 0;
        var refresh = function() {
            if (!self.workspace || self.disposed) { self._refreshPending_ = false; return; }
            // 拖拽尚在进行时延后重试，避免在拖拽手势内 render 造成错位
            if (self.workspace.isDragging && self.workspace.isDragging()) {
                if (tries < 100) {
                    tries++;
                    setTimeout(refresh, 30);
                } else {
                    // 长时间拖拽不再中途强刷，等待下一次自身事件再刷新
                    self._refreshPending_ = false;
                }
                return;
            }
            self._refreshPending_ = false;
            var parent = self.getParent();
            if (parent !== self._lastParent_) {
                self._lastParent_ = parent;
                self.updateShape_();
            }
        };
        if (this._refreshPending_) return;
        this._refreshPending_ = true;
        setTimeout(refresh, 0);
    }
};
// ========== 三目运算（条件 ? 真值 : 假值）✨ 小白友好版 ==========
// 相当于：如果条件成立，就返回A，否则返回B
// C/C++ 语法： 条件 ? 值A : 值B
// ============================================================
Blockly.Blocks['ai_ternary'] = {
    init: function() {
        this.appendValueInput("COND")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("❓如果");
        this.appendValueInput("TRUE_VAL")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("(?)")
            .appendField("✅就取");
        this.appendValueInput("FALSE_VAL")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("(:)")
            .appendField("❌则取");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(290);
        this.setTooltip('条件判断二选一：条件成立取A，否则取B');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
// ========== 获取任意名称（输出）✨ ==========
Blockly.Blocks['ai_get_name'] = {
    init: function() {
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE).appendField(new Blockly.FieldTextInput("名称"), "NAME");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
// ========== 🔔 刷新心跳（GSTAMP）==========
// 天问代码区实测刷新铁律（见《修改 ai_switch_name 参数定义格式》会话记录）：
// 只在字段值发生“净变化”（最终值≠原值）并保持几十毫秒窗口时才刷新；
// 假事件、同步切回去都不触发。因此这里用隐藏字段每轮递增（永久净变化）来推动刷新，
// 字段不显示、不进生成、不入存档。任意工作区事件防抖后 push 一次。
// 某些环境下平台代码区只被“真实字段修改事件”推动刷新（此前改名写回是唯一推力）。
// 这里给 ai_func_def 挂一个隐藏心跳字段：工作区（主画布）任何改动后防抖 bump 一次，
// 用同款真实字段事件推平台重生成并重绘代码区；心跳事件自身不回灌，不会成环。
var AiFuncStampWs_ = null;
var AiFuncStampTim_ = null;
var AiFuncStampN_ = 0;
var AiFuncStampDragT_ = null;
var AiFuncStampIsDragging_ = function(ws) {
    try {
        if (typeof Blockly !== 'undefined' && typeof Blockly.dragMode_ !== 'undefined' && Blockly.dragMode_) return true;
        if (ws && typeof ws.isDragging === 'function' && ws.isDragging()) return true;
    } catch(eG) {}
    return false;
};
var AiFuncStampBump_ = function(ws) {
    // 拖拽手势内不写字段：改字段会触发重渲染，导致拖动中的积木与子块分离/残影
    if (AiFuncStampIsDragging_(ws)) return 0;
    AiFuncStampN_++;
    var hit = 0;
    var blist = [];
    try { blist = ws && ws.getAllBlocks ? ws.getAllBlocks(false) : []; } catch(e) {}
    for (var i = 0; i < blist.length; i++) {
        var b = blist[i];
        if (!b || b.type !== 'ai_func_def' || b.disposed) continue;
        var f = b.getField('GSTAMP');
        if (f && f.setValue) { try { f.setValue(String(AiFuncStampN_)); hit++; } catch(e2) {} }
    }
    return hit;
};
var AiFuncStampAttach_ = function(ws) {
    if (!ws || AiFuncStampWs_ === ws || !ws.addChangeListener) return;
    AiFuncStampWs_ = ws;
    var aiArm_ = function() {
        if (AiFuncStampTim_) return;
        AiFuncStampTim_ = setTimeout(function() {
            AiFuncStampTim_ = null;
            try { AiFuncStampBump_(ws); } catch(e3) {}
        }, 60);
    };
    var aiDragTail_ = function(tries) {
        // 拖拽结束后补一次心跳：拖拽中跳过的刷新在松手后照常发出
        if (AiFuncStampIsDragging_(ws) && tries < 40) {
            AiFuncStampDragT_ = setTimeout(function() { aiDragTail_(tries + 1); }, 150);
            return;
        }
        aiArm_();
    };
    var onChg = function(e) {
        if (!e) return;
        if (e.element === 'field' && e.name === 'GSTAMP') return;  // 自家心跳不回灌
        if ((e.type || '') === 'ui') return;                        // 选中/高亮噪声不触发
        if (AiFuncStampIsDragging_(ws)) {                           // 拖拽手势内只挂一个拖尾检查
            if (!AiFuncStampDragT_) AiFuncStampDragT_ = setTimeout(function() { AiFuncStampDragT_ = null; aiDragTail_(0); }, 150);
            return;
        }
        aiArm_();
    };
    try { ws.addChangeListener(onChg); } catch(e) {}
    // 登录/云加载后立即心跳（双脉冲覆盖慢加载），把最初空白的代码区顶出来
    setTimeout(function() { try { AiFuncStampBump_(ws); } catch(e4) {} }, 80);
    setTimeout(function() { try { AiFuncStampBump_(ws); } catch(e5) {} }, 400);
};
// ========== 定义函数 ✨ ==========
Blockly.Blocks['ai_func_def'] = {
    init: function() {
        this.isRetMode_ = false;
        this.savedXml_ = {};
        this.linkForm_ = 'down';
        var aiLkSelf_ = this;
        var aiLkField_ = new Blockly.FieldDropdown([["下连接", "down"], ["上下互连接", "both"], ["上连接", "up"]], function(form) {
            var aiBb_ = this.sourceBlock_ || aiLkSelf_;
            var aiV_ = (form === 'none') ? 'both' : form;
            if (aiV_ !== 'both' && aiV_ !== 'up' && aiV_ !== 'down') return;
            aiBb_.linkForm_ = aiV_;
            if (aiBb_.applyLinkForm_) aiBb_.applyLinkForm_();
        });
        // 程序赋值（粘贴/加载/domToMutation）不走下拉回调：重写 setValue，值一落地就同步
        // linkForm_ 并应用连接形态——在子块接线之前完成，保证链式复制粘贴不断链、接口与显示一致
        var aiLkSetV_ = aiLkField_.setValue;
        aiLkField_.setValue = function(vNew) {
            var aiRv_ = aiLkSetV_.call(this, vNew);
            try {
                var aiBb2_ = this.sourceBlock_ || aiLkSelf_;
                var aiNv_ = (typeof this.getValue === 'function' && this.getValue()) || vNew;
                if (aiNv_ === 'none') { aiNv_ = 'both'; try { aiLkSetV_.call(this, 'both'); } catch(eS) {} }
                if (aiNv_ === 'both' || aiNv_ === 'up' || aiNv_ === 'down') {
                    if (aiBb2_.linkForm_ !== aiNv_) aiBb2_.linkForm_ = aiNv_;
                    if (aiBb2_.applyLinkForm_) aiBb2_.applyLinkForm_();
                }
            } catch(eL) {}
            return aiRv_;
        };
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE)
            .appendField(aiLkField_, "LINK")
            .appendField(new Blockly.FieldDropdown([["定义void函数", "void"], ["定义有返回值函数", "ret"]], function(mode) { this.sourceBlock_.isRetMode_ = (mode === 'ret'); this.sourceBlock_.updateShape_(); }), "MODE")
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释函数语义✍"), "str");
        this.appendValueInput("hstype").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("返回类型");
        this.appendValueInput("hsname").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("函数名");
        this.appendValueInput("hsdef").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("参数");
        this.appendStatementInput("hsrun").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("执行");
        this.setInputsInline(false);
        this.setColour(290);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
        // 默认形态为“下连接”（与工具箱倒数第二位 void 定义一致），带 LINK 字段的工程随后会覆盖
        this.setFieldValue('down', 'LINK');
        // 🔔 刷新心跳：隐藏输入+隐藏字段，任何改动后由全局监听推送平台刷新代码区
        this.appendDummyInput('gstamp_h').setAlign(Blockly.ALIGN_LEFT)
            .appendField(new Blockly.FieldTextInput('0'), 'GSTAMP');
        try { if (this.getInput('gstamp_h')) this.getInput('gstamp_h').setVisible(false); } catch(e) {}
        try { if (this.workspace && !this.workspace.isFlyout) AiFuncStampAttach_(this.workspace); } catch(e) {}
        this.updateShape_init_();
    },
    mutationToDom: function() { var c = document.createElement('mutation'); c.setAttribute('is_ret', String(this.isRetMode_)); return c; },
    domToMutation: function(xmlElement) {
        this.isRetMode_ = xmlElement.getAttribute('is_ret') === 'true';
        // 老工程没有 LINK 字段时按模式补默认形态：有返回值→上连接；void→下连接。
        // 带 LINK 字段的工程随后应用字段值时会经 LINK 字段的 setValue 包装同步 linkForm_。
        this.linkForm_ = this.isRetMode_ ? 'up' : 'down';
        this.setFieldValue(this.linkForm_, 'LINK');
        this.updateShape_init_();
    },
    updateShape_init_: function() {
        this.setOutput(false);
        this.applyLinkForm_();
        if (this.getInput('hstype')) this.getInput('hstype').setVisible(this.isRetMode_);
    },
    updateShape_: function() {
        var workspace = this.workspace;
        var allNames = ['hstype', 'hsname', 'hsdef', 'hsrun'];
        for (var i = 0; i < allNames.length; i++) {
            var nm = allNames[i];
            if (this.getInput(nm)) {
                var child = this.getInputTargetBlock(nm);
                if (child) {
                    var conn = (nm === 'hsrun') ? child.previousConnection : child.outputConnection;
                    if (conn && conn.isConnected()) conn.disconnect();
                    // 真实子块暂存恢复；shadow 不保存，由重建后的 shadowDom 自动重生
                    this.savedXml_[nm] = child.isShadow() ? null : Blockly.Xml.blockToDom(child, true);
                    child.dispose(false, false);
                } else {
                    this.savedXml_[nm] = null;
                }
                this.removeInput(nm);
            }
        }
        if (this.isRetMode_) this.appendValueInput("hstype").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("返回类型");
        this.appendValueInput("hsname").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("函数名");
        this.appendValueInput("hsdef").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("参数");
        this.appendStatementInput("hsrun").setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("执行");
        for (var i = 0; i < allNames.length; i++) {
            var nm = allNames[i];
            if (this.savedXml_[nm] && this.getInput(nm)) {
                var newBlock = Blockly.Xml.domToBlock(this.savedXml_[nm], workspace);
                if (nm === 'hsrun') this.getInput(nm).connection.connect(newBlock.previousConnection);
                else this.getInput(nm).connection.connect(newBlock.outputConnection);
            }
        }
        // 重建各输入的标准 shadowDom：切换形态后抽走实心块，影子仍会自动重生
        this._resetShadow_(['hstype', 'hsname', 'hsdef']);
        this.setOutput(false);
        this.applyLinkForm_();
    },
    // 上/下连接形态切换：none=无上下链接；up=仅上连接；down=仅下连接；both=上下连接并存。
    // 只在连接状态真正变化时调用 setter，先断开受影响方向已连接的积木，防止冗余渲染与误连。
    applyLinkForm_: function() {
        var form = this.linkForm_ || 'down';
        var wantPrev = (form === 'up' || form === 'both');
        var wantNext = (form === 'down' || form === 'both');
        if (wantPrev !== !!this.previousConnection) {
            if (wantPrev) {
                this.setPreviousStatement(true, null);
            } else if (this.previousConnection) {
                if (this.previousConnection.isConnected()) { try { this.previousConnection.disconnect(); } catch(e) {} }
                this.setPreviousStatement(false, null);
            }
        }
        if (wantNext !== !!this.nextConnection) {
            if (wantNext) {
                this.setNextStatement(true, null);
            } else if (this.nextConnection) {
                if (this.nextConnection.isConnected()) { try { this.nextConnection.disconnect(); } catch(e) {} }
                this.setNextStatement(false, null);
            }
        }
        if (this.rendered) {
            try { this.queueRender(); } catch(e) { try { this.render(); } catch(e2) {} }
        }
    },
    _resetShadow_: function(names) {
        var shadows = {
            'hstype': '<shadow xmlns="https://developers.google.com/blockly/xml" type="ai_get_name"><field name="NAME">uint8</field></shadow>',
            'hsname': '<shadow xmlns="https://developers.google.com/blockly/xml" type="ai_get_name"><field name="NAME">函数名</field></shadow>',
            'hsdef': '<shadow xmlns="https://developers.google.com/blockly/xml" type="ai_kong"></shadow>'
        };
        for (var i = 0; i < names.length; i++) {
            var input = this.getInput(names[i]);
            if (!input || !input.connection) continue;
            try {
                input.connection.setShadowDom(Blockly.Xml.textToDom(shadows[names[i]]));
            } catch(e) {}
            if (!input.connection.targetBlock() && this.workspace) {
                try { input.connection.respawnShadow_(); } catch(e) {}
            }
        }
    }
};
// ============================================================
// #if 类switch积木
// ============================================================
var AI_IFDEF_MAX_ELIF = 5;
Blockly.Blocks['ai_ifdef_switch'] = {
    init: function() {
        this.elifCount_ = 1;
        this.hasElse_ = true;
        this.appendDummyInput('h0').setAlign(Blockly.ALIGN_CENTRE).appendField("#if");
        this.appendValueInput('vi0').setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("条件");
        this.appendStatementInput('s0').setAlign(Blockly.ALIGN_CENTRE).appendField("执行");
        for(var i=1;i<=AI_IFDEF_MAX_ELIF;i++){
            this.appendDummyInput('dm'+i).setAlign(Blockly.ALIGN_CENTRE).appendField("#elif");
            this.appendValueInput('vi'+i).setCheck(null).setAlign(Blockly.ALIGN_CENTRE).appendField("条件");
            this.appendStatementInput('s'+i).setAlign(Blockly.ALIGN_CENTRE).appendField("执行");
        }
        this.appendDummyInput('eh0').setAlign(Blockly.ALIGN_CENTRE).appendField("#else");
        this.appendStatementInput('se').setAlign(Blockly.ALIGN_CENTRE).appendField("执行");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setMutator(new Blockly.Mutator(['ai_elif_item','ai_else_item2']));
        this.setColour(260);this.setTooltip('');this.setHelpUrl('http://bbs.haohaodada.com');
        this.defaultShadowXml_ = Blockly.Xml.textToDom(
            '<shadow xmlns="https://developers.google.com/blockly/xml" type="ai_ifdef_defined">' +
            '<value name="MACRO"><shadow type="ai_get_name"><field name="NAME">LED2</field></shadow></value></shadow>');
        this.updateShape_();
    },
    mutationToDom: function(){var c=document.createElement('mutation');c.setAttribute('e',String(this.elifCount_));c.setAttribute('s',String(this.hasElse_));return c;},
    domToMutation: function(x){
        var raw = x.getAttribute('e');
        var n = (raw === null || raw === undefined || raw === '') ? 1 : parseInt(raw, 10);
        if (isNaN(n)) n = 1;
        if (n < 0) n = 0;
        if (n > AI_IFDEF_MAX_ELIF) n = AI_IFDEF_MAX_ELIF;
        this.elifCount_ = n;
        this.hasElse_ = x.getAttribute('s') !== 'false';
        this.updateShape_();
        // 旧云端存档会在已隐藏的 #elif 槽里夹带 <shadow> 子块：mutation 先执行、子块后接回，
        // 接回后就成了看不见的重影（齿轮里再加回 #elif 还会“复活”）。
        // 因此延后一拍统一回收隐藏槽里的影子块（真实块按设计保留，不丢数据）。
        var self = this;
        setTimeout(function() { AiFuncDeferUntilDrop_(self, function() { self.cleanHiddenSlotGhosts_(); }); }, 0);
    },
    decompose: function(workspace){
        var cb=workspace.newBlock('ai_box');cb.initSvg();var conn=cb.getInput('STACK').connection;
        for(var j=1;j<=this.elifCount_;j++){var b=workspace.newBlock('ai_elif_item');b.initSvg();var vn='vi'+j;var sn='s'+j;if(this.getInput(vn))b.vconn_=this.getInput(vn).connection.targetConnection;if(this.getInput(sn))b.sconn_=this.getInput(sn).connection.targetConnection;conn.connect(b.previousConnection);conn=b.nextConnection;}
        if(this.hasElse_){var b=workspace.newBlock('ai_else_item2');b.initSvg();if(this.getInput('se'))b.sconn_=this.getInput('se').connection.targetConnection;conn.connect(b.previousConnection);}
        return cb;
    },
    compose: function(cb){
        var s=cb.getInputTargetBlock('STACK');var ec=0;var he=false;var ev=[];var es=[];var seConn=null;
        var child=s;
        while(child){
            if(child.type==='ai_elif_item'){ec++;ev.push(child.vconn_);es.push(child.sconn_);}
            else if(child.type==='ai_else_item2'){he=true;seConn=child.sconn_;}
            child=child.getNextBlock();
        }
        if (ec > AI_IFDEF_MAX_ELIF) {
            var aiOverMsg_ = '⚠ 「#if 条件编译」最多只支持 ' + AI_IFDEF_MAX_ELIF + ' 个 #elif。\n'
                + '你放了 ' + ec + ' 个：第 ' + (AI_IFDEF_MAX_ELIF + 1) + ' ~ ' + ec + ' 个的'
                + '#elif 条件行已舍弃，但里面的语句已并入第 ' + AI_IFDEF_MAX_ELIF + ' 个分支末尾，'
                + '不会丢积木。需要真正独立的分支请另拖一个 #if 积木。';
            console.warn('[ai_ifdef_switch] ' + aiOverMsg_);
            try {
                if (Blockly && typeof Blockly.alert === 'function') { Blockly.alert(aiOverMsg_, function(){}); }
                else if (window && typeof window.toast === 'function') { window.toast(aiOverMsg_); }
            } catch (e) {}
        }
        this.elifCount_=Math.min(ec, AI_IFDEF_MAX_ELIF);
        this.hasElse_=he;
        this.updateShape_();
        for(var j=1;j<=this.elifCount_;j++){var idx=j-1;var vn='vi'+j;var sn='s'+j;if(ev[idx]&&this.getInput(vn))this.getInput(vn).connection.connect(ev[idx]);if(es[idx]&&this.getInput(sn))this.getInput(sn).connection.connect(es[idx]);}
        if(he&&seConn&&this.getInput('se'))this.getInput('se').connection.connect(seConn);
        /* ↓↓↓ 搬运：把超出的 #elif 的“执行语句”接进最后一个可见 s 槽末尾 ↓↓↓
           es[k] 是"第 k+1 个 elif"的语句连接，所以 k 从 5 开始（下标5 = 第6个）。
           注意：#elif 的条件行（ev[k]）无法合并——C 语言里不能把两个 #elif 合成一个，
           所以条件只能舍弃，语句保留。 */
        if (ec > AI_IFDEF_MAX_ELIF && this.getInput('s' + AI_IFDEF_MAX_ELIF)) {
            var tail = this.getInput('s' + AI_IFDEF_MAX_ELIF).connection.targetBlock();
            if (tail) {
                // 先走到 s5 语句链的最后一块
                while (tail.nextConnection && tail.nextConnection.targetBlock()) {
                    tail = tail.nextConnection.targetBlock();
                }
                for (var k = AI_IFDEF_MAX_ELIF; k < ec; k++) {
                    if (!es[k]) continue;
                    try { tail.nextConnection.connect(es[k]); } catch (e) { continue; }
                    es[k] = null;                       // 已接管，清掉引用防重复连接
                    while (tail.nextConnection && tail.nextConnection.targetBlock()) {
                        tail = tail.nextConnection.targetBlock();
                    }
                }
            }
        }
        /* ↑↑↑ 搬运结束 ↑↑↑ */
        if (this.rendered) {
            try { this.queueRender(); } catch (e) { try { this.render(); } catch (e2) {} }
        }
    },
    
    // 槽位可见：优先走官方 shadowDom 机制（能自动重生、能随工程序列化）
    ensureShadow_: function(inputName){
        var input = this.getInput(inputName);
        if (!input || !input.connection) return;
        var conn = input.connection;
        // 1) 注册 shadowDom（已注册过就不覆盖）
        try {
            var hasDom = (typeof conn.getShadowDom === 'function') ? !!conn.getShadowDom() : !!conn.shadowDom_;
            if (!hasDom) conn.setShadowDom(this.defaultShadowXml_.cloneNode(true));
        } catch(e) {}
        // 2) 已经有目标块（真实块或影子块）就不再处理
        if (conn.targetBlock()) return;
        // 3) 交给 Blockly 重生影子
        try { conn.respawnShadow_(); } catch(e) {}
        // 4) 兜底：极老版本没有 respawnShadow_ 时手工补一颗
        if (!conn.targetBlock() && this.workspace) {
            try {
                var sb = Blockly.Xml.domToBlock(this.defaultShadowXml_.cloneNode(true), this.workspace);
                if (sb) { sb.setShadow(true); conn.connect(sb.outputConnection); }
            } catch(e) {}
        }
    },
    // 槽位隐藏：只回收“影子占位块”，用户放的真实块一律保留（数据不丢）
    // shadowDom 无条件先摘（幂等），不依赖目标是否为影子，避免加载顺序导致隐形影子重生
    clearSlotShadow_: function(inputName){
        var input = this.getInput(inputName);
        if (!input || !input.connection) return;
        var conn = input.connection;
        try {
            conn.setShadowDom(null);      // 先摘 shadowDom，否则 dispose/index 加载会被立刻重生
        } catch(e) {}
        var target = conn.targetBlock();
        if (!target || !target.isShadow || !target.isShadow()) return;
        try {
            conn.disconnect();
            target.dispose(false, false);
        } catch(e) {}
    },
    // 加载后清理：旧档里已隐藏的 #elif 条件槽可能被夹带回影子块（云端重影），只回收影子，真实块保留
    cleanHiddenSlotGhosts_: function(){
        for (var i = 1; i <= AI_IFDEF_MAX_ELIF; i++) {
            if (i <= this.elifCount_) continue;
            var input = this.getInput('vi' + i);
            if (!input || !input.connection) continue;
            var target = input.connection.targetBlock();
            if (!target || !target.isShadow || !target.isShadow()) continue;
            try {
                input.connection.setShadowDom(null);   // 先摘 shadowDom，防止随后重生
                input.connection.disconnect();
                target.dispose(false, false);
            } catch(e) {}
        }
        if (this.rendered) {
            try { this.queueRender(); } catch (e) { try { this.render(); } catch (e2) {} }
        }
    },
    updateShape_: function(){
        for(var i=1;i<=AI_IFDEF_MAX_ELIF;i++){
            var show = (i <= this.elifCount_);
            if(this.getInput('dm'+i))this.getInput('dm'+i).setVisible(show);
            if(this.getInput('vi'+i))this.getInput('vi'+i).setVisible(show);
            if(this.getInput('s'+i))this.getInput('s'+i).setVisible(show);
            
            if (show) {
                this.ensureShadow_('vi'+i);
            } else {
                this.clearSlotShadow_('vi'+i);   // ★ 隐藏即回收影子，工作区不留隐形块
            }
        }
        if(this.getInput('eh0'))this.getInput('eh0').setVisible(this.hasElse_);
        if(this.getInput('se'))this.getInput('se').setVisible(this.hasElse_);
        // ★ 形态有变化就重排；加载期 this.rendered 为 false，不会多余渲染
        if (this.rendered) {
            try { this.queueRender(); } catch (e) { try { this.render(); } catch (e2) {} }
        }
    }
};
// ========== #if switch 容器 ==========
Blockly.Blocks['ai_box'] = {
    init: function() {
        this.appendDummyInput().appendField("条件编译选项");
        this.appendStatementInput('STACK');
        this.setColour(260);
        this.setInputsInline(true);
    }
};
// ========== #elif 选项 ==========
Blockly.Blocks['ai_elif_item'] = {
    init: function() {
        this.appendDummyInput().appendField("#elif  否则如果");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
    }
};
// ========== #else 选项 ==========
Blockly.Blocks['ai_else_item2'] = {
    init: function() {
        this.appendDummyInput().appendField("#else  否则");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(false);
        this.setColour(260);
    }
};
// ========== 条件表达式 ==========
Blockly.Blocks['ai_ifdef_defined'] = {
    init: function() {
        this.appendValueInput("MACRO").setCheck(null)
            .appendField("defined(");
        this.appendDummyInput().appendField(")");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
// ========== 条件表达式：非 ! ==========
Blockly.Blocks['ai_ifdef_not'] = {
    init: function() {
        this.appendValueInput("COND").setCheck(null).appendField("!");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
// ===============================================================
// 【v27】ai_ifdef_logic — 只保留COND1永久可见
// ===============================================================
var AI_LOGIC_COND_MAX = 10;
var AI_MAIN_EQ_OPTS = [["且&&", "&&"], ["或| |", "||"]];
Blockly.Blocks['ai_ifdef_logic'] = {
    init: function() {
        this.condCount_ = 2;
        this.appendValueInput('COND1').setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField("条件");
        this.ensureShadow_('COND1');
        this.setOutput(true, null);
        this.setInputsInline(true);
        this.setMutator(new Blockly.Mutator(['ai_ifdef_logic_mut_item']));
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.defaultShadowXml_ = Blockly.Xml.textToDom(
            '<shadow xmlns="https://developers.google.com/blockly/xml" type="ai_ifdef_defined">' +
            '<value name="MACRO"><shadow type="ai_get_name"><field name="NAME">LED</field></shadow></value></shadow>');
        this.updateShape_();
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('count', String(this.condCount_));
        return c;
    },
    domToMutation: function(x) {
        var val = parseInt(x.getAttribute('count'), 10);
        this.condCount_ = (isNaN(val) ? 2 : val);
        if (this.condCount_ < 0) this.condCount_ = 0;
        if (this.condCount_ > AI_LOGIC_COND_MAX - 1) this.condCount_ = AI_LOGIC_COND_MAX - 1;
        this.updateShape_();
    },
    decompose: function(workspace) {
        var container = workspace.newBlock('ai_ifdef_logic_container');
        container.initSvg();
        var connection = container.getInput('STACK').connection;
        for (var i = 2; i <= 1 + this.condCount_; i++) {
            var item = workspace.newBlock('ai_ifdef_logic_mut_item');
            item.initSvg();
            if (this.getInput('COND' + i)) {
                item.conn_ = this.getInput('COND' + i).connection.targetConnection;
            }
            connection.connect(item.previousConnection);
            connection = item.nextConnection;
        }
        return container;
    },
    compose: function(container) {
        var stack = container.getInputTargetBlock('STACK');
        var savedConns = [];
        var child = stack;
        while (child) {
            if (child.type === 'ai_ifdef_logic_mut_item') {
                savedConns.push(child.conn_ || null);
            }
            child = child.getNextBlock();
        }
        var count = savedConns.length;
        if (count < 0) count = 0;
        if (count > AI_LOGIC_COND_MAX - 1) count = AI_LOGIC_COND_MAX - 1;
        this.condCount_ = count;
        this.updateShape_();
        for (var i = 2; i <= 1 + this.condCount_; i++) {
            var idx = i - 2;
            if (idx < savedConns.length && savedConns[idx] && this.getInput('COND' + i)) {
                try {
                    this.getInput('COND' + i).connection.connect(savedConns[idx]);
                } catch(e) {}
            }
        }
        if (this.rendered) {
            this.queueRender();
        }
    },
    ensureShadow_: function(inputName) {
        var input = this.getInput(inputName);
        if (!input) return;
        if (input.connection.targetBlock()) return;
        var ws = this.workspace;
        if (!ws) return;
        try {
            var shadowBlock = Blockly.Xml.domToBlock(this.defaultShadowXml_, ws);
            if (shadowBlock) {
                shadowBlock.setShadow(true);
                input.connection.connect(shadowBlock.outputConnection);
            }
        } catch(e) {}
    },
    updateShape_: function() {
        var totalConds = 1 + this.condCount_;
        for (var i = 2; i <= AI_LOGIC_COND_MAX; i++) {
            var show = (i <= totalConds);
            var hasInput = !!this.getInput('COND' + i);
            if (show && !hasInput) {
                this.appendValueInput('COND' + i).setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
                    .appendField(new Blockly.FieldDropdown(AI_MAIN_EQ_OPTS), "OP" + i)
                    .appendField("条件");
                this.ensureShadow_('COND' + i);
            } else if (!show && hasInput) {
                this.removeInput('COND' + i);
            }
        }
    }
};
// ========== 逻辑条件组容器（mutator容器）✨ ==========
Blockly.Blocks['ai_ifdef_logic_container'] = {
    init: function() {
        this.appendDummyInput().appendField("条件组选项");
        this.appendStatementInput('STACK');
        this.setColour(260);
        this.setInputsInline(true);
    }
};
// ========== 逻辑条件项（mutator项）✨ ==========
Blockly.Blocks['ai_ifdef_logic_mut_item'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("条件 [defined]");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
    }
};
// ===============================================================
// 【v28】ai_switch_name — 参数组合（类型 + 名称，mutator 增删参数）
// ===============================================================
var AI_SWITCH_MAX = 10;
var AI_SWITCH_TYPE_OPTS = [["无符号8位整数", "uint8 "], ["无符号16位整数", "uint16 "], ["无符号32位整数", "uint32 "], ["8位整数", "int8 "], ["16位整数", "int16 "], ["32位整数", "int32 "], ["字符", "char "], ["比特", "bit "], ["浮点数", "float "]];
var AI_SWITCH_MODE_OPTS = [["文本名", "text"], ["变量名", "var"]];
Blockly.Blocks['ai_switch_name'] = {
    init: function() {
        this.itemCount_ = 2;
        this.itemModes_ = {};
        this.syncingMode_ = false;
        this.hasParam_ = true;      // 🎛️ 无参总开关：true=有参，false=无参
        this._builtParam_ = true;
        // 总开关独立成永久行：不参与任何行重建，勾选状态永不被重置（点击即有对号、不会立即消除）
        this.appendDummyInput('SWITCH_ROW').setAlign(Blockly.ALIGN_LEFT)
            .appendField(new Blockly.FieldLabel("🎛️ 有类型"), "PTIP")
            .appendField(new Blockly.FieldCheckbox("TRUE"), "HAS_PARAM");
        this.appendDummyInput('ITEM_T_1').setAlign(Blockly.ALIGN_LEFT)
            .appendField("🏷️")
            .appendField(new Blockly.FieldDropdown(AI_SWITCH_TYPE_OPTS), "DTYPE_1")
            .appendField("📦")
            .appendField(new Blockly.FieldDropdown(AI_SWITCH_MODE_OPTS, this.modeHandler_), "MODE_1")
            .appendField("📝")
            .appendField(new Blockly.FieldTextInput("val"), "NAME_T_1")
            .appendField("🗑 删除")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "DEL_T_1");
        this.appendDummyInput('ITEM_V_1').setAlign(Blockly.ALIGN_LEFT)
            .appendField("🏷️")
            .appendField(new Blockly.FieldDropdown(AI_SWITCH_TYPE_OPTS), "DTYPE_V_1")
            .appendField("📦")
            .appendField(new Blockly.FieldDropdown(AI_SWITCH_MODE_OPTS, this.modeHandler_), "MODE_V_1")
            .appendField("🔣")
            .appendField(new Blockly.FieldVariable("val"), "NAME_V_1")
            .appendField("🗑 删除")
            .appendField(new Blockly.FieldCheckbox("FALSE"), "DEL_V_1");
        this.setOutput(true, null);
        this.setInputsInline(false);
        this.setMutator(new Blockly.Mutator(['ai_switch_name_mut_item']));
        this.setColour(260);
        this.setTooltip('参数组合：生成多个函数参数（类型 + 名称），逗号分隔。');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
    },
    modeHandler_: function(mode) {
        var block = this.sourceBlock_;
        if (block.syncingMode_) return;
        var m = String(this.name).match(/(\d+)$/);
        var idx = m ? parseInt(m[1], 10) : 1;
        block.setItemMode_(idx, mode);
    },
    setItemMode_: function(idx, mode) {
        var oldMode = this.itemModes_[idx] || 'text';
        this.itemModes_[idx] = mode;
        if (oldMode !== mode) {
            var textField = this.getField('DTYPE_' + idx);
            var varField = this.getField('DTYPE_V_' + idx);
            if (textField && varField) {
                if (mode === 'var') varField.setValue(textField.getValue());
                else textField.setValue(varField.getValue());
            }
        }
        this.updateItemShape_(idx);
    },
    // 粘贴/加载后从 MODE 字段现状反推 itemModes_（字段值是权威、变更回调未必触发），再刷新行显隐
    syncModesFromFields_: function() {
        for (var i = 1; i <= this.itemCount_; i++) {
            var mf = this.getField('MODE_' + i);
            var mv = this.getField('MODE_V_' + i);
            var val = '';
            if (mv && typeof mv.getValue === 'function') val = mv.getValue();
            if (!val && mf && typeof mf.getValue === 'function') val = mf.getValue();
            if (val === 'var' || val === 'text') this.itemModes_[i] = val;
        }
        for (var j = 1; j <= this.itemCount_; j++) {
            this.updateItemShape_(j);
        }
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('count', String(this.itemCount_));
        c.setAttribute('p', this.hasParam_ === false ? 'false' : 'true');
        return c;
    },
    domToMutation: function(x) {
        var val = parseInt(x.getAttribute('count'), 10);
        this.itemCount_ = (isNaN(val) ? 2 : val);
        if (this.itemCount_ < 1) this.itemCount_ = 1;
        if (this.itemCount_ > AI_SWITCH_MAX) this.itemCount_ = AI_SWITCH_MAX;
        // 无参总开关（老工程缺省 → 有参）
        this.hasParam_ = !(x.getAttribute('p') === 'false');
        this.itemModes_ = {};
        this.updateShape_();
        // 字段值应用晚于 mutation：延时一拍反推模式并刷新行显隐（修复粘贴后仍显示文本行）。
        // 从工具箱拖出组合块时克隆发生在拖拽开始瞬间：必须等手势结束后再同步，
        // 否则拖拽中 setValue/setVisible/render 会把积木与嵌入子块渲染分离、放下后仍错乱
        var self = this;
        var syncLater = function(tries) {
            if (self.disposed || !self.workspace) return;
            try {
                var busy = false;
                if (typeof Blockly !== 'undefined' && typeof Blockly.dragMode_ !== 'undefined' && Blockly.dragMode_) busy = true;
                if (!busy && self.workspace && typeof self.workspace.isDragging === 'function' && self.workspace.isDragging()) busy = true;
                if (busy && tries < 200) {
                    setTimeout(function() { syncLater(tries + 1); }, 60);
                    return;
                }
            } catch(e) {}
            try { self.syncModesFromFields_(); } catch(e2) {}
        };
        setTimeout(function() { syncLater(0); }, 0);
    },
    decompose: function(workspace) {
        var container = workspace.newBlock('ai_switch_name_container');
        container.initSvg();
        var connection = container.getInput('STACK').connection;
        for (var i = 2; i <= this.itemCount_; i++) {
            var item = workspace.newBlock('ai_switch_name_mut_item');
            item.initSvg();
            connection.connect(item.previousConnection);
            connection = item.nextConnection;
        }
        return container;
    },
    compose: function(container) {
        var stack = container.getInputTargetBlock('STACK');
        var count = 1;
        var child = stack;
        while (child) {
            if (child.type === 'ai_switch_name_mut_item') count++;
            child = child.getNextBlock();
        }
        if (count > AI_SWITCH_MAX) count = AI_SWITCH_MAX;
        this.itemCount_ = count;
        this.updateShape_();
    },
    updateShape_: function() {
        // 有参/无参切换时整块行结构重建：先快照全部字段值，重建后还原
        var needRebuild = (this._builtParam_ !== this.hasParam_);
        var snap = needRebuild ? this.snapshotFields_() : null;
        this._syncSwitchLabel_();
        // 参数个数变化：尾部行增量创建/移除
        for (var i = 2; i <= AI_SWITCH_MAX; i++) {
            var show = (i <= this.itemCount_);
            var hasInput = !!this.getInput('ITEM_T_' + i);
            if (show && !hasInput) {
                this.appendItemRows_(i);
            } else if (!show && hasInput) {
                this.removeItemRows_(i);
            }
        }
        if (needRebuild) {
            this._builtParam_ = this.hasParam_;
            this.rebuildItemRows_();
            this.restoreFields_(snap);
        }
        for (var j = 1; j <= this.itemCount_; j++) {
            this.updateItemShape_(j);
        }
        if (this.rendered) {
            try { this.queueRender(); } catch (e) { try { this.render(); } catch (e2) {} }
        }
    },
    // 总开关文案随状态同步：FieldLabel 只改文本不触发渲染，构建/重建后由外层统一 render
    _syncSwitchLabel_: function() {
        var lp = this.getField('PTIP');
        if (!lp) return;
        var txt = this.hasParam_ ? "🎛️ 有类型" : "🎛️ 无类型";
        try {
            if (typeof lp.setText === 'function') { lp.setText(txt); }
            else if (lp.setValue) { lp.setValue(txt); }
        } catch(e) {}
    },
    // 按当前 hasParam_ 创建第 i 个参数项的行（无参时不生成无符号类型下拉，改为隐藏保留行存值）
    appendItemRows_: function(i) {
        var row = this.appendDummyInput('ITEM_T_' + i).setAlign(Blockly.ALIGN_LEFT);
        if (this.hasParam_) {
            row.appendField("🏷️");
            row.appendField(new Blockly.FieldDropdown(AI_SWITCH_TYPE_OPTS), "DTYPE_" + i);
        }
        row.appendField("📦")
           .appendField(new Blockly.FieldDropdown(AI_SWITCH_MODE_OPTS, this.modeHandler_), "MODE_" + i)
           .appendField("📝")
           .appendField(new Blockly.FieldTextInput(i === 1 ? "val" : this._nextName_('NAME_T_', i)), "NAME_T_" + i);
        row.appendField("🗑 删除")
           .appendField(new Blockly.FieldCheckbox("FALSE"), "DEL_T_" + i);
        var rowV = this.appendDummyInput('ITEM_V_' + i).setAlign(Blockly.ALIGN_LEFT);
        if (this.hasParam_) {
            rowV.appendField("🏷️");
            rowV.appendField(new Blockly.FieldDropdown(AI_SWITCH_TYPE_OPTS), "DTYPE_V_" + i);
        }
        rowV.appendField("📦")
           .appendField(new Blockly.FieldDropdown(AI_SWITCH_MODE_OPTS, this.modeHandler_), "MODE_V_" + i)
           .appendField("🔣")
           .appendField(new Blockly.FieldVariable(i === 1 ? "val" : this._nextName_('NAME_V_', i)), "NAME_V_" + i);
        rowV.appendField("🗑 删除")
           .appendField(new Blockly.FieldCheckbox("FALSE"), "DEL_V_" + i);
        if (!this.hasParam_) {
            // 无参：类型下拉挪进隐藏保留行（存档仍携带用户已选类型，切回有参不丢）
            var hT = this.appendDummyInput('HIDE_T_' + i).setAlign(Blockly.ALIGN_LEFT)
                .appendField("🏷️")
                .appendField(new Blockly.FieldDropdown(AI_SWITCH_TYPE_OPTS), "DTYPE_" + i);
            hT.setVisible(false);
            var hV = this.appendDummyInput('HIDE_V_' + i).setAlign(Blockly.ALIGN_LEFT)
                .appendField("🏷️")
                .appendField(new Blockly.FieldDropdown(AI_SWITCH_TYPE_OPTS), "DTYPE_V_" + i);
            hV.setVisible(false);
        }
    },
    removeItemRows_: function(i) {
        var names = ['ITEM_T_', 'ITEM_V_', 'HIDE_T_', 'HIDE_V_'];
        for (var k = 0; k < names.length; k++) {
            if (this.getInput(names[k] + i)) this.removeInput(names[k] + i);
        }
    },
    rebuildItemRows_: function() {
        for (var i = 1; i <= AI_SWITCH_MAX; i++) this.removeItemRows_(i);
        for (var j = 1; j <= this.itemCount_; j++) this.appendItemRows_(j);
    },
    // 快照/还原全部字段值（重建行结构时保用户输入；FieldVariable 用文本名）
    snapshotFields_: function() {
        var snap = {};
        for (var r = 0; r < this.inputList.length; r++) {
            var row = this.inputList[r].fieldRow || [];
            for (var c = 0; c < row.length; c++) {
                var f = row[c];
                if (!f || !f.name) continue;
                if (f.name === 'HAS_PARAM' || f.name === 'PTIP') continue;   // 开关行永不重建，无需快照
                try {
                    // 按字段类型取“真实值”：下拉的 getText 返回显示标签（如“无符号8位整数”），
                    // 存入快照重建后会以标签顶掉真实类型值，生成代码带出中文标签；变量字段才取文本名
                    snap[f.name] = (f instanceof Blockly.FieldVariable) ? f.getText() : f.getValue();
                } catch(e) {}
            }
        }
        return snap;
    },
    restoreFields_: function(snap) {
        if (!snap) return;
        for (var name in snap) {
            if (!snap.hasOwnProperty(name)) continue;
            // 模式字段跳过还原：itemModes_ 才是权威值，随后 updateItemShape_ 会统一回填，
            // 防止重建期间 modeHandler_ 反复触发导致类型/模式字段互相覆盖丢文字
            if (name.indexOf('MODE_') === 0) continue;
            var f = this.getField(name);
            if (!f) continue;
            if (f instanceof Blockly.FieldVariable) {
                this._restoreVarField_(f, snap[name]);
                continue;
            }
            if (f.setValue) { try { f.setValue(snap[name]); } catch(e) {} }
        }
    },
    // 变量名字段还原：变量不存在时先注册，再兜底改显示文本，杜绝来回切换丢名字
    _restoreVarField_: function(f, vname) {
        if (!vname) return;
        try {
            var ws = this.workspace;
            var exists = false;
            try {
                if (ws && ws.getVariable) exists = !!ws.getVariable(vname);
                else if (ws && ws.variableMap && ws.variableMap.getVariable) exists = !!ws.variableMap.getVariable(vname);
            } catch(e) {}
            if (!exists && ws && ws.createVariable) { try { ws.createVariable(vname); } catch(e2) {} }
        } catch(e) {}
        try { f.setValue(vname); } catch(e3) {}
        try {
            if (typeof f.getText === 'function' && typeof f.setText === 'function' && f.getText() !== vname) { f.setText(vname); }
        } catch(e4) {}
    },
    updateItemShape_: function(idx) {
        if (this.syncingMode_) return;
        this.syncingMode_ = true;
        try {
            var mode = this.itemModes_[idx] || 'text';
            var mf = this.getField('MODE_' + idx);
            var mv = this.getField('MODE_V_' + idx);
            if (mf) mf.setValue(mode);
            if (mv) mv.setValue(mode);
            var t = this.getInput('ITEM_T_' + idx);
            var v = this.getInput('ITEM_V_' + idx);
            if (t) t.setVisible(mode === 'text');
            if (v) v.setVisible(mode === 'var');
            // 粘贴/重建后变量下拉的显示文字可能停在 init 默认值（FieldVariable.setValue 未必重刷文字）：
            // 按当前值强制重刷显示文字，杜绝“选了变量、文字没更新”
            if (mode === 'var') {
                var vf = this.getField('NAME_V_' + idx);
                if (vf) {
                    try {
                        var vt = (typeof vf.getValue === 'function' && vf.getValue()) || (typeof vf.getText === 'function' && vf.getText()) || '';
                        if (vt && typeof vf.setValue === 'function') { try { vf.setValue(vt); } catch(eA) {} }
                        if (typeof vf.getText === 'function' && typeof vf.setText === 'function' && vf.getText() !== vt) { try { vf.setText(vt); } catch(eB) {} }
                    } catch(eC) {}
                }
            }
        } finally {
            this.syncingMode_ = false;
        }
        if (this.rendered) this.render();
    },
    onchange: function(e) {
        if (!e || e.element !== 'field') return;
        var name = e.name || '';
        // 🎛️ 无参总开关：勾选=有参（显示无符号类型下拉）；取消=无参（隐藏全部无符号类型下拉）
        if (name === 'HAS_PARAM') {
            var hf = this.getField('HAS_PARAM');
            if (!hf || !hf.getValue) return;
            var hpVal = hf.getValue();
            var want = (hpVal === true) || (hpVal === 'TRUE') || (hpVal === 'true') || (hpVal === 1) || (hpVal === '1');
            if (this.hasParam_ !== want) {
                this.hasParam_ = want;
                this._syncSwitchLabel_();   // 点击即同步文案；行结构由延时重建完成
                var self = this;
                setTimeout(function() {
                    if (self.disposed || !self.workspace) return;
                    self.updateShape_();
                }, 0);
            }
            return;
        }
        if (name.indexOf('DEL_') !== 0) return;
        var f = this.getField(name);
        if (!f || !f.getValue) return;
        var v = f.getValue();
        var checked = (v === true) || (v === 'TRUE') || (v === 'true') || (v === 1) || (v === '1');
        if (!checked) return;
        var m = name.match(/(\d+)$/);
        var idx = m ? parseInt(m[1], 10) : 0;
        if (!idx) return;
        var self = this;
        setTimeout(function() {
            self.removeItemAt_(idx);
            var ff = self.getField(name);
            if (ff && ff.setValue) ff.setValue('FALSE');
        }, 0);
    },
    removeItemAt_: function(idx) {
        if (this.itemCount_ <= 1) return;
        if (idx < 1 || idx > this.itemCount_) return;
        var n = this.itemCount_;
        for (var i = idx; i < n; i++) {
            this.copyItemValues_(i + 1, i);
        }
        delete this.itemModes_[n];
        this.itemCount_ = n - 1;
        this.updateShape_();
        this._refreshCode_();
    },
    _refreshCode_: function() {
        // 用当前「隐藏」的类型字段做净变化触发刷新：既不可见、又不被生成器读取，无视觉抖动
        try {
            var mode = this.itemModes_[1] || 'text';
            var key = (mode === 'var') ? 'DTYPE_1' : 'DTYPE_V_1';
            var f = this.getField(key);
            if (!f || !f.getValue || !f.setValue) return;
            var orig = f.getValue();
            var alt = (orig === 'uint8 ') ? 'uint16 ' : 'uint8 ';
            f.setValue(alt);
            var self = this;
            setTimeout(function() {
                try {
                    var ff = self.getField(key);
                    if (ff && ff.setValue) ff.setValue(orig);
                } catch (e) {}
            }, 50);
        } catch (e) {}
    },
    copyItemValues_: function(from, to) {
        this.itemModes_[to] = this.itemModes_[from] || 'text';
        this.copyFieldValue_('DTYPE_', from, to);
        this.copyFieldValue_('DTYPE_V_', from, to);
        this.copyFieldValue_('MODE_', from, to);
        this.copyFieldValue_('MODE_V_', from, to);
        this.copyFieldValue_('NAME_T_', from, to);
        this.copyVarValue_('NAME_V_', from, to);
    },
    copyFieldValue_: function(prefix, from, to) {
        var src = this.getField(prefix + from);
        var dst = this.getField(prefix + to);
        if (src && dst && src.getValue && dst.setValue) {
            dst.setValue(src.getValue());
        }
    },
    copyVarValue_: function(prefix, from, to) {
        var src = this.getField(prefix + from);
        var dst = this.getField(prefix + to);
        if (src && dst && dst.getText && dst.setValue) {
            dst.setValue(src.getText());
        }
    },
    _incName_: function(name) {
        var s = String(name);
        // arg1 -> arg2、val2 -> val3
        var m = s.match(/^(.*?)(\d+)$/);
        if (m) return m[1] + (parseInt(m[2], 10) + 1);
        // 单个字母 a -> b ... z -> a
        if (s.length === 1 && s >= 'a' && s <= 'z') {
            var c = s.charCodeAt(0) + 1;
            return c > 122 ? 'a' : String.fromCharCode(c);
        }
        // 其它名称补数字后缀 val -> val2
        return s + '2';
    },
    _nextName_: function(prefix, idx) {
        var prev = 'val';
        var pf = this.getField(prefix + (idx - 1));
        if (pf) {
            prev = (pf.getText && pf.getText()) || (pf.getValue && pf.getValue()) || 'val';
        }
        var next = this._incName_(prev);
        // 与已有项去重，冲突则继续累加
        var used = {};
        for (var k = 1; k < idx; k++) {
            var f = this.getField(prefix + k);
            var v = f ? ((f.getText && f.getText()) || (f.getValue && f.getValue())) : '';
            if (v) used[v] = true;
        }
        var guard = 0;
        while (used[next] && guard < 100) { next = this._incName_(next); guard++; }
        return next;
    }
};
// ========== 参数组合容器（mutator容器）✨ ==========
Blockly.Blocks['ai_switch_name_container'] = {
    init: function() {
        this.appendDummyInput().appendField("参数组选项");
        this.appendStatementInput('STACK');
        this.setColour(260);
        this.setInputsInline(true);
    }
};
// ========== 参数组合项（mutator项）✨ ==========
Blockly.Blocks['ai_switch_name_mut_item'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("参数项");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
    }
};
// ============================================================
// ☑ ai_volatile_int —— 带复选框的 volatile 全局变量声明（文本/变量 双模式）
// ============================================================
Blockly.Blocks['ai_volatile_int'] = {
    init: function() {
        this.volatileMode_ = 'text';
        this.syncingMode_ = false;
        this.savedXml_ = {};
        this.savedShadowNum_ = {};
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释声明标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("volatile")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "uint8 "], ["无符号16位整数", "uint16 "], ["无符号32位整数", "uint32 "], ["8位整数", "int8 "], ["16位整数", "int16 "], ["32位整数", "int32 "], ["字符", "char "], ["比特", "bit "], ["浮点数", "float "]]), "TYPE");
        this.appendValueInput('VALUE_IN').setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField("声明✍执行")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE")
            .appendField("📝")
            .appendField(new Blockly.FieldTextInput("i"), "NAME_TEXT")
            .appendField("=");
        this.appendValueInput('VALUE_VAR_IN').setCheck(null).setAlign(Blockly.ALIGN_CENTRE)
            .appendField("声明✍执行")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE_VAR")
            .appendField("🔣")
            .appendField(new Blockly.FieldVariable("i"), "NAME_VAR")
            .appendField("=");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
    },
    modeHandler_: function(mode) {
        var block = this.sourceBlock_;
        block.volatileMode_ = mode;
        block.updateShape_(true);
    },
    mutationToDom: function() { var c = document.createElement('mutation'); c.setAttribute('volatile_mode', this.volatileMode_); return c; },
    domToMutation: function(xmlElement) { this.volatileMode_ = xmlElement.getAttribute('volatile_mode') || 'text'; this.updateShape_(false); },
    updateShape_: function(ensureShadow) {
        if (this.syncingMode_) return;
        this.syncingMode_ = true;
        var target = this.volatileMode_;
        if (this.getField('MODE')) this.getField('MODE').setValue(target);
        if (this.getField('MODE_VAR')) this.getField('MODE_VAR').setValue(target);
        this.syncingMode_ = false;
        this._setValueRow_('VALUE_IN', this.volatileMode_ === 'text', ensureShadow);
        this._setValueRow_('VALUE_VAR_IN', this.volatileMode_ === 'var', ensureShadow);
        if (this.rendered) this.render();
    },
    _setValueRow_: function(name, visible, ensureShadow) {
        var input = this.getInput(name);
        if (!input) return;
        var conn = input.connection;
        var saved = this.savedXml_ || (this.savedXml_ = {});
        if (!visible) {
            var child = conn.targetBlock();
            if (child) {
                if (child.isShadow()) {
                    var numField = child.getField('NUM');
                    this.savedShadowNum_[name] = numField ? numField.getText() : '0';
                } else {
                    // 真实块：序列化保存，切断并销毁，避免隐藏输入下子块悬浮错位
                    saved[name] = Blockly.Xml.blockToDom(child, true);
                }
                try {
                    conn.setShadowDom(null);
                    conn.disconnect();
                    child.dispose(false, false);
                } catch(e) {}
            } else {
                saved[name] = null;
            }
        }
        input.setVisible(visible);
        if (visible) {
            var xml = saved[name];
            if (xml && this.workspace && !conn.targetBlock()) {
                try {
                    var b = Blockly.Xml.domToBlock(xml, this.workspace);
                    if (b) conn.connect(b.outputConnection);
                } catch(e) {}
            }
            saved[name] = null;
            // 恢复上次数值：优先记录值，其次读取当前已连接 shadow 的值，兜底 0
            var numVal = this.savedShadowNum_[name];
            if (numVal == null || numVal === '') {
                var cur = conn.targetBlock();
                if (cur && cur.isShadow()) {
                    var f = cur.getField('NUM');
                    numVal = f ? f.getText() : '';
                }
            }
            if (numVal == null || numVal === '') numVal = '0';
            this.savedShadowNum_[name] = numVal;
            // 关键：重挂 shadowDom（值为上次填过的数值），移除真实块后自动恢复该数值
            this._setDefaultShadowDom_(name, numVal);
            if (ensureShadow && !conn.targetBlock() && this.workspace) {
                try { conn.respawnShadow_(); } catch(e) {}
                if (!conn.targetBlock()) {
                    try {
                        var sb = Blockly.Xml.domToBlock(Blockly.Xml.textToDom(
                            '<shadow type="math_number"><field name="NUM">' + String(numVal) + '</field></shadow>'), this.workspace);
                        if (sb) { sb.setShadow(true); conn.connect(sb.outputConnection); }
                    } catch(e2) {}
                }
            }
        }
    },
    // 将值输入的 shadowDom 设为指定数值的 math_number 影子块
    _setDefaultShadowDom_: function(name, val) {
        var input = this.getInput(name);
        if (!input) return;
        if (val == null || val === '') val = '0';
        try {
            input.connection.setShadowDom(Blockly.Xml.textToDom(
                '<shadow xmlns="https://developers.google.com/blockly/xml" type="math_number"><field name="NUM">' + String(val) + '</field></shadow>'));
        } catch(e) {}
    },
    // 追踪影子块数值编辑，实时更新上次填过的数值与 shadowDom
    onchange: function(event) {
        if (!event || !this.workspace) return;
        if (event.element !== 'field' || event.name !== 'NUM') return;
        var block = this.workspace.getBlockById(event.blockId);
        if (!block || !block.isShadow()) return;
        var name = this._findInputOf_(event.blockId);
        if (!name) return;
        var val = block.getFieldValue('NUM');
        if (val == null || val === '') val = '0';
        this.savedShadowNum_[name] = val;
        this._setDefaultShadowDom_(name, val);
    },
    _findInputOf_: function(blockId) {
        var names = ['VALUE_IN', 'VALUE_VAR_IN'];
        for (var i = 0; i < names.length; i++) {
            var input = this.getInput(names[i]);
            if (input) {
                var t = input.connection.targetBlock();
                if (t && t.id === blockId) return names[i];
            }
        }
        return null;
    }
};
// ============================================================
// ☑ ai_extern_int —— 带复选框的 extern 全局变量声明（文本/变量 双模式，无初值）
// ============================================================
Blockly.Blocks['ai_extern_int'] = {
    init: function() {
        this.externMode_ = 'text';
        this.syncingMode_ = false;
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释声明标语✍"), "ZS");
        this.appendDummyInput()
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("extern")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "uint8 "], ["无符号16位整数", "uint16 "], ["无符号32位整数", "uint32 "], ["8位整数", "int8 "], ["16位整数", "int16 "], ["32位整数", "int32 "], ["字符", "char "], ["比特", "bit "], ["浮点数", "float "]]), "TYPE");
        this.appendDummyInput('TEXTROW')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("声明✍执行")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE")
            .appendField("📝")
            .appendField(new Blockly.FieldTextInput("i"), "NAME_TEXT");
        this.appendDummyInput('VARROW')
            .setAlign(Blockly.ALIGN_CENTRE)
            .appendField("声明✍执行")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE_VAR")
            .appendField("🔣")
            .appendField(new Blockly.FieldVariable("i"), "NAME_VAR");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
    },
    modeHandler_: function(mode) {
        var block = this.sourceBlock_;
        block.externMode_ = mode;
        block.updateShape_();
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('extern_mode', this.externMode_);
        return c;
    },
    domToMutation: function(xmlElement) {
        this.externMode_ = xmlElement.getAttribute('extern_mode') || 'text';
        this.updateShape_();
    },
    updateShape_: function() {
        if (this.syncingMode_) return;
        this.syncingMode_ = true;
        var target = this.externMode_;
        if (this.getField('MODE')) this.getField('MODE').setValue(target);
        if (this.getField('MODE_VAR')) this.getField('MODE_VAR').setValue(target);
        this.syncingMode_ = false;
        this.getInput('TEXTROW').setVisible(this.externMode_ === 'text');
        this.getInput('VARROW').setVisible(this.externMode_ === 'var');
        if (this.rendered) this.render();
    }
};
// ========== typedef 类型别名声明 ✨ ==========
Blockly.Blocks['ai_typedef_int'] = {
    init: function() {
        this.typedefMode_ = 'text';
        this.syncingMode_ = false;
        this.appendDummyInput().setAlign(Blockly.ALIGN_CENTRE)
            .appendField("✍注释✌//")
            .appendField(new Blockly.FieldTextInput("注释声明新的类型标语✍"), "ZS");
        this.appendDummyInput('TEXTROW').setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY")
            .appendField("typedef")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "uint8 "], ["无符号16位整数", "uint16 "], ["无符号32位整数", "uint32 "], ["8位整数", "int8 "], ["16位整数", "int16 "], ["32位整数", "int32 "], ["字符", "char "], ["比特", "bit "], ["浮点数", "float "]]), "TYPE")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE")
            .appendField("📝")
            .appendField(new Blockly.FieldTextInput("u8"), "NAME_TEXT");
        this.appendDummyInput('VARROW').setAlign(Blockly.ALIGN_CENTRE)
            .appendField(new Blockly.FieldCheckbox("TRUE"), "DY_VAR")
            .appendField("typedef")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "uint8 "], ["无符号16位整数", "uint16 "], ["无符号32位整数", "uint32 "], ["8位整数", "int8 "], ["16位整数", "int16 "], ["32位整数", "int32 "], ["字符", "char "], ["比特", "bit "], ["浮点数", "float "]]), "TYPE_VAR")
            .appendField(new Blockly.FieldDropdown([["文本名", "text"], ["变量名", "var"]], this.modeHandler_), "MODE_VAR")
            .appendField("🔣")
            .appendField(new Blockly.FieldVariable("u8"), "NAME_VAR");
        this.appendDummyInput('COMMENT').setAlign(Blockly.ALIGN_CENTRE)
            .appendField("typedef 用于为已有的数据类型取一个新名字:让代码更易读、更易移植。");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('typedef 类型别名：声明新的类型来代替已有的类型。例如 typedef uint8 u8;');
        this.setHelpUrl('http://bbs.haohaodada.com');
        this.updateShape_();
    },
    modeHandler_: function(mode) {
        var block = this.sourceBlock_;
        var prev = block.typedefMode_;
        block.typedefMode_ = mode;
        block.syncShared_(prev, mode);
        block.updateShape_();
    },
    syncShared_: function(fromMode, toMode) {
        if (fromMode === toMode) return;
        var fromSuffix = (fromMode === 'var') ? '_VAR' : '';
        var toSuffix = (toMode === 'var') ? '_VAR' : '';
        var names = ['TYPE', 'DY'];
        for (var i = 0; i < names.length; i++) {
            var sf = this.getField(names[i] + fromSuffix);
            var tf = this.getField(names[i] + toSuffix);
            if (sf && tf) tf.setValue(sf.getValue());
        }
    },
    mutationToDom: function() {
        var c = document.createElement('mutation');
        c.setAttribute('typedef_mode', this.typedefMode_);
        return c;
    },
    domToMutation: function(xmlElement) {
        this.typedefMode_ = xmlElement.getAttribute('typedef_mode') || 'text';
        this.updateShape_();
    },
    updateShape_: function() {
        if (this.syncingMode_) return;
        this.syncingMode_ = true;
        var target = this.typedefMode_;
        if (this.getField('MODE')) this.getField('MODE').setValue(target);
        if (this.getField('MODE_VAR')) this.getField('MODE_VAR').setValue(target);
        this.syncingMode_ = false;
        this.getInput('TEXTROW').setVisible(this.typedefMode_ === 'text');
        this.getInput('VARROW').setVisible(this.typedefMode_ === 'var');
        if (this.rendered) this.render();
    }
};
