# microdot - web服务器 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F04-microdot---web%E6%9C%8D%E5%8A%A1%E5%99%A8

文档 

# microdot - web服务器

 更新于 2025-01-22 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/04-microdot---web服务器

 Microdot是一个可以在micropython中搭建物联网web服务器的框架。 
 资料： 
 https://microdot.readthedocs.io/en/latest/intro.html 

# 一、 开始运行 
 
 # 头文件
from microdot import microdot
# 类
microdot.Microdot()
#方法
Microdot.run(host='0.0.0.0', port=5000, debug=False, ssl=None) 
 参数 
 host ：监听的网络接口的IP地址或者主机名。默认为'0.0.0.0'，表示服务器应监听所有可用接口的请求。 
 port ：监听请求的端口号，默认为5000。 
 debug ：如果为True，服务器会记录调试信息。默认为False。 
 ssl ：一个SSLContext示例或None。默认为None。 
 
# 二、 路由映射并定义处理函数 
 
 @app.route('/')
def index(request):
 pass 
 在这里我们介绍下我们需要填的参数： 
 app ：microdot对象。 
 index ：视图函数，当用户访问该路径时，这个函数会被调用。 
 url ：路径。 
 参数：传递给处理函数的参数。现在默认是request，其包含了客户端发送的HTTP请求的所有信息。当我们使用microdot的动态组件的路由时还可以手动在后面添加更多参数，参数间用逗号分隔。 
 使用示例一 
 使用硬编码的URL路径。 
 
 from microdot import microdot
from board import *
import network

app=microdot.Microdot()
@app.route('/')
def index(request):
 return 'hello world'

my_wifi = wifi()

my_wifi.connectWiFi('请更换为你当前无线网名称，不支持中文和5G无线网，支持热点', '请更换为你当前无线网密码')
app.run(host='0.0.0.0', port=5000, debug=False, ssl=(None)) 
 ESP32端终端显示信息如下： 
 
 我们可以通过浏览器访问该地址： 

 使用示例二 
 定义路径中有动态组件的路由。 
 
 from microdot import microdot
from board import *
import network

app=microdot.Microdot()
@app.route('/users/<username>')
def index(request, username):
 return (str('User:') + str(username))

my_wifi = wifi()

my_wifi.connectWiFi('请更换为你当前无线网名称，不支持中文和5G无线网，支持热点', '请更换为你当前无线网密码')
app.run(host='0.0.0.0', port=5000, debug=False, ssl=(None)) 
 在这里/users/<username>是一个动态路由，其中<username>是一个变量部分，它将匹配任何文本并将其作为参数传递给试图函数。最后我们就可以在视图函数里使用该参数。 
 终端打印信息如下： 
 
 我们通过浏览器访问： 

# 三、 获取request里的信息 
 
 request.method 
 返回一个字符串，客户端请求的HTTP方法，比如“GET”、“POST”等。 

 request.path 
 返回一个字符串， 请求的路径。 

 request.args 
 返回一个字典， 请求的查询字符串参数。 

 request.headers 
 返回请求的头。 

 request.cookies 
 客户端随请求发送的cookie。 

 request.content_type 
 客户端指定的内容类型。 

 request.content_length 
 请求的内容长度。 

 request.client_addr 
 客户端的网络地址。 

 request.body 
 返回请求体的内容。 

 request.json 
 返回请求的json内容，如果没有则为None。 

 request.form 
 返回一个字典，HTML表单内容。(测试仅支持x-www-form-urlencoded)。 

# 四、 返回响应(Response对象) 
 
 return response 
 返回响应， Response对象。在路由函数里使用。 
 使用示例再看"七、定义响应(文件)"和"八、定义响应"。 

