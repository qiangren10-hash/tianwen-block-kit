# urequests – HTTP请求 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F26-urequests-%E2%80%93-HTTP%E8%AF%B7%E6%B1%82

文档 

# urequests – HTTP请求

 更新于 2024-12-19 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/26-urequests-–-HTTP请求

# 一、 使用request函数发送HTTP请求 

### 函数原型 
 
 import urequests

urequests.request(method, url, data=None, json=None, headers={}, stream=None, params=None, files=None, timeout=5) 
 参数 
 method ：（字符串）请求的方法，包括'get', 'post', 'put', 'patch', 'head', 'delete'。 
 url ：(字符串)要请求的URL地址。 
 data ： (字节序列, 字符串或文件对象) 要在请求体中发送的数据。对于非 GET 请求（如 POST），这通常是表单数据或 JSON 数据。如果使用了该参数，则json参数必须设置成None。 
 json ： (任何可序列化为 JSON 的 Python 对象) 要发送的JSON 数据，可以使用此参数，它会自动序列化对象并设置正确的 Content-Type 头。如果使用了该参数，则data必须设置成None。 
 headers ： (字典) 自定义 HTTP 请求头。 
 params ：( 字典或元组列表) 作为查询字符串附加到 URL 上的参数。 
 files ： (字典) 要上传的文件(当前只能上传一个文件)。键是表单字段的名称，值是有2个元素的元组，分别是文件路径和MIME类型。例如： {"profile_picture": ("/path/to/user_photo.png", "image/png")} 。 
 返回值 
 返回一个Response对象，该对象具有以下属性和方法: 
 .status_code ：返回HTTP响应的状态码。 
 .text ：返回响应的主题内容作为字符串。 
 .content ：返回响应的主体内容作为字节序列。 
 .json() ：解析响应体中的JSON数据，并返回相应的Python对象。 
 .reason ：返回状态码对应的短语（例如"OK"）。 
 .close() ：关闭响应，释放资源。 
 
### 使用示例一 
 发送GET请求： 
 
 import urequests

_response=urequests.request("GET",'http://example.com/',None,None,{},None,None)
print(_response.status_code)
print(_response.text) 

### 使用示例二 
 发送带有JSON数据的POST请求的例子： 
 
 import urequests

my_dict = {"key":'value'}
_response=urequests.request("POST",'http://example.com/',None,my_dict,{},None,None)
print(_response.status_code)
print(_response.json()) 

### 使用示例三 
 使用post上传文件： 
 
 import urequests
import json

_response = urequests.request("POST",'http://example.com',None,None,{}, None, None,{"form_name":('path/to/example.txt', 'text/plain')})
print(_response.status_code)
print(_response.text) 

# 二、 发送GET请求 
 
 urequests.get(url, **kw): 
 发送一个GET请求，其实底层就是request函数，只是省略了部分参数，使代码和图像块都更加简洁。 
 参数 
 url ：(字符串)要请求的URL地址。 
 **kw ：request可选的参数。 在图像块这里仅开放了请求头参数。 
 返回值 
 返回一个Response对象 
 
### 使用示例 
 
 import urequests
import json

_response = urequests.get('http://example.com',headers={})
print(_response.status_code)
print(_response.text) 

# 三、 发送POST请求 
 
 urequests.post(url, **kw): 
 发送一个POST请求，其实底层就是request函数，只是省略了部分参数，使代码和图像块都更加简洁。 
 参数 
 url：(字符串)要请求的URL地址。 
 **kw：request可选的参数。在图像块这里仅开放了请求头，请求内容/JSON数据参数。 
 在实际使用中如果使用JSON数据参数，则请求头可以空着，程序会自动添加。 
 返回值 
 返回一个Response对象 

### 使用示例 
 发送JSON数据 
 
 import urequests
import json

# 准备要发送的数据
data = {"username":'example_user', "password":'example_password'}
# 设置请求头，指定内容类型为JSON
headers = {"Content-Type":'application/json'}
_response = urequests.post('http://example.com/',headers=headers, json=data)
print(_response.status_code)
print(_response.text) 

# 四、 使用POST提交文件 
 
 urequests.post(url, **kw): 
 这里其实是使用图像块对post函数重新做了一层封装，使其更方面的实现文件上传功能。 
 参数 
 url：(字符串)要请求的URL地址。 
 **kw：request可选的参数。 
 返回值 
 返回一个Response对象 
 
### 使用范例 
 
 import urequests
import json

_response = urequests.post('http://example.com',files={"file":('path/to/example.wav','audio/wav')},params={})
print(_response.status_code)
print(_response.text) 

# 五、 获取Response的值 
 
 文本： Response.text 。 
 二进制： Response.content 。 
 状态码： Response.status_code 。 
 编码： Response. encoding 。 
JSON： Response.json() 。 
 reason： Response.reason 。 
 获取HTTP的所有数据。这个块会读取所有返回的数据，因此只能用作小文件的读写。 

# 六、 从HTTP响应流中获取指定长度的数据 
 
 Response.recv(dataLen) 
 当我们需要获取大文件时，直接使用 块时会导致内存溢出而报错。这时就可以使用该图形块，一次读取指定长度的数据。 
 参数 
 dataLen：要读取的最大字节数。 
 返回值 
 返回一个包含读取数据的bytes对象。当到达文件末尾或没有更多数据可读时，会返回比请求更少的数据，甚至返回空字节串 b'' 。 

### 使用示例 
 
 import urequests
import json

_response = urequests.get('http://1500035372.vod-qcloud.com/cbc3fca3vodsh1500035372/347ec8a41397757899936116983/hDcjfN5bag0A.wav',headers={})
while True:
 content_bytes = _response.recv(4096)
 if not content_bytes:
 break
_response.close() 

# 七、 关闭响应 
 
 Response.close() 
 关闭响应，释放资源。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 ESPNOW - 无线通信 
 下一篇 File - 文件操作
