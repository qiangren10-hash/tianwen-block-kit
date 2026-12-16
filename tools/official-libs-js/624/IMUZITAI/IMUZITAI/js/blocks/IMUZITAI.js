Blockly.Blocks['math_imu_yesim'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("IMU六轴姿态解算结果")
            .appendField(new Blockly.FieldDropdown([["俯仰", "m_Angle[0]"], ["翻滚", "m_Angle[1]"], ["侧身", "m_Angle[2]"]]), "math_imu_y");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429&extra=');
    }
};
Blockly.Blocks['imu_zitai'] = {
    init: function() {
        this.appendValueInput("gyr_x")
            .setCheck(null)
            .appendField("IMU六轴姿态解算")
            .appendField("陀螺仪X");
        this.appendValueInput("gyr_y")
            .setCheck(null)
            .appendField("陀螺仪Y");
        this.appendValueInput("gyr_z")
            .setCheck(null)
            .appendField("陀螺仪Z");
        this.appendValueInput("acc_x")
            .setCheck(null)
            .appendField("加速度计X");
        this.appendValueInput("acc_y")
            .setCheck(null)
            .appendField("加速度计Y");
        this.appendValueInput("acc_z")
            .setCheck(null)
            .appendField("加速度计Z");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=429&extra=');
    }
};
