# File - 文件操作 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F27-File---%E6%96%87%E4%BB%B6%E6%93%8D%E4%BD%9C

文档 

# File - 文件操作

 更新于 2024-12-18 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/27-File---文件操作

## 一、 打开文件 

### 函数原型 
 
 open(file, mode='r') 
 打开一个文件，并返回一个文件对象 f 。 
 参数： 
 file ：文件名。 
 mode ：打开模式，包括: 
 'r' ：读取（默认）。 
 'w' ：写入，会截断文件。 
 'a' ：追加，如果文件存在，则在文件末尾追加内容。 
 'b' ：二进制模式。可以和上面三个值配合， 'rb' 代表二进制读， 'wb' 代表二进制写， 'ab' 代表二进制追加。 
 '+' ：指定文件应该以读写模式打开。当使用 '+' 参数时，它可以与 'r' 、 'w' 或 'a' 结合使用，以创建一个既可以读取也可以写入的文件对象。 
 返回值 ：文件对象。 
 
### 函数原型 
 
 with open(file, mode='r') as f:
 pass 
 使用with语句可以自动管理资源的打开和关闭，即使在代码块中发生异常，也能确保资源被正确的关闭。所以打开文件推荐大家使用这条语句。 

## 二、 文件写入 
 函数原型 

 write(data) 
 参数 
 data ：要写入文件的数据。这可以是一个字符串(文本模式下)或一个字节串(二进制模式下)。 
 返回值 ：写入的字节数。 
 
### 使用示例 
 
 # 写入文本数据
with open('example.txt', 'w') as f:
 num_bytes_written = f.write('Hello, Twen51')
 print('Written %d bytes' % (num_bytes_written,))
# 写入二进制数据
with open('example.bin', 'wb') as f:
 num_bytes_written = f.write(b'\x00\x01\x02\x03\x04')
 print('Written %d bytes' % (num_bytes_written,)) 

## 三、 文件读取 

### 函数 原型 

 read(size=-1) 
 参数 
 size ：可选参数，指定要读取的字节数。如果 size 被省略或者为负数，那么文件的内容将从头到尾全部读取。 
 返回值 ：如果指定了 size ，返回一个包含至多 size 个字节的字符串。 
 如果没有指定 size 或者 size 为负数，返回整个文件内容的字符串。 
 如果到达文件末尾，将返回一个空字符串 '' 。 

### 使用示例 
 
 # 读取整个文件
with open('example.txt', 'r') as f:
 content = f.read()
 print(content)
# 读取指定字节数
with open('example.txt', 'r') as f:
 chunk = f.read(10) # 读取前10个字节
 print(chunk)

### 函数 原型 

 readline(size=-1) 
 参数 
 size ：可选参数，指定套读取的最大字节数。如果 size 被省略或者为负数，将读取直到行结束符(包括行结束符)。 
 返回值 ：如果读取到了行结束符，返回包含该行的字符串（包括行结束符）。 
 如果到达文件末尾而没有读取到行结束符，返回包含读取到的字符的字符串。 
 如果 size 被指定且在读取到行结束符之前达到了 size 限制，返回包含读取到的字符的字符串，可能不包含完整的行。 
 如果文件为空或已经到达文件末尾，返回一个空字符串 '' 。 

### 使用 示例 
 
 # 读取文件中的第一行
with open('example.txt', 'r') as f:
 line = f.readline()
 print(line)

# 读取文件中的所有行
with open('example.txt', 'r') as f:
 while True:
 line = f.readline()
 if not line: # 如果到达文件末尾，line将为空字符串
 break
 print(line, end='') 
 
### 函数 原型 
 
 readlines() 
 参数 ：无 
 返回值 ：返回一个列表，列表中的每个元素都是文件中的一行，包括行结束符(通常是 \n )。 
 
### 使用示例 
 
 # 读取文件中的所有行到一个列表
with open('example.txt', 'r') as f:
 lines = f.readlines()
 for line in lines:
 print(line, end='') 

