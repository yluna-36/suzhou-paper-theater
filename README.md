# 苏州拾星记

一颗星星落在平江路，男孩把它嵌进工坊里的齿轮。等他回到河边，灯火从一座桥跑向下一座桥。

[**在线体验 ↗**](https://yluna-36.github.io/inner/lab/attempts/suzhou/)　·　[更多作品](https://github.com/yluna-36)

[![苏州拾星记预览](cover.webp)](https://yluna-36.github.io/inner/lab/attempts/suzhou/)

点 **去看一河灯火**，画面会停在第 801 帧。拖动镜头看屋檐的前后关系，再按 P 存下明信片。

## 纸片怎么站起来

- [stage.js](stage.js) 从街景、道具和人物三张图集取出 14 个局部，把纸片放进有深度的场景。镜头移动时，近景和远景会错开。
- [cinema/player.js](cinema/player.js) 把原片时间折算成 30 fps 的帧号。切换到实时舞台后，可以逐帧观察动作，也可以循环播放某一幕。

| 帧号 | 场景 |
| ---: | --- |
| 0 | 清早的平江路 |
| 132 | 接住星星 |
| 332 | 装好齿轮 |
| 618 | 灯火沿河跑 |

实时模式下可用方向键逐帧查看，Shift 加方向键移动一秒，R 复位。快捷键在焦点离开按钮、滑轨后生效。

## 本地启动

在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，浏览器打开 [实时舞台](http://127.0.0.1:8000/#3d)。使用支持 WebGL 的浏览器。图集和 Three.js 随仓库提供，[第三方许可](cinema/THREE-LICENSE.txt) 随附。原片与下载按钮指向个人网站托管的 MP4，需联网。

运行 `node test.mjs` 检查章节帧号、时间轴和图集裁切范围。测试只用 Node.js 内置模块。
