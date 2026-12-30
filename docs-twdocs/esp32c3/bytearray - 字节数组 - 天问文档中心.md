# bytearray - 字节数组 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F08-Python%E8%AF%AD%E6%B3%95%2F07-%E9%AB%98%E7%BA%A7%2F04-bytearray---%E5%AD%97%E8%8A%82%E6%95%B0%E7%BB%84

文档 

# bytearray - 字节数组

 更新于 2024-12-25 · 文档路径 esp32c3/02-天问ESP32C3-Pro/08-Python语法/07-高级/04-bytearray---字节数组

 b ytearray 是Python中的一种可变的序列类型，它包含范围在0到255(包括)之间的整数，即每个元素是一个字节。与 bytes 类型不同的是，bytearray是可变的，这意味着你可以在创建后修改它的内容。 

## 一、 创建空字节数组 
 
 my_byte_array = bytearray() 
 使用终端打印 my_byte_array的值，则如下： 

## 二、 创建特定长度的字节数组 
 
 my_byte_array = bytearray(10) 
 此函数会创建一个长度为10，值全为0的字节数组。 
 使用终端打印 my_byte_array的值，则如下： 

## 三、 使用字符串创建字节数组 
 
 bytearray('Hello', 'utf-8') 

### 使用范例 
 
 my_byte_array = bytearray('Hello', 'utf-8')
print(my_byte_array) 
 终端输出如下： 

## 四、 字节数组字节字面量 
 
 bytearray(b'\x01') 

### 使用示例 
 
 my_byte_array = bytearray(b'\x01\x02\x03hello')
print(my_byte_array) 
 终端输出如下： 

## 五、 使用列表创建字节数组 
 
 bytearray([0, 0, 0]) 

### 使用范例 
 
 my_byte_array = bytearray([1, 2, 3])
print(my_byte_array) 
 终端输出如下： 

## 六、 使用元组创建字节数组 
 
 bytearray((0, 0, 0)) 

### 使用示例 
 
 my_byte_array = bytearray((4, 5, 6))
print(my_byte_array) 
 终端输出如下： 

## 七、 其它数据类型(元组、列表)编码为字节数组 
 
 bytearray() 

### 使用示例 
 
 # 将列表转为bytearray
my_list = [1, 2, 3]
print(bytearray(my_list))
# 将元组转为bytearray
my_tuple = (4, 5, 6)
print(bytearray(my_tuple)) 
 终端输出如下： 

## 八、 将字节数组解码为字符串 
 
 bytearray([0, 0, 0]).decode('utf-8', 'ignore') 

### 使用示例 
 
 my_byte_array = bytearray(b'\x65\x66\x67')
my_str = my_byte_array.decode('utf-8', 'ignore')
print(my_str) 
 终端输出如下： 

## 九、 获取字节数组索引的值 
 
 my_byte_array[1] 

### 使用示例 
 
 my_byte_array = bytearray(b'\x65\x66\x67')
print(my_byte_array[0])
print(my_byte_array[1])
print(my_byte_array[2]) 
 终端输出如下： 

## 十、 从字节数组获取切片，起始索引到末尾 
 
 my_byte_array[0:] 
 索引可以为负值，例如-1代表倒数第一个，-2代表倒数第二个，依此类推... 

### 使用示例 
 
 my_byte_array = bytearray(b'egght')
print(my_byte_array[1:])
print(my_byte_array[(-2):]) 
 终端输出如下： 

## 十一、 从字节数组获取切片，起始索引到结束索引 
 
 my_byte_array[1:4] 
 获取到的切片包含起始索引的值，不包含结束索引的值。
起始索引如果不填，默认为0。结束索引如果不填，则默认结束索引是之间到末尾。
索引可以为负值，例如-1代表倒数第一个，-2代表倒数第二个，依此类推...
起始索引必须必须在字节串的前面，结束索引必须在字节串的后面，否则会返回空字节串(b'')。 

### 使用示例 
 
 my_byte_array = bytearray(b'egght')
# 返回索引1(包含)到索引3(不包含)的值
print(my_byte_array[1:3])
# 返回索引2(包含)到末尾的值
print(my_byte_array[2:])
# 返回索引-2(包含)到末尾的值
print(my_byte_array[-2:])
# 如果起始索引在结束索引后面
print(my_byte_array[3:2]) 
 终端输出如下： 

## 十二、 设置字节数组索引的值 
 
 my_byte_array[1] = 87 

### 使用范例 
 
 my_byte_array = bytearray(b'egght')
my_byte_array[1] = 49
print(my_byte_array) 
 终端输出如下： 

## 十三、 获取字节数组的长度 
 
 len(my_byte_array) 

### 使用示例 
 
 my_byte_array = bytearray(b'egght')
print(len(my_byte_array))
my_byte_array = bytearray(b'')
print(len(my_byte_array)) 
 终端输出如下： 

## 十四、 字节数组末尾添加值 
 
 my_byte_array.append(87) 

### 使用范例 
 
 my_byte_array = bytearray(b'egght')
print(str('原来的长度：') + str(len(my_byte_array)))
my_byte_array.append(49)
print(str('新的字节数组：') + str(my_byte_array))
print(str('新的长度：') + str(len(my_byte_array))) 
 终端输出如下： 

## 十五、 在目标数组后面扩展字节数组 
 
 my_byte_array.extend(my_extend_byte_array) 

### 使用示例 
 
 my_byte_array = bytearray(b'hello')
my_extend_byte_array = bytearray(b'world')
my_byte_array.extend(my_extend_byte_array)
print(my_byte_array) 
 终端输出如下： 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 bytes - 字节串 
 下一篇 tuple - 元组
