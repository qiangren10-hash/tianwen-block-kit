Blockly.Blocks['ws2812_set_bright'] = {
    init: function() {
        this.appendValueInput("bright")
            .setCheck(null)
            .appendField("设置灯珠亮度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('设置灯的亮度，取值范围0~255.\n设置完刷新一次灯才会有效');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_all_hsv'] = {
    init: function() {
        this.appendValueInput("so_r")
            .setCheck(null)
            .appendField("设置所有灯珠HSV颜色为 【 H");
        this.appendValueInput("so_g")
            .setCheck(null)
            .appendField("S");
        this.appendValueInput("so_b")
            .setCheck(null)
            .appendField("V");
        this.appendDummyInput()
            .appendField("】");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('设置全部灯珠为一种HSV颜色.\n调整亮度(v)的取值范围是0~100');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_set_hsv'] = {
    init: function() {
        this.appendValueInput("so_leds")
            .setCheck(null)
            .appendField("在第");
        this.appendValueInput("so_r")
            .setCheck(null)
            .appendField("颗灯珠   设置HSV颜色为 【 H:");
        this.appendValueInput("so_g")
            .setCheck(null)
            .appendField("S");
        this.appendValueInput("so_b")
            .setCheck(null)
            .appendField("V");
        this.appendDummyInput()
            .appendField("】");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('HSV：(Hue, Saturation, Value)是根据颜色的直观特性\n由A. R. Smith在1978年创建的一种颜色空间.也称六角\n锥体模型(Hexcone Model)这个模型中颜色的参数分别\n是：色调（H），饱和度（S），明度（V).\n它是用角度度量，取值范围为0°～360°，从红色开始按\n逆时针方向计算.红色为0°，绿色为120°,蓝色为240°.它们\n的补色是：黄色为60°,青色为180°,品红为300°\n(我们可以通过修改它的明度(V最大100)来达到同色不同亮\n度的效果，H最大360，S最大100，V最大100)');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_13'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【单色扩散】  速度")
            .appendField(new Blockly.FieldNumber(100, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_12'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【随机跑动】  速度")
            .appendField(new Blockly.FieldNumber(50, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_11'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【多彩呼吸】  速度")
            .appendField(new Blockly.FieldNumber(30, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['delay'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("延时")
            .appendField(new Blockly.FieldNumber(1000, 0, 100000), "delay")
            .appendField("毫秒");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('产生一个延时');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_10'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【左右跑动】  速度")
            .appendField(new Blockly.FieldNumber(5, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['del_app'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("销毁名为")
            .appendField(new Blockly.FieldTextInput("led_star"), "val")
            .appendField("的灯光线程");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('销毁指定名称的灯光线程，并关闭灯光.\n名字一定要写对，注意大小写');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['new_app'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("创建一个名为")
            .appendField(new Blockly.FieldTextInput("led_star"), "thr")
            .appendField("的灯光线程，占用空间")
            .appendField(new Blockly.FieldNumber(128, 0, 255), "val");
        this.appendStatementInput("star")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('创建一个灯光线程，来跑内置或自定义灯效.依附于图形\n时,上电不会自启,在执行的时候才会启动,.\n使用此图形块可以免去创建线程编辑代码的繁琐操作.\n使用对应的线程名可以操控该线程在何时被销毁.\n此图形可以在图形块中使用，也可以独立执行，如果\n没有附加在任何图形上，默认上电自启\n在新建多个线程任务时，请确保线程名不重复且正确.\n此图形搭配销毁灯光线程图形使用,否则会丢失线程的管理权.\n*该图形自带循环，不要在里面加死循环，否则会丢失线程管理权');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_9'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【纵向拾音灯】   速度")
            .appendField(new Blockly.FieldNumber(10, 0, 10000), "spd")
            .appendField(" ， 声音传感器在引脚")
            .appendField(new Blockly.FieldDropdown([["PC4", "20"]]), "pin")
            .appendField("上");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('本功能需要配合声音传感器使用，我拿max9814测试的\n数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_8'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【横向拾音灯】   速度")
            .appendField(new Blockly.FieldNumber(10, 0, 10000), "spd")
            .appendField(" ， 声音传感器在引脚")
            .appendField(new Blockly.FieldDropdown([["PC4", "20"]]), "pin")
            .appendField("上");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('本功能需要配合声音传感器使用，我拿max9814测试的\n数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_7'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【多彩流水2️⃣】  速度")
            .appendField(new Blockly.FieldNumber(500, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_6'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【多彩流水1️⃣】  速度")
            .appendField(new Blockly.FieldNumber(500, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_5'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【多彩单灯】  速度")
            .appendField(new Blockly.FieldNumber(500, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_3'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【单色流水】   定义颜色 （ 红")
            .appendField(new Blockly.FieldNumber(255, 0, 255), "r")
            .appendField("绿")
            .appendField(new Blockly.FieldNumber(255, 0, 255), "g")
            .appendField("蓝")
            .appendField(new Blockly.FieldNumber(255, 0, 255), "b")
            .appendField("） 速度")
            .appendField(new Blockly.FieldNumber(500, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_4'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【多彩流水】  速度")
            .appendField(new Blockly.FieldNumber(500, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_clear'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("熄灭所有灯");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('熄灭所有灯\n这一条命令灯就关了，不用再放显示了');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_all_set'] = {
    init: function() {
        this.appendValueInput("r")
            .setCheck(null)
            .appendField("设置所有灯珠RGB颜色为 【 红");
        this.appendValueInput("g")
            .setCheck(null)
            .appendField("绿");
        this.appendValueInput("b")
            .setCheck(null)
            .appendField("  蓝");
        this.appendDummyInput()
            .appendField("】");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('设置全部灯珠为一种RGB颜色');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【繁星闪烁】  速度")
            .appendField(new Blockly.FieldNumber(5, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_show'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("显示rgb");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('把设置好的颜色显示出来\n注意：内置灯效不用加这一条，它自己会亮');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ws2812初始化  在")
            .appendField(new Blockly.FieldDropdown([["PA5", "5"], ["PA6", "6"], ["PA4", "4"], ["PA3", "3"], ["PA2", "2"], ["PA1", "1"], ["PA0", "0"], ["PB5", "13"], ["PB6", "14"], ["PC4", "20"]]), "init_pin")
            .appendField("引脚   共有");
        this.appendDummyInput()
            .appendField(new Blockly.FieldNumber(60, 1, 500), "init_val")
            .appendField("颗灯珠   设置亮度为");
        this.appendDummyInput()
            .appendField(new Blockly.FieldNumber(255, 0, 255), "init_bir");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('初始化WS2812灯带在指定引脚.\n有多少颗灯珠就填多少.\n亮度0~255任选，数字越大越亮.\n正确的使用方法是：\n内置灯效：本图形加上任意一个内置灯效2个图形组成.\n内置的灯效需要把它放到循环里面才能跑起来，通过定义\n标志位来控制灯的开始和结束,建议放在线程中使用,\n正确的操作是：初始化[循环(内置灯效)]\n\n自己设置的rgb灯光都要配合“显示”图形块使用.\n正常的操作是：（初始化，设置颜色，显示颜色）由这三\n部分组成');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_set_one'] = {
    init: function() {
        this.appendValueInput("so_leds")
            .setCheck(null)
            .appendField("在第");
        this.appendValueInput("so_r")
            .setCheck(null)
            .appendField("颗灯珠   设置RGB颜色为 【 红:");
        this.appendValueInput("so_g")
            .setCheck(null)
            .appendField(" 绿:");
        this.appendValueInput("so_b")
            .setCheck(null)
            .appendField("蓝:");
        this.appendDummyInput()
            .appendField("】");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('设置指定位置一个灯珠的RGB颜色.\n(RGB:是工业界的一种颜色标准.\n通过对红(R)、绿(G)、蓝(B)三个颜色通道的变化\n以及它们相互之间的叠加来得到各式各样的颜色.)');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_0'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【流光溢彩】  速度")
            .appendField(new Blockly.FieldNumber(5, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_demo_1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【呼吸流光】  速度")
            .appendField(new Blockly.FieldNumber(5, 0, 10000), "spd");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
Blockly.Blocks['ws2812_set_one'] = {
    init: function() {
        this.appendValueInput("so_leds")
            .setCheck(null)
            .appendField("在第");
        this.appendValueInput("so_r")
            .setCheck(null)
            .appendField("颗灯珠   设置RGB颜色为 【 红:");
        this.appendValueInput("so_g")
            .setCheck(null)
            .appendField(" 绿:");
        this.appendValueInput("so_b")
            .setCheck(null)
            .appendField("蓝:");
        this.appendDummyInput()
            .appendField("】");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('设置指定位置一个灯珠的RGB颜色.\n(RGB:是工业界的一种颜色标准.\n通过对红(R)、绿(G)、蓝(B)三个颜色通道的变化\n以及它们相互之间的叠加来得到各式各样的颜色.)');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
