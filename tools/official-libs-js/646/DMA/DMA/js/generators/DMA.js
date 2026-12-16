Blockly.Arduino['dma1_rxtx'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    var value_len = Blockly.Arduino.valueToCode(block, 'len', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'DMA1_RxTx_Start(' + dropdown_name + ',' + value_data + ',' + value_len + ');' + '\n';
    return code;
};
Blockly.Arduino['dma_rxtx_start'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'UART1_TX    DMA1_Channel4' + '\n' + '#define UART1_RX    DMA1_Channel5' + '\n' + '#define ADC       DMA1_Channel1' + '\n' + '#define SPI1_RX    DMA1_Channel2' + '\n' + '#define SPI1_TX    DMA1_Channel1'] = '#define ' + 'UART1_TX    DMA1_Channel4' + '\n' + '#define UART1_RX    DMA1_Channel5' + '\n' + '#define ADC       DMA1_Channel1' + '\n' + '#define SPI1_RX    DMA1_Channel2' + '\n' + '#define SPI1_TX    DMA1_Channel1'
    Blockly.Arduino.definitions_['define_' + 'I2C1_TX    DMA1_Channel6' + '\n' + '#define I2C1_RX    DMA1_Channel7' + '\n'] = '#define ' + 'I2C1_TX    DMA1_Channel6' + '\n' + '#define I2C1_RX    DMA1_Channel7' + '\n'
    Blockly.Arduino.definitions_['define_' + 'TIM1_CH1    DMA1_Channel2' + '\n' + '#define TIM1_CH2    DMA1_Channel3' + '\n' + '#define TIM1_CH3    DMA1_Channel6' + '\n' + '#define TIM1_CH4    DMA1_Channel4' + '\n' + '#define TIM2_CH1    DMA1_Channel5'] = '#define ' + 'TIM1_CH1    DMA1_Channel2' + '\n' + '#define TIM1_CH2    DMA1_Channel3' + '\n' + '#define TIM1_CH3    DMA1_Channel6' + '\n' + '#define TIM1_CH4    DMA1_Channel4' + '\n' + '#define TIM2_CH1    DMA1_Channel5'
    Blockly.Arduino.definitions_['define_' + 'TIM2_CH2   DMA1_Channel7' + '\n' + '#define TIM2_CH3    DMA1_Channel1' + '\n' + '#define TIM2_CH4  DMA1_Channel7'] = '#define ' + 'TIM2_CH2   DMA1_Channel7' + '\n' + '#define TIM2_CH3    DMA1_Channel1' + '\n' + '#define TIM2_CH4  DMA1_Channel7'
    Blockly.Arduino.definitions_['var_declare_' + 'void DMA1_RxTx_Start_DMA_Channel_TypeDef* DMAy_Channelx_ u8 *RxTx_Buf_ u16 len) {' + '\n' + 'DMA_Cmd_DMAy_Channelx_ DISABLE);' + '\n' + 'DMAy_Channelx->MADDR = _u32) RxTx_Buf;' + '\n' + 'DMAy_Channelx->CNTR = len; ' + '\n' + 'DMA_Cmd_DMAy_Channelx_ ENABLE); ' + '\n' + '}'] = 'void DMA1_RxTx_Start(DMA_Channel_TypeDef* DMAy_Channelx, u8 *RxTx_Buf, u16 len) {' + '\n' + 'DMA_Cmd(DMAy_Channelx, DISABLE);' + '\n' + 'DMAy_Channelx->MADDR = (u32) RxTx_Buf;' + '\n' + 'DMAy_Channelx->CNTR = len; ' + '\n' + 'DMA_Cmd(DMAy_Channelx, ENABLE); ' + '\n' + '}'
    return '';
};
Blockly.Arduino['dma_init'] = function(block) {
    var dropdown_tongdao = block.getFieldValue('tongdao');
    var dropdown_dma_memoryinc = block.getFieldValue('DMA_MemoryInc');
    var dropdown_dma_peripheraldatasize = block.getFieldValue('DMA_PeripheralDataSize');
    var dropdown_dma_memorydatasize = block.getFieldValue('DMA_MemoryDataSize');
    var dropdown_dma_m2m = block.getFieldValue('DMA_M2M');
    var value_dma_peripheralbaseaddr = Blockly.Arduino.valueToCode(block, 'DMA_PeripheralBaseAddr', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_dma_priority = block.getFieldValue('DMA_Priority');
    var value_dma_memorybaseaddr = Blockly.Arduino.valueToCode(block, 'DMA_MemoryBaseAddr', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_dma_dir = block.getFieldValue('DMA_DIR');
    var value_dma_buffersize = Blockly.Arduino.valueToCode(block, 'DMA_BufferSize', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_dma_peripheralinc = block.getFieldValue('DMA_PeripheralInc');
    var dropdown_dma_mode = block.getFieldValue('DMA_Mode');
    var dropdown_off = block.getFieldValue('OFF');
    var dropdown_dma_waishe = block.getFieldValue('DMA_WAISHE');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'void DMA_' + dropdown_tongdao + '_INIT_void) ;'] = 'void DMA_' + dropdown_tongdao + '_INIT(void) ;'
    Blockly.Arduino.definitions_['var_declare_' + 'void DMA_' + dropdown_tongdao + '_INIT_void) {' + '\n' + 'DMA_InitTypeDef DMA_InitStructure = { 0 };' + '\n' + 'RCC_AHBPeriphClockCmd_RCC_AHBPeriph_DMA1_ ENABLE);' + '\n' + 'DMA_InitStructure_DMA_MemoryInc = ' + dropdown_dma_memoryinc + ';' + '\n' + 'DMA_InitStructure_DMA_PeripheralDataSize = ' + dropdown_dma_peripheraldatasize + ';' + '\n' + 'DMA_InitStructure_DMA_MemoryDataSize = ' + dropdown_dma_memorydatasize + ';' + '\n' + 'DMA_InitStructure_DMA_M2M = ' + dropdown_dma_m2m + ';' + '\n' + 'DMA_InitStructure_DMA_PeripheralBaseAddr = ' + value_dma_peripheralbaseaddr + ';' + '\n' + 'DMA_InitStructure_DMA_Priority = ' + dropdown_dma_priority + ';' + '\n' + 'DMA_InitStructure_DMA_MemoryBaseAddr = ' + value_dma_memorybaseaddr + ';' + '\n' + 'DMA_InitStructure_DMA_DIR = ' + dropdown_dma_dir + ';' + '\n' + 'DMA_InitStructure_DMA_BufferSize = ' + value_dma_buffersize + ';' + '\n' + 'DMA_InitStructure_DMA_PeripheralInc = ' + dropdown_dma_peripheralinc + ';' + '\n' + 'DMA_InitStructure_DMA_Mode = ' + dropdown_dma_mode + ';' + '\n' + 'DMA_DeInit_' + dropdown_tongdao + ');' + '\n' + 'DMA_Init_' + dropdown_tongdao + '_ &DMA_InitStructure);' + '\n' + 'DMA_Cmd_' + dropdown_tongdao + '_ ' + dropdown_off + ');' + '\n' + '}'] = 'void DMA_' + dropdown_tongdao + '_INIT(void) {' + '\n' + 'DMA_InitTypeDef DMA_InitStructure = { 0 };' + '\n' + 'RCC_AHBPeriphClockCmd(RCC_AHBPeriph_DMA1, ENABLE);' + '\n' + 'DMA_InitStructure.DMA_MemoryInc = ' + dropdown_dma_memoryinc + ';' + '\n' + 'DMA_InitStructure.DMA_PeripheralDataSize = ' + dropdown_dma_peripheraldatasize + ';' + '\n' + 'DMA_InitStructure.DMA_MemoryDataSize = ' + dropdown_dma_memorydatasize + ';' + '\n' + 'DMA_InitStructure.DMA_M2M = ' + dropdown_dma_m2m + ';' + '\n' + 'DMA_InitStructure.DMA_PeripheralBaseAddr = ' + value_dma_peripheralbaseaddr + ';' + '\n' + 'DMA_InitStructure.DMA_Priority = ' + dropdown_dma_priority + ';' + '\n' + 'DMA_InitStructure.DMA_MemoryBaseAddr = ' + value_dma_memorybaseaddr + ';' + '\n' + 'DMA_InitStructure.DMA_DIR = ' + dropdown_dma_dir + ';' + '\n' + 'DMA_InitStructure.DMA_BufferSize = ' + value_dma_buffersize + ';' + '\n' + 'DMA_InitStructure.DMA_PeripheralInc = ' + dropdown_dma_peripheralinc + ';' + '\n' + 'DMA_InitStructure.DMA_Mode = ' + dropdown_dma_mode + ';' + '\n' + 'DMA_DeInit(' + dropdown_tongdao + ');' + '\n' + 'DMA_Init(' + dropdown_tongdao + ', &DMA_InitStructure);' + '\n' + 'DMA_Cmd(' + dropdown_tongdao + ', ' + dropdown_off + ');' + '\n' + '}'
    var code = 'DMA_' + dropdown_tongdao + '_INIT();' + '\n' + dropdown_dma_waishe + '\n';
    return code;
};
Blockly.Arduino['dma_id'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['dma_tongdao'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'DMA_' + dropdown_tongdao + '_INIT();';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