# 五、 返回响应（htmldoc） 
 
 return (htmldoc,200,{"Content-Type":'text/html'}) 
 返回响应，htmldoc为响应的html代码。 
 技巧：当我们给htmldoc变量设定为html代码字符串时，如果直接使用文本需要考虑转义。我们可以使用万能块来定义。具体来说就是使用python里的三重引号( ''' 或 """ )来定义字符串，三重引号允许你定义定义多行字符串，三重引号字符串保持所有的换行和空格。具体可以参考下方的使用示例。 
 使用示例 
 
 from microdot import microdot
from board import *
import network

app=microdot.Microdot()
@app.route('/')
def index(request):
 htmldoc = '''<!DOCTYPE html>
 <html>
 <head>
 <title>Microdot Example Page</title>
 <meta charset="UTF-8">
 </head>
 <body>
 <div>
 <h1>Microdot Example Page</h1>
 <p>Hello from Microdot!</p>
 </div>
 </body>
 </html>
 '''
 return (htmldoc,200,{"Content-Type":'text/html'})

my_wifi = wifi()

my_wifi.connectWiFi('请更换为你当前无线网名称，不支持中文和5G无线网，支持热点', '请更换为你当前无线网密码')
app.run(host='0.0.0.0', port=5000, debug=False, ssl=(None)) 
 终端打印信息如下： 
 
 使用浏览器访问： 

# 六、 响应重定向 
 
 return (microdot.redirect('/')) 
 可以将当前的响应重定向到其它路径。 
 使用示例 

# 七、 定义响应（文件） 
 
 将文件作为响应。 
 使用示例 
 
 from microdot import microdot
from board import *
import network

app=microdot.Microdot()
@app.route('/')
def index(request):
 response = microdot.send_file('/web/index.html')
 return response

my_wifi = wifi()

my_wifi.connectWiFi('请更换为你当前无线网名称，不支持中文和5G无线网，支持热点', '请更换为你当前无线网密码')
app.run(host='0.0.0.0', port=5000, debug=False, ssl=(None)) 
 终端打印信息如下： 
 
使用浏览器访问： 
 
 web/index.html源文件： 
 📎index.html 

# 八、 定义响应（Response） 
 
 直接创建 Response作为响应。 
 使用示例 
 
 from microdot import microdot
from board import *
import network

app=microdot.Microdot()
@app.route('/')
def index(request):
 response = microdot.Response(body='hello world',status_code=200,headers=(None))
 return response

my_wifi = wifi()

my_wifi.connectWiFi('请更换为你当前无线网名称，不支持中文和5G无线网，支持热点', '请更换为你当前无线网密码')
app.run(host='0.0.0.0', port=5000, debug=False, ssl=(None)) 
 终端打印信息如下： 
 
 使用浏览器访问： 

# 九、 设置cookie 
 
 microdot.Response.set_cookie(cookie, value, path=None, domain=None, expires=None,max_age=None, secure=False, http_only=False) 
 参数 
 cookie ： Cookie 的名称。 
 value ： Cookie 的值。 
 path ：可选参数，指定Cookie在哪个路径下有效，默认为None。 
 domain ：可选参数，指定Cookie在哪个域名下有效，默认为None。 
 expires ：可选参数，指定Cookie的过期时间，可以是字符串，例如" Wed, 21 Oct 2021 07:28:00 GMT "。 
 max_age ：可选参数，指定Cookie的最大生命周期(以秒为单位)。 
 secure ：可选参数，布尔值，指定Cookie是否仅通过HTTPS传输。 
 http_only ：可选参数，指定Cookie是否仅通过HTTP传输，不允许客户端脚本访问。 
 使用示例 
 
 from microdot import microdot
from board import *
import network

app=microdot.Microdot()
@app.route('/')
def index(request):
 response = microdot.Response(body='hello world',status_code=200,headers=(None))
 response.set_cookie(cookie='twen',value='666666',path=(None),domain=(None),expires=(None),max_age=(None),secure=False,http_only=False)
 return response

my_wifi = wifi()

my_wifi.connectWiFi('请更换为你当前无线网名称，不支持中文和5G无线网，支持热点', '请更换为你当前无线网密码')
app.run(host='0.0.0.0', port=5000, debug=False, ssl=(None)) 
 终端打印信息如下： 
 
 浏览器信息如下，这里红色框出的即为Cookie数据： 

# 十、 设置默认的响应类型 
 
 microdot.Response.default_content_type = 'text/html' 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 全双工-IIS 
 下一篇 RDA5807 - 调频接收模块
