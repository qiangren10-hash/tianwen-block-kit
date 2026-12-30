# I2S - 音频总线 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F28-I2S---%E9%9F%B3%E9%A2%91%E6%80%BB%E7%BA%BF

文档 

# I2S - 音频总线

 更新于 2024-12-18 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/28-I2S---音频总线

## 一、 I2S初始化 

### 函数原型 
 
 class machine.I2S(id, *, sck, ws, sd, mode, bits, format, rate, ibuf) 
 参数 
 id：I2S总线，对于ESP32C3仅有一条I2S总线，id=0。 
 sck：串行时钟线的引脚对象。 
 ws：字选择线的引脚对象。 
 sd：串行数据线的引脚对象。 
 mode：指定发送(I2S.TX)或接收(I2X.RX)。 
 bits：指定样本位数，16或32。 
 format：指定通道格式，立体声(I2S.STEREO)或单声道(I2S.MONO)。 
 rate：指定音频采样率。 
 ibuf：指定内部缓冲区长度。 
 
## 二、 I2S关闭 

### 函数原型 
 
 I2S.deinit() 
 关闭I2S总线。 

## 三、 I2S读取数据 

### 函数原型 

 I2S.readinto(buf) 
 将音频数据读入指定的缓冲区buf。 
 参数 
 buf ：必须支持缓冲协议，如字节数组(bytearray)。字节顺序是小端的。对于立体声格式，左声道样本在右声道样本之前。对于单声道格式，使用左声道样本数据。 
 返回值 ：读取的字节数。 
 
### 使用示例一 
 使用阻塞方式读取数据(即buf读满后函数才会返回)： 
 
 num_read = audio_in.readinto(buf) # blocks until buf filled 

### 使用 示例 二 
 使用非阻塞方式读取数据： 
 
 def i2s_callback(arg):
 print('i2s read successed')

i2s.irq(i2s_callback) # i2s_callback is called when buf is filled
num_read = i2s.readinto(buf) # returns immediately 

### 使用 示例 三 
 图形库todo... 
 sreader = uasyncio.StreamReader(i2s)
num_read = await sreader.readinto(buf) 

## 四、 I2S写入数据 

### 函数原型 

 I2S.write(buf) 
 写入缓冲区buf里的音频数据。 
 参数 
 buf：必须支持缓冲协议，如字节数组。“buf”字节顺序是小端的。对于立体声格式， 声道样本在右声道样本之前。对于单声道格式，数据会被写入到左右两个声道中。 
 返回值 ：写入的字节数。 
 
### 使用 示例 一 
 使用阻塞方式写入数据(即buf里的数据全部写完才会返回)： 
 
 num_written = i2s.write(buf) # blocks until buf emptied 

### 使用 示例 二 
 使用非阻塞方式写入数据： 
 
 def i2s_callback(arg):
 print('i2s write successed')

i2s.irq(i2s_callback) # i2s_callback is called when buf is emptied
num_written = i2s.write(buf) # returns immediately 

### 使用 示例 三 
 使用同步方式写入数据： 
 图形库todo... 
 swriter = uasyncio.StreamWriter(i2s)
swriter.write(buf)
await swriter.drain() 

## 五、 I2S设置回调 

### 函数原型 
 
 I2S.irq(handler) 
 设置回调。回调函数当写入或读取完成时被调用。设置回调会将写入和读取更改为非阻塞操作。 
 使用该图像块后需要定义一个回调函数，该函数需要带一个参数，如下所示： 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 File - 文件操作 
 下一篇 struct – 打包和解包原始数据类型