## 四、 关闭文件 

### 函数 原型 
 
 close() 
 参数 ：无。 
 返回值 ：无。 
 在使用 块打开文件后，必须要关闭文件。尤其是在写文件时，如果没有正常关闭文件，会导致写入失败。 

## 五、 列出所有文件 

### 函数 原型 
 
 import os
os.listdir() 
 此图形块会列出当前目录下的所有文件。 
 参数 ：无。 
 返回值 ：包含所有文件名的列表。 
 
### 使用 示例 
 
 import os

my_list = os.listdir()
print(my_list) 

## 六、 获取当前工作目录 

### 函数 原型 
 
 import os 
 os.getcwd() 

 参数 ：无。 
 返回值 ：当前目录的字符串。 
 
### 使用 示例 
 
 import os

print(os.getcwd()) 

## 七、 改变当前工作目录 

### 函数 原型 
 
 import os
os.chdir(path) 
 参数 
 path ：字符串，表示你想要切换到的新工作目录的路径。这个路径可以是绝对路径或者相对路径。 
 返回值 ：无任何返回值。 
 
### 使用 示例 
 
 import os

os.chdir('/mydir')
print(os.getcwd()) 

## 八、 创建文件夹 

### 函数 原型 
 
 import os
os.mkdir(path) 
 该函数只能创建一个单独的目录。如果目录中包含不存在的中间目录，它将会抛出异常(OSError)，因为它不会自动创建这些中间目录。 
 参数 
 path ：字符串，表示想要创建的新目录的路径。可以是相对路径或绝对路径。 
 返回值 ：该函数不存在任何返回值。 
 
### 使用 示例 
 在根目录创建一个"new_folder"的文件夹： 
 
 import os

os.mkdir('new_folder')
if 'new_folder' in (os.listdir()):
 print('文件夹创建成功')
else:
 print('文件夹创建失败') 

## 九、 删除文件/文件夹 

### 函数 原型 
 
 import os
os.remove(path) 
 参数 
 path ： 字符串或路径对象，表示你想要删除的文件的路径。可以是相对路径（相对于当前工作目录）或者绝对路径。 
 返回值 ：该函数不存在任何返回值。 
 
### 使用 示例 
 
 import os

# 删除位于'/specific/path/example.txt'的文件
try:
 os.remove('/specific/path/example.txt')
 print('文件删除成功')
except Exception as e:
 print('文件删除失败: {}'.format(e,)) 

### 函数 原型 
 
 import os
os.rmdir(path) 
 参数 
 path ： 字符串或路径对象，表示你想要删除的空目录的路径。可以是相对路径（相对于当前工作目录）或者绝对路径。 
 返回值 ：该函数不存在任何返回值。 
 
### 使用 示例 
 
 import os

# 删除名为 'empty_folder' 的空目录
try:
 os.rmdir('empty_folder')
 print('空文件夹删除成功')
except Exception as e:
 print('空文件夹删除失败: {}'.format(e,)) 

## 十、 重命名文件 

### 函数 原型 
 
 import os
os.rename(old_path, new_path) 
 用于对文件或目录重命名，或者将其移动到同一文件系统中的另一个位置。 
 参数 
 old_path ：字符串，表示要重命名或移动的文件或 目录的当前路径。 
 new_path ： 字符串，表示文件或目录的新路径。如果 new_path 是一个已存在的文件或目录，它将会被覆盖。 
 返回值 ：该函数不返回任何值。 
 
### 使用 示例 一 
 将"old_name.txt"的文件重命名为"new_name.txt": 
 
 import os
import sys

try:
 os.rename('old_name.txt', 'new_name.txt')
 print('文件重命名成功')
except Exception as e:
 print('文件重命名失败')
 sys.print_exception(e) 

### 使用 示例 二 
 将文件从一个目录移动到另一个目录，可以提供完整的路径： 
 
 import os
import sys

