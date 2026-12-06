>关联项目: AvatarPoseLibrary [https://github.com/HhotateA/AvatarPoseLibrary](https://github.com/HhotateA/AvatarPoseLibrary)
>关联项目: AvatarPoseLibrary(fork)版 [https://github.com/GeoXTen/AvatarPoseLibrary/](https://github.com/GeoXTen/AvatarPoseLibrary/) 
> issue: [https://github.com/HhotateA/AvatarPoseLibrary/issues/100](https://github.com/HhotateA/AvatarPoseLibrary/issues/100)
> AI讨论记录: [https://yb.tencent.com/s/CphvM75eeRnR](https://yb.tencent.com/s/CphvM75eeRnR)

## 起因

本来是一个很小众的需求:  在面对一些倾斜的吊床场景的时候,模型的睡觉动画通常没办法使得身体贴合吊床的倾斜角度,所以希望在avatarposelibrary中增加旋转身体的功能

开发者<span>GeoXTen在原项目的issue看到需求后,在fork仓库发布了`1.2.45 - Body Rotation + Height Outside Pose (re-released with AAO fix)`中初步实现了身体的旋转

一般动画没有什么问题,但是对于身体坐或躺在地上的动画,旋转的中心点却是在半空中的腰上.此时旋转身体是绕着一个很大的圆圈

[<img style="max-width:100%;background-color:#f6f8faff" alt="SnowAir_2026-11-28_12-23-07" src="https://private-user-images.githubusercontent.com/51767950/722006516-021e6618-7666-43ea-8869-ccfa3deaa0f4.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTY1NjczNzgsIm5iZiI6MTc5NjU2NzA3OCwicGF0aCI6Ii81MTc2Nzk1MC83MjIwMDY1MTYtMDIxZTY2MTgtNzY2Ni00M2VhLTg4NjktY2NmYTNkZWFhMGY0LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMDYlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjA2VDE0MjQzOFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTJjY2RkNzJhMzUxNGMzOGIxYzQ0YzdmMDE0NTdmZjRiN2Y4MjdiNzI0ZDQ0NzAzNjFlMWI1MzI4YmQ4YzljMjcmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.SPc5P30vOrlK7e9mY0BadHjiXzXYt6xIdaLRCJCeEfA">](https://private-user-images.githubusercontent.com/51767950/722006516-021e6618-7666-43ea-8869-ccfa3deaa0f4.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTY1NjczNzgsIm5iZiI6MTc5NjU2NzA3OCwicGF0aCI6Ii81MTc2Nzk1MC83MjIwMDY1MTYtMDIxZTY2MTgtNzY2Ni00M2VhLTg4NjktY2NmYTNkZWFhMGY0LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMDYlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjA2VDE0MjQzOFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTJjY2RkNzJhMzUxNGMzOGIxYzQ0YzdmMDE0NTdmZjRiN2Y4MjdiNzI0ZDQ0NzAzNjFlMWI1MzI4YmQ4YzljMjcmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.SPc5P30vOrlK7e9mY0BadHjiXzXYt6xIdaLRCJCeEfA)



## 解决

与AI沟通解决方案

### 1/ 考虑如何让坐或躺在地上的动画,重新在半空中生成

将sit动画的文件喂给了AI,让它帮我分析哪些参数是控制动画腰的高度,并教我怎么简单修改身体生成高度

我直接选择了 **4 懒人办法** ,动画的inspector,设置 `Bake Into Pose` `Base on Feet` `offset 0`.sit动画解决

但是sleep动画却仍然失效,让AI分析sleep动画跟sit动画之间的区别,最后选择 **方案A** `base on original` `offset -0.9` 解决.且这个方案可以套用在sit动画

### 2/ 考虑用代码获取每个动画实际的hips高度

`offset -0.9`可以算是一个经验值,如果需要精确调整,仍然需要获取每个动画实际的hips高度后,再去计算offset

AI给了2份代码,体验并不好,可以分析动画的hips高度,但是在影响avatar上传,原因不明,放弃

### 3/ 考虑在GeoXTen分支上做文章

`offset -0.9`只是经验值,不够精确,而且所有坐或躺的动画文件都需要手动修改,理想方案仍然时从插件功能的源头修改,将旋转中心修改为动画中的实际hips高度

一方面是给GeoXTen留言,看修改旋转中心有没有实现的可能性,另一方面,同时与AI对话看插件代码是否有改进的空间

将`1.2.45 (2026-11-15b) - Gate fix: Float conditions + constraint validation`版的几个cs脚本喂给了AI,首选确认了,插件中的旋转中心点,是`建 rig 那一刻 Hips 的世界位置`,或者更通俗的说,是unity窗口`T-pose下hips的世界位置`

AI最初给的几版方案,都不是很满意.AI建议在`姿势切换时重建 rig`,于是选择了方案乙,以`最小侵入`的方式实现功能

- [ ] 在Logic文件夹新建`BodyRotationPivotCurveBuilder.cs`
- [ ] 在`BodyRotationRigBuilder.cs`添加一段代码

```ts
AddLayers(controller, poseLibrary, ResolveConstraintBindingPath(avatarRoot));
            BodyRotationPivotCurveBuilder.AddPivotLayer(controller, poseLibrary, avatarRoot);   // ← 新增
            return controller;
```
本地测试通过后,将插件补丁交给GeoXTen,希望他能帮忙review和检查错误

最终,GeoXTen完成了review,并在他自己的fork仓库更新了release `1.2.45 (2026-11-29) - Body rotation pivots on the pose's Hips`

## 后记

从发现旋转中心点疑问,到最终解决,经历了 `RootT.y` → `Bake/Offset` → `看清静态支点` → `曲线跟随` 的过程,原本的改模工作,也被降阶为导入fork版插件即可.虽然自己不懂代码实现的原理,但是AI帮我理解了其中的关键点
  