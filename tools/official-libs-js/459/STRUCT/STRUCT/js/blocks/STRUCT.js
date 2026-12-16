Blockly.registerButtonCallback("CREATE_VARIABLE",function(a){
    Blockly.Variables.createVariable(a.getTargetWorkspace())
});

Blockly.Blocks['struct_definition'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化结构体")
            .appendField(new Blockly.FieldTextInput("STRUCT"), "STRUCT");
        this.appendStatementInput("DO")
            .setCheck(null);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('初始化结构体');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['struct_declare'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldVariable("item"), "VAR")
            .appendField("为结构体")
            .appendField(new Blockly.FieldTextInput("STRUCT"), "STRUCT");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('声明结构体');
        this.setHelpUrl('http://bbs.haohaodada.com');
    },
    onchange: function () {
        if (!this.workspace.isDragging()) {
            var a = !1;
            var b = this;
            do {
                b = b.getSurroundParent();
                if (b != null) {
                    if (-1 == this.LOOP_TYPES.indexOf(b.type)) {
                        a = !0;
                        break
                    }
                }
            } while (b);
            if (!this.isInFlyout) {
                if (a) {
                    if (!this.getScope()) {
                        this.setScope(!0);
                        if (!this.getDisabled()) {
                            this.setDisabled(!0)
                            setTimeout(() => {
                                this.setDisabled(!1)
                            }, 1);
                        }
                    }
                } else {
                    if (this.getScope()) {
                        this.setScope(!1);
                        if (!this.getDisabled()) {
                            this.setDisabled(!0)
                            setTimeout(() => {
                                this.setDisabled(!1)
                            }, 1);
                        }
                    }
                }
            }
        }
    },
    LOOP_TYPES: ["setup"]
};
Blockly.Blocks['struct_get_member'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("结构体变量")
            .appendField(new Blockly.FieldVariable("item"), "VAR")
            .appendField("成员")
            .appendField(new Blockly.FieldVariable("a"), "MEMBER");
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('结构体获取成员');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['struct_set_member'] = {
    init: function() {
        this.appendValueInput("VALUE")
            .setCheck(null)
            .appendField("赋值结构体变量")
            .appendField(new Blockly.FieldVariable("item"), "VAR")
            .appendField("成员")
            .appendField(new Blockly.FieldVariable("a"), "MEMBER")
            .appendField("为");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('结构体获取成员');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
if (!variable_type) {
    var variable_type = list_type;
}
Blockly.Blocks['struct_declare_member'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("声明")
            .appendField(new Blockly.FieldVariable("item"), "VAR")
            .appendField("为")
            .appendField(new Blockly.FieldDropdown(variable_type), "ioinput");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('声明结构体');
        this.setHelpUrl('http://bbs.haohaodada.com');
    },
    onchange: function (a) {
        if (!this.workspace.isDragging()) {
            a = !1;
            var b = this;
            do {
                if (-1 != this.MY_LOOP_TYPES.indexOf(b.type)) {
                    a = !0;
                    break
    }
                b = b.getSurroundParent()
            } while (b);
            !a ? (!this.getDisabled() && ((this.setWarningText("此块仅可用于在初始化结构体中"), this.isInFlyout) || this.getInheritedDisabled() || this.setDisabled(!0) || this.setSystemDisabled(!0))) : (this.getSystemDisabled() && ((this.setWarningText(null), this.isInFlyout || this.setDisabled(!1)) || this.setSystemDisabled(!1)))
          }
    },
    MY_LOOP_TYPES: ["struct_definition"]
};