# 将文件从 '/old/path/old_name.txt' 移动到 '/new/path/new_name.txt'
try:
 os.rename('/old/path/old_name.txt', '/new/path/new_name.txt')
 print('文件移动成功')
except Exception as e:
 print('文件移动失败')
 sys.print_exception(e) 

### 使用 示例 三 
 将目录从"old_dir"重命名为"new_dir": 
 
 import os
import sys

# 将文件从 '/old/path/old_name.txt' 移动到 '/new/path/new_name.txt'
try:
 os.rename('old_dir', 'new_dir')
 print('文件夹重命名成功')
except Exception as e:
 print('文件夹重命名失败')
 sys.print_exception(e) 

## 十一、 返回文件/目录的状态信息 

### 函数 原型 
 
 os.stat(path) 
 参数 
 path ：字符串，表示你想要查询的状态信息的文件或目录的路径。 
 返回值 ：返回一个包含文件或目录状态信息的元组。元组中的每个元素对应于不同的文件属性。 
 返回的元组含义如下： 
 st_mode : 文件类型和权限位（例如，是否为普通文件、目录等） 
 普通文件：0x8000 
 目录：0x4000 
 st_ino : inode 号（不支持） 
 st_dev : 设备编号（不支持） 
 st_nlink : 硬链接数（不支持） 
 st_uid : 所有者的用户ID（不支持） 
 st_gid : 所有者的组ID（不支持） 
 st_size : 文件大小，以字节为单位 
 st_atime : 最后一次访问的时间戳 
 st_mtime : 最后一次修改的时间戳 
 st_ctime : 在某些平台上是创建时间，在其他平台上是状态改变的时间（如权限更改） 
 
### 使用 示例 一 
 获取"example.txt"的文件大小： 
 
 import os
import sys

try:
 my_tuple = os.stat('main.py')
 print('文件大小(字节): {}'.format(my_tuple[6],))
except Exception as e:
 print('获取文件状态失败')
 sys.print_exception(e) 

### 使用 示例 二 
 检查路径是否为文件或目录 
 
 import os
import sys

path = 'index.html'
try:
 my_tuple = os.stat(path)
 if my_tuple[0] & 0x8000 == 0x8000:
 print('这是一个文件')
 elif my_tuple[0] & 0x4000 == 0x4000:
 print('这是一个目录')
 else:
 print('其它')
except Exception as e:
 print('获取文件状态失败')
 sys.print_exception(e) 

## 十二、 返回当前读取的位置 

### 函数 原型 
 
 tell() 
 参数 ：无 
 返回值 ：返回一个整数，表示文件对象当前的读/写位置（以字节为单位）。 
 
### 使用 示例 
 记录和恢复文件位置 

## 十三、 设置文件读取的偏移地址 

### 函数 原型 
 
 f.seek(offset, whence=0) 
 参数 
 offset：这是一个整数，表示要移动的字节数。 
 whence：这是 一个可选参数，默认值为0。它指定了offset的参考的: 
 0：从文件开头计算偏移量(默认值)。 
 1：从当前文件指针位置计算偏移量。 
 2：从文件末尾计算偏移量。 
 返回值 ：新的文件指针位置(即从文件开头到指针的字节数)。 
 
### 使用 示例 
 
 # 假设我们有一个名为 'example.txt' 的文件

# 打开文件
with open('example.txt', 'r') as f:
 # 移动指针到文件开头
 f.seek(0)
 # 读取第一个字节
 first_byte = f.read(1)
 print(first_byte)

 # 移动指针到文件末尾
 f.seek(0, 2)
 # 获取文件大小
 file_size = f.tell()
 print(file_size)

 # 移动指针到文件中间
 f.seek(file_size // 2)
 # 读取中间的一个字节
 middle_byte = f.read(1)
 print(middle_byte)

 # 从当前指针位置向前移动 5 个字节
 f.seek(-5, 1)
 # 读取一些数据
 some_data = f.read(5)
 print(some_data) 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 urequests – HTTP请求 
 下一篇 I2S - 音频总线
