> 关联项目: HeadProportionRuler [https://booth.pm/zh-cn/items/8814467](https://booth.pm/zh-cn/items/8814467)
> 
> AI讨论记录: [https://yb.tencent.com/s/Z7ZDLRdCZp9z](https://yb.tencent.com/s/Z7ZDLRdCZp9z)

## 起因:
一直有在用shinano和chise两套avatar素体,腿长/身高两个都差不多,但是朋友还是能看得出身材的差异,所以我在想可能有其他因素.使用HeadProportionRuler(v1.0.1)测量了头身比,发现两者差异不大,于是询问AI

## 过程:

AI给到的建议是测量除了头身比以外的其他派生指标

因为插件原作者的代码很清晰,非常适合扩展,所以需要做的就是增加其他的测量点(肩/胸/大腿根/膝盖/脚踝...),然后输出各个高度,经计算给出各个派生指标的比例

```code
DrawResultGroup("胴体・胸部", new[]
{
    Tuple.Create("胴体长(肩→大腿根)", $"{Torso:F3} m"),
    Tuple.Create("首長(顎→肩)", $"{Neck:F3} m"),
    Tuple.Create("胸高点Y", $"{bustPointY:F3} m"),
    Tuple.Create("肩高Y", $"{shoulderY:F3} m"),
    Tuple.Create("胸高点/身長", $"{BustHeightRatio:P2}"),
    Tuple.Create("胸高点/肩高", $"{BustToShoulder:P2}"),
    Tuple.Create("腿长/身長", $"{LegToHeight:P2}"),
    Tuple.Create("胴体長/身長", $"{TorsoToHeight:P2}"),   // ← 新增
});
```
测量完之后,如果以后想查看,那么就是需要将这次的记录存档下来.最近在学markdown,深以为这是一个非常规范又不失美观的格式,所以希望将测试的结果可以点一下按钮输出为markdown

```ts
private static string GenerateMarkdown(IEnumerable<(string Name, string Value)> metrics)
{
    var sb = new System.Text.StringBuilder();
    sb.AppendLine("# BodyProportion 測定結果");
    sb.AppendLine();
    sb.AppendLine("| 項目 | 値 |");
    sb.AppendLine("| --- | --- |");

    foreach (var (name, value) in metrics)
    {
        // 表内パイプ文字をエスケープ
        string escapedName = name.Replace("|", "\\|");
        string escapedValue = value.Replace("|", "\\|");
        sb.AppendLine($"| {escapedName} | {escapedValue} |");
    }

    return sb.ToString();
}

private static void CopyToClipboard(string text)
{
#if UNITY_EDITOR_WIN
    EditorGUIUtility.systemCopyBuffer = text;
#else
    // Windows以外はGUIUtility経由で共通動作させる
    GUIUtility.systemCopyBuffer = text;
#endif
}
```
这是最终成品版本的界面

<img width="876" height="875" alt="e3dac570b17ccdb99461781ac4eb1e79" src="https://github.com/user-attachments/assets/55e0b4f3-7f2d-4377-bbd9-0c1fae79f181" />

这是markdown输出的身材数据


| 項目 | 値 |
| --- | --- |
| 身長 | 1.218 m |
| 頭の大きさ | 0.179 m |
| 頭身 | 6.82 頭身 |
| 足高(足裏→足首) | 0.100 m |
| 下腿(足首→膝) | 0.251 m |
| 大腿(膝→大腿根) | 0.197 m |
| 腿长(足裏→大腿根) | 0.548 m |
| 校验(足首→大腿根) | 0.448 m |
| 膝位/腿长 | 64.06% |
| 大腿/下腿 | 0.785 |
| 胴体长(肩→大腿根) | 0.432 m |
| 首長(顎→肩) | 0.059 m |
| 胸高点Y | 0.847 m |
| 肩高Y | 0.980 m |
| 胸高点/身長 | 69.55% |
| 胸高点/肩高 | 86.40% |
| 腿长/身長 | 44.99% |
| 胴体長/身長 | 35.50% |


## 后续:
跟原作者沟通,给到修改后的代码,提议将这个功能合并到原插件中.但因为自己不是程序员,很难判断代码中是否有别的错误,所以还需原作者review.

最终,11月9日上线的2.0.0版本中,加上了头身比以外的其他测量点,但是功能是在付费版中.根据商品页的介绍,似乎利用了骨骼坐标来更准确的定位,而且增加了各个比例的参考范围,应该说比之前手动定位省心多了

<img width="1111" height="737" alt="33fc04125c95b9c7fc90e75e74db44ad" src="https://github.com/user-attachments/assets/2679ff61-f545-42b7-8f53-5e236c711440" />