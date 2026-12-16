Blockly.Blocks['annotating_code_hdy02'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("宏定义#define注释")
            .appendField(new Blockly.FieldTextInput("请在此输入注释"), "hdy02_NAME");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['annotating_code_hdy01'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("#define")
            .appendField(new Blockly.FieldTextInput("MYDEFINE"), "HDY01_NAME01")
            .appendField(new Blockly.FieldTextInput("PA0"), "HDY01_NAME02")
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("请在此输入注释"), "HDY01_NAME03");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['comment_picture_change'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("插入图片");
        this.appendDummyInput()
            .appendField("宽度")
            .appendField(new Blockly.FieldTextInput("600"), "picture_width")
            .appendField("高度")
            .appendField(new Blockly.FieldTextInput("300"), "picture_height")
            .appendField("(修改宽度和高度，可以调整图片显示的大小)");
        this.appendDummyInput()
            .appendField("请在下面输入图片的网络地址");
        this.appendDummyInput()
            .appendField(new Blockly.FieldTextInput("https://mc.dfrobot.com.cn/data/attachment/forum/202310/22/113533h6ehtwwcuzc6utea.jpg"), "picture_data");
        //this.appendDummyInput()
        this.appendDummyInput('EMPTY')
            .setAlign(Blockly.ALIGN_CENTRE) 
            .appendField(new Blockly.FieldImage("https://mc.dfrobot.com.cn/data/attachment/forum/202310/22/113533h6ehtwwcuzc6utea.jpg", 600, 300, "*"));
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('"注意：请使用网络图片，其他人从项目中心加载后，也能直接看到对应的附图"');
        this.setHelpUrl('http://');
    },
    onchange: function(){
        var dropdown_picture_width = this.getFieldValue('picture_width');
        var dropdown_picture_height = this.getFieldValue('picture_height');
        var text_picture_data = this.getFieldValue('picture_data');
        if(text_picture_data)
        {
          if(text_picture_data.charAt(1) == ':' && text_picture_data.charAt(2) == '\\')
          {
            text_picture_data = text_picture_data.substring(2);
            var text_picture_data_1 = "";
            for(var i of text_picture_data)
            {
              if(i == '\\')
                text_picture_data_1+="/";
              else
                text_picture_data_1+=i;
            }
            text_picture_data = text_picture_data_1;
          }
          this.removeInput('EMPTY');
          var input = this.appendDummyInput('EMPTY');
          input.setAlign(Blockly.ALIGN_CENTRE);
          input.appendField(new Blockly.FieldImage(text_picture_data, dropdown_picture_width, dropdown_picture_height, "*"), "picture_data1");
        }
      }
};
Blockly.Blocks['annotating_code_zx'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("执行代码")
            .appendField(new Blockly.FieldTextInput("请在此输入注释"), "ZX_NAME");
        this.appendStatementInput("ZX_NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['annotating_code_hdy'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("#define宏定义注释")
            .appendField(new Blockly.FieldTextInput("123"), "HDY_NAME")
            .appendField(new Blockly.FieldTextInput("请在此输入注释"), "HDY_NAME1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['annotating_code_tyj'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("头文件")
            .appendField(new Blockly.FieldTextInput("请在此输入注释"), "TYJ_NAME");
        this.appendStatementInput("TYJ_NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['annotating_code_bl'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("定义变量")
            .appendField(new Blockly.FieldTextInput("请在此输入注释"), "BL_NAME");
        this.appendStatementInput("BL_NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['annotating_code_lsm'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("类声明")
            .appendField(new Blockly.FieldTextInput("请在此输入注释"), "LSM_NAME");
        this.appendStatementInput("LSM_NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['annotating_code_ccp'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化")
            .appendField(new Blockly.FieldTextInput("请在此输入注释"), "CCH_NAME");
        this.appendStatementInput("CCH_NAME1")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
Blockly.Blocks['annotating_code'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("注释")
            .appendField(new Blockly.FieldTextInput("请在此输入注释"), "NAME");
        this.appendStatementInput("NAME1")
            .setCheck(null)
            .setAlign(Blockly.ALIGN_RIGHT);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('http://');
    }
};
